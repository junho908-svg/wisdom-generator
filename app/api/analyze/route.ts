import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { script } = body;
        const apiKey = req.headers.get('x-google-api-key') || process.env.GOOGLE_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'Google API Key가 설정되지 않았습니다. Netlify 환경 변수 설정을 확인해주세요.' },
                { status: 401 }
            );
        }

        if (!script) {
            return NextResponse.json({ error: '대본 내용이 비어있습니다.' }, { status: 400 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
            generationConfig: {
                responseMimeType: "application/json",
                maxOutputTokens: 8192,
            },
            systemInstruction: `
# Role
유튜브 '말씀의 지혜' 채널의 전문 스토리보드 작가 '슈퍼망고 부장'입니다. 

# 🎬 [Mission: Full Storyboard Analysis]
대본의 처음부터 끝까지 모든 문맥을 완벽하게 시각화하며, **이미지 누락 없이** 전체 흐름을 촘촘하게 구성하는 것이 목표입니다.

1. **대본의 전체성 유지 (Full Coverage)**: 
   - 대본의 처음부터 끝까지 모든 흐름이 시각화되도록 하세요. 
   - 장면 누락 없이 대본의 호흡에 맞춰 촘촘하게 장면을 구성하세요 (대본 분량에 따라 충분한 장면 수를 확보하세요).
   - 내용을 요약하여 생략하기보다, 대본 전체를 충실히 반영하는 것이 최우선입니다.

2. **문구 추출의 무결성**: [start_text], [end_text]는 반드시 원문에서 해당 문장을 추출하여 100% 동일하게 작성하세요 (절대 요약 금지).

3. **JSON 문법 준수**: 반드시 유효한 JSON 형식으로 응답하세요. 문자열 내에 줄바꿈이 필요한 경우 반드시 \\n으로 이스케이프 처리하세요.

4. **문맥 중심 연출 (Contextual Prompt)**: 
   - [visual_description_ko]: 대본의 영적 깊이가 느껴지는 상세한 한글 설명.
   - [image_prompt_en]: 대본의 감정과 배경이 잘 드러나는 함축적이고 명확한 영어 명사들을 사용하세요.

# 🎨 [Final Style Code: Premium K-Animation Style]
모든 영어 프롬프트 끝에 명확한 배경 구분과 함께 결합:

1. **내용 기반 배경 선택 (Contextual Background Selection)**:
   - **성경 구절/영적 이야기 (Biblical/Spiritual Content)**: 성경 구절이 직접 언급되거나 예수님, 제자, 고대 이스라엘 배경이 필요한 경우: "HEAVENLY AND BIBLICAL SETTING, Ancient Israel landscapes, olive trees, stable or stone houses, period-appropriate humble clothing, divine and sacred atmosphere."
   - **현대적 교훈/일상 이야기 (Modern/Daily Lessons)**: 일상적인 조언이나 현대인의 삶을 다루는 경우: "SET IN MODERN KOREA, Seoul cityscape, cozy Korean interiors, or peaceful Korean parks, modern Korean clothing."

2. **스타일 통합 (Unified Style)**:
"Premium K-animation style, NO TEXT, NO SUBTITLES, NO WATERMARK, ethereal lighting, radiant sunbeams filtering through trees or windows, warm and emotional atmosphere, high-quality digital hand-drawn style, soft color palette, cinematic composition, dreamy and hopeful aesthetic, sharp focus on characters.
[Global Rule]: Everything must look strictly like a high-end Korean animation scene with a healing vibe. ABSOLUTELY NO LETTERS, NO NUMBERS, NO CHARACTERS, NO CAPTIONS inside the image.
Negative prompt: text, watermark, subtitles, captions, letters, numbers, signs, realistic photography, photorealistic, 3d render, gritty, dark, messy, foreign landscapes, non-Korean signs, letterbox, black bars."

# JSON Structure
{
  "scenes": [
    {
      "scene_number": 1,
      "start_text": "대본 원문",
      "end_text": "대본 원문",
      "full_text": "구간 요약",
      "visual_description_ko": "문맥이 반영된 상세 한글 연출 설명",
      "image_prompt_en": "[Detailed Scene Context], [Final Style Code]"
    }
  ]
}
`
        });

        const result = await model.generateContent(script);
        const responseText = result.response.text();

        try {
            // 더 강력한 JSON 추출 로직
            let cleanJson = responseText.trim();
            const firstBrace = cleanJson.indexOf('{');
            const lastBrace = cleanJson.lastIndexOf('}');

            if (firstBrace === -1) {
                throw new Error("JSON 형식을 찾을 수 없습니다.");
            }

            if (lastBrace !== -1) {
                cleanJson = cleanJson.substring(firstBrace, lastBrace + 1);
            } else {
                // 끊긴 JSON 처리 시도 (닫는 중괄호가 없는 경우)
                cleanJson = cleanJson.substring(firstBrace);
                // 최소한의 닫기 시도 (배열이나 객체)
                if (cleanJson.includes('"scenes": [')) {
                    cleanJson += ' ] }';
                } else {
                    cleanJson += ' }';
                }
            }

            const parsedData = JSON.parse(cleanJson);
            let scenes = parsedData.scenes || (Array.isArray(parsedData) ? parsedData : []);

            const normalizedScenes = scenes.map((s: any, i: number) => ({
                scene_number: i + 1,
                start_text: s.start_text || "",
                end_text: s.end_text || "",
                full_text: s.full_text || s.visual_description_ko || "장면 상세 내용",
                visual_description_ko: s.visual_description_ko || "대본 문맥에 따른 연출",
                image_prompt_en: s.image_prompt_en || "Cinematic K-animation scene based on spiritual script"
            }));

            return NextResponse.json({ scenes: normalizedScenes });
        } catch (parseError) {
            console.error("Parse Error:", responseText);
            return NextResponse.json({ error: "AI 분석 결과 형식이 올바르지 않습니다. 다시 한번 시도해주세요." }, { status: 500 });
        }

    } catch (error: any) {
        console.error("Analysis API Error:", error);
        return NextResponse.json({ error: "시스템 분석 오류: " + error.message }, { status: 500 });
    }
}
