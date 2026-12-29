import { CefrLevel } from '../types/curriculum';

const GEMINI_MODEL = 'gemini-2.5-flash';

export interface AiWritingEvaluation {
  cefrGrade: CefrLevel;
  scoreOutOf100: number;
  strengths: string[];
  fixes: { original: string; corrected: string; explanationAr: string }[];
  b2Upgrade: string;
  summaryAr: string;
}

export interface RoleplayMessage {
  role: 'tutor' | 'learner';
  text: string;
  feedbackAr?: string;
}

async function callGemini(apiKey: string, prompt: string, jsonMode = false): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
    apiKey.trim()
  )}`;

  const body: Record<string, unknown> = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: jsonMode
      ? { temperature: 0.4, responseMimeType: 'application/json' }
      : { temperature: 0.6 },
  };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      response.status === 400 || response.status === 403
        ? 'Invalid or unauthorized Gemini API key. Check your key in Settings.'
        : `Gemini API error (${response.status}): ${errText.slice(0, 140)}`
    );
  }

  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned an empty response.');
  }
  return text;
}

export async function evaluateWritingWithGemini(params: {
  apiKey: string;
  dayTitle: string;
  targetCefr: CefrLevel;
  promptEn: string;
  targetWords: string[];
  submission: string;
}): Promise<AiWritingEvaluation> {
  const instruction = `You are a certified CEFR English writing examiner coaching an Arabic-speaking learner progressing from A2 to B2.
Task Topic: ${params.dayTitle} (Target Level: ${params.targetCefr})
Prompt: ${params.promptEn}
Target Vocabulary: ${params.targetWords.join(', ')}

Learner Submission:
"""
${params.submission}
"""

Return ONLY valid JSON matching this exact shape:
{
  "cefrGrade": "A2" | "A2+" | "B1" | "B1+" | "B2",
  "scoreOutOf100": number,
  "strengths": ["2-3 concise English strengths"],
  "fixes": [
    { "original": "exact snippet", "corrected": "improved version", "explanationAr": "brief natural Arabic explanation" }
  ],
  "b2Upgrade": "A natural, polished B2-level rewrite of the learner's submission keeping their core ideas",
  "summaryAr": "2-sentence encouraging Arabic coaching summary"
}`;

  const raw = await callGemini(params.apiKey, instruction, true);
  const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  const parsed = JSON.parse(cleaned) as AiWritingEvaluation;
  return {
    cefrGrade: parsed.cefrGrade || params.targetCefr,
    scoreOutOf100: Math.min(100, Math.max(0, Number(parsed.scoreOutOf100) || 72)),
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
    fixes: Array.isArray(parsed.fixes) ? parsed.fixes : [],
    b2Upgrade: parsed.b2Upgrade || '',
    summaryAr: parsed.summaryAr || '',
  };
}

export async function runSpeakingRoleplayTurn(params: {
  apiKey: string;
  dayTitle: string;
  cefr: CefrLevel;
  persona: string;
  targetExpressions: string[];
  history: RoleplayMessage[];
  learnerMessage: string;
}): Promise<{ reply: string; feedbackAr: string }> {
  const transcript = params.history
    .map((m) => `${m.role === 'tutor' ? 'Tutor' : 'Learner'}: ${m.text}`)
    .join('\n');

  const prompt = `You are playing the role of: ${params.persona}.
You are practicing a short English roleplay with an Arabic-speaking learner (Day topic: "${params.dayTitle}", CEFR ${params.cefr}).
Target expressions to encourage naturally: ${params.targetExpressions.join(', ')}.

Conversation so far:
${transcript}
Learner: ${params.learnerMessage}

Respond in valid JSON ONLY:
{
  "reply": "Your natural, concise in-character English reply (2-3 sentences max) ending with a clear follow-up question.",
  "feedbackAr": "One short, friendly Arabic tip noting what was good or suggesting one grammar/word upgrade."
}`;

  const raw = await callGemini(params.apiKey, prompt, true);
  const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  const parsed = JSON.parse(cleaned) as { reply?: string; feedbackAr?: string };
  return {
    reply: parsed.reply || 'That sounds great! Could you tell me a little more about it?',
    feedbackAr: parsed.feedbackAr || 'إجابة ممتازة! حاول استخدام أحد التعبيرات المستهدفة في ردك القادم.',
  };
}
