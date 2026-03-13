import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();
        const googleKey = req.headers.get('x-google-api-key');

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        if (!googleKey) {
            return NextResponse.json(
                { error: 'Google API Key가 설정되지 않았습니다.' },
                { status: 401 }
            );
        }

        // --- Use Gemini 2.5 Flash Image via generateContent ---
        try {
            const modelId = 'gemini-2.5-flash-image';
            // Note: Gemini 2.5 models often use generateContent instead of predict
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${googleKey}`;

            console.log(`Attempting image generation with model: ${modelId} (Nano Banana) using generateContent`);

            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: `A cinematic 16:9 landscape widescreen image, fill the entire frame from edge to edge without any borders: ${prompt}` }]
                    }]
                })
            });

            if (response.ok) {
                const data = await response.json();

                // Gemini image models return the image as inlineData in the response candidates
                const candidate = data.candidates?.[0];
                const parts = candidate?.content?.parts;
                const imagePart = parts?.find((p: any) => p.inlineData);

                if (imagePart && imagePart.inlineData) {
                    const base64Image = imagePart.inlineData.data;
                    const mimeType = imagePart.inlineData.mimeType || 'image/png';
                    return NextResponse.json({
                        url: `data:${mimeType};base64,${base64Image}`,
                        source: 'google'
                    });
                }

                // Fallback for different response structures
                if (data.predictions && data.predictions.length > 0) {
                    const base64Image = data.predictions[0].bytesBase64Encoded;
                    return NextResponse.json({
                        url: `data:image/png;base64,${base64Image}`,
                        source: 'google'
                    });
                }

                throw new Error("이미지 데이터가 응답에 포함되지 않았습니다.");
            }

            const errorData = await response.json();
            const errorMessage = errorData.error?.message || "이미지 생성에 실패했습니다.";
            console.error('Gemini Image failed:', JSON.stringify(errorData));

            // Helpful message for the user if the model is still not found
            if (errorMessage.includes("not found")) {
                throw new Error(`'gemini-2.5-flash-image' 모델을 사용할 수 없습니다. API 키의 권한이나 모델 지원 여부를 확인해주세요. (Error: ${errorMessage})`);
            }

            throw new Error(errorMessage);

        } catch (err: any) {
            console.error('Image Generation Error:', err);
            throw err;
        }

    } catch (error: any) {
        console.error('Final API Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate image' },
            { status: 500 }
        );
    }
}
