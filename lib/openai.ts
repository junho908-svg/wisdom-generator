import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.warn('OPENAI_API_KEY is not set in environment variables.');
}

export const openai = new OpenAI({
  apiKey: apiKey || 'dummy-key', // 클라이언트 사이드에서 오류 방지용, 실제 호출 시 서버에서 에러 처리 필요
  dangerouslyAllowBrowser: true // Next.js API Routes에서 사용할 것이므로 true (주의: 클라이언트 사이드 노출 금지)
});
