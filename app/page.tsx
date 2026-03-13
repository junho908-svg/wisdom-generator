'use client';

import { useState, useEffect } from 'react';
import { ScriptInput } from './components/ScriptInput';
import { SceneItem } from './components/SceneItem';
import { ApiKeyInput } from './components/ApiKeyInput';
import { Scene, ScriptAnalysisResult } from './types';
import { AlertCircle } from 'lucide-react';

export default function Home() {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [googleKey, setGoogleKey] = useState('');

  useEffect(() => {
    const savedGoogleKey = localStorage.getItem('google_api_key');
    if (savedGoogleKey) setGoogleKey(savedGoogleKey);
  }, []);

  const MASTER_STORYBOARD: Scene[] = [
    { scene_number: 1, start_text: "혹시 밤에 잠들기 전...", end_text: "...이런 불안한 마음 말입니다.", full_text: "혹시 밤에 잠들기 전... 이런 불안한 마음 말입니다.", visual_description_ko: "[청년 남성] 어두운 방, 침대에 앉아 창밖을 보며 고민함", image_prompt_en: "A young man sitting on the edge of a bed in a dark room at night, looking at his hands with a worried expression, moonlight through curtains, blue tones." },
    { scene_number: 2, start_text: "많은 그리스도인들이 이 질문으로...", end_text: "...두려움 말입니다.", full_text: "많은 그리스도인들이 이 질문으로... 자격을 잃은 건 아닐까 하는 두려움 말입니다.", visual_description_ko: "[다양한 군상] 비 오는 거리, 각자의 고민에 빠진 사람들", image_prompt_en: "A split-screen showing a tired office worker and a student looking out of a rainy window with anxious faces, melancholic K-animation." },
    { scene_number: 3, start_text: "오늘 그 불안은 여기서 끝납니다...", end_text: "...그럼 시작해 보겠습니다.", full_text: "오늘 그 불안은 여기서 끝납니다... 그럼 시작해 보겠습니다.", visual_description_ko: "[배경] 서울 한강 위로 구름이 걷히며 햇살이 쏟아짐", image_prompt_en: "Dark clouds parting over the Han River to reveal a brilliant, golden sun. Cinematic sunrise, hopeful and majestic atmosphere." },
    { scene_number: 4, start_text: "구원의 확신을 이해하려면...", end_text: "...선택하셨기 때문입니다.", full_text: "구원의 확신을 이해하려면... 하나님이 주시기로 선택하셨기 때문입니다.", visual_description_ko: "[어린아이] 하늘에서 내려오는 빛나는 선물을 받음", image_prompt_en: "A small innocent child with wide eyes reaching out to catch a glowing golden gift box falling from a bright sky, magical sparkles." },
    { scene_number: 5, start_text: "둘째, 구원은 믿음으로 받습니다...", end_text: "...그저 감사히 받습니다.", full_text: "둘째, 구원은 믿음으로 받습니다... 그저 감사히 받습니다.", visual_description_ko: "[중년 여성] 밝은 거실에서 선물을 받고 환하게 웃음", image_prompt_en: "A middle-aged woman holding a glowing gift in a cozy sunlit living room, smiling with deep peace and gratitude, warm colors." },
    { scene_number: 6, start_text: "이것이 기독교를 모든 종교와...", end_text: "...다 준비해 놓으셨습니다.", full_text: "이것이 기독교를 모든 종교와... 이미 예수님이 다 준비해 놓으셨습니다.", visual_description_ko: "[배경] 노을 진 언덕 위, 황금빛 십자가의 실루엣", image_prompt_en: "A majestic silhouette of a cross on a hill at sunset, radiating a powerful golden aura, beautiful orange and purple sky." },
    { scene_number: 7, start_text: "그렇다면 구원받기 위해...", end_text: "...이것이 구원의 기초입니다.", full_text: "그렇다면 구원받기 위해... 이것이 구원의 기초입니다.", visual_description_ko: "[청년 여성] 교회 의자에 앉아 간절히 기도하는 모습", image_prompt_en: "A close-up of a young woman with eyes closed, whispering a sincere prayer in a quiet church, warm candlelight on her face." },
    { scene_number: 8, start_text: "나의 노력이 아니라...", end_text: "...손에서 빼앗을 수 없느니라.", full_text: "나의 노력이 아니라... 아무도 아버지 손에서 빼앗을 수 없느니라.", visual_description_ko: "[상징] 거대한 빛의 두 손이 한 사람을 감싸 보호함", image_prompt_en: "Two gigantic, translucent hands of golden light gently cupping a small human figure. Dark storm outside, but calm inside the hands." },
    { scene_number: 9, start_text: "이 말씀을 천천히 되새겨 보십시오...", end_text: "...사랑에서 끊을 수 없으리라.", full_text: "이 말씀을 천천히 되새겨 보십시오... 하나님의 사랑에서 끊을 수 없으리라.", visual_description_ko: "[상징] 끊어지지 않는 빛의 사슬이 하늘과 연결됨", image_prompt_en: "An unbreakable chain made of pure golden light connecting a person to a starry heaven, radiant and powerful composition." },
    { scene_number: 10, start_text: "바울은 확신한다고 말합니다...", end_text: "...우리는 확신하노라.", full_text: "바울은 확신한다고 말합니다... 그리스도 예수의 날까지 이루실 줄을 우리는 확신하노라.", visual_description_ko: "[노년 남성] 지팡이를 짚고 빛의 수평선을 향해 걷는 노인", image_prompt_en: "An elderly man walking calmly towards a bright golden horizon on a peaceful path, feeling secure and certain." },
    { scene_number: 11, start_text: "하나님이 시작하신 일은...", end_text: "...온전히 깨끗하니라.", full_text: "하나님이 시작하신 일은... 이미 목욕한 자는 발밖에 씻을 필요가 없느니라 온전히 깨끗하니라.", visual_description_ko: "[배경/상징] 맑은 대야의 물에 빛이 반사되어 반짝임", image_prompt_en: "Crystal clear water in a wooden basin reflecting dazzling light, sparkling water droplets, pure and refreshing visual." },
    { scene_number: 12, start_text: "목욕은 한 번입니다...", end_text: "...사역에 달려 있습니다.", full_text: "목욕은 한 번입니다... 예수님의 완전한 사역에 달려 있습니다.", visual_description_ko: "[상징] 중보하시는 예수님의 따뜻한 빛의 형체", image_prompt_en: "A warm, glowing silhouette of Christ standing behind a person, placing a hand on their shoulder. Protective and divine aura." },
    { scene_number: 13, start_text: "그렇다면 왜 많은 그리스도인들이...", end_text: "...말씀은 영원히 서리라.", full_text: "그렇다면 왜 많은 그리스도인들이... 하나님의 말씀은 영원히 서리라.", visual_description_ko: "[청년 남성] 폭풍 속에서도 빛나는 성경을 붙잡는 남성", image_prompt_en: "A man standing in a windstorm, holding a glowing Bible close to his chest. The book is the only source of light." },
    { scene_number: 14, start_text: "여러분의 감정이 어떠하든...", end_text: "...있다는 증거입니다.", full_text: "여러분의 감정이 어떠하든... 아직 과정 중에 있다는 증거입니다.", visual_description_ko: "[상징] 돌 틈 사이에서 자라나는 작은 초록 새싹", image_prompt_en: "A small green sprout growing from a crack in a hard stone, blooming into a tiny flower under a single sunbeam." },
    { scene_number: 15, start_text: "예를 들어 보겠습니다...", end_text: "...이미 모든 죄를 덮었기 때문입니다.", full_text: "예를 들어 보겠습니다... 예수님의 피가 이미 모든 죄를 덮었기 때문입니다.", visual_description_ko: "[상징] 어두운 그림자들을 막아내는 빛의 방패", image_prompt_en: "A person holding a shield of golden light that deflects dark, whispering shadows and arrows. Powerful spiritual defense." },
    { scene_number: 16, start_text: "이것이 확신을 잃는 3가지 이유입니다...", end_text: "...자녀임을 증거하십니다.", full_text: "이것이 확신을 잃는 3가지 이유입니다... 성령은 우리가 하나님의 자녀임을 증거하십니다.", visual_description_ko: "[배경/상징] 평화로운 성당 내부로 내려오는 흰 비둘기 빛", image_prompt_en: "A white dove made of pure light descending through a stained glass window into a quiet, peaceful cathedral." },
    { scene_number: 17, start_text: "여러분 안에 하나님을 향한 갈망이 있습니까?...", end_text: "...이것은 구원의 표지입니다.", full_text: "여러분 안에 하나님을 향한 갈망이 있습니까?... 이것은 구원의 표지입니다.", visual_description_ko: "[다양한 군상] 카페에서 서로 웃으며 대화하는 신자들", image_prompt_en: "A group of people (young and old) sitting together in a warm cafe, laughing and sharing bread. Heartwarming community vibe." },
    { scene_number: 18, start_text: "다섯째, 세상을 이깁니다...", end_text: "...진짜 구원의 표지들입니다.", full_text: "다섯째, 세상을 이깁니다... 그분이 여러분을 승리하게 하십니다 이것이 진짜 구원의 표지들입니다.", visual_description_ko: "[청년 여성] 높은 산 정상에서 밝은 해를 바라보는 여성", image_prompt_en: "A young woman standing on a mountain peak at dawn, looking at the sunrise with a triumphant and joyful smile." },
    { scene_number: 19, start_text: "이제 실제적인 질문을 해봅시다...", end_text: "...말씀으로 말미암았느니라.", full_text: "이제 실제적인 질문을 해봅시다... 믿음은 들음에서 나며 들음은 그리스도의 말씀으로 말미암았느니라.", visual_description_ko: "[노년 남성] 창가에서 돋보기를 쓰고 성경을 읽는 노인", image_prompt_en: "An elderly man with glasses reading a large Bible at a desk by a sunny window, steam rising from a teacup. Cozy atmosphere." },
    { scene_number: 20, start_text: "하나님의 말씀이 여러분의 마음에...", end_text: "...확신을 회복하는 방법입니다.", full_text: "하나님의 말씀이 여러분의 마음에... 순종은 우리 믿음을 강하게 만듭니다 이것이 확신을 회복하는 방법입니다.", visual_description_ko: "[청년 남성] 말씀을 들으며 벚꽃 핀 길을 산책하는 청년", image_prompt_en: "A young man walking through a park with cherry blossoms, wearing earphones and looking peaceful. Soft spring sunlight." },
    { scene_number: 21, start_text: "구원의 확신이 우리 삶에 어떤 영향을...", end_text: "...그녀의 앞에 나아갈지어다.", full_text: "구원의 확신이 우리 삶에 어떤 영향을... 기쁨으로 여호와를 섬기며 노래하면서 그의 앞에 나아갈지어다.", visual_description_ko: "[청년 여성] 푸른 들판에서 팔을 벌리고 자유롭게 달림", image_prompt_en: "A young woman in a white dress running through a vast green field under a clear blue sky, looking up with immense joy." },
    { scene_number: 22, start_text: "기쁨으로 섬깁니다...", end_text: "...의롭게 살게 합니다.", full_text: "기쁨으로 섬깁니다... 은혜는 우리를 양육합니다... 의롭게 살게 합니다.", visual_description_ko: "[상징] 어두운 도시를 뒤로하고 맑은 숲으로 들어가는 발걸음", image_prompt_en: "Feet walking away from a grey, noisy city into a lush, sun-drenched green forest. Transition from gloom to life." },
    { scene_number: 23, start_text: "선한 일을 열심히 하는...", end_text: "...사망을 정복하셨기 때문입니다.", full_text: "선한 일을 열심히 하는... 예수님이 이미 사망을 정복하셨기 때문입니다.", visual_description_ko: "[배경/상징] 구름 위에 떠 있는 찬란한 황금 도시와 끊어진 사슬", image_prompt_en: "A glorious golden city of light appearing in the clouds, with broken iron chains falling away in the foreground." },
    { scene_number: 24, start_text: "이제 마지막 질문을 드립니다...", end_text: "...여러분은 구원받았습니다.", full_text: "이제 마지막 질문을 드립니다... 여러분은 구원받았습니다.", visual_description_ko: "[클로즈업] 기도하는 아이, 청년, 노인의 손 콜라주", image_prompt_en: "A montage of diverse hands (small child, strong adult, wrinkled elderly) all folded together in sincere prayer." },
    { scene_number: 25, start_text: "결코 내쫓지 않으신다고 약속하셨습니다...", end_text: "...다음 영상에서 뵙겠습니다.", full_text: "결코 내쫓지 않으신다고 약속하셨습니다... 다음 영상에서 뵙겠습니다.", visual_description_ko: "[배경] 서울 도심 너머로 지는 평화로운 노을과 십자가", image_prompt_en: "A peaceful sunset over the Seoul skyline with a small church cross in the distance. Fade to warm white light." },
  ];

  const [inputMode, setInputMode] = useState<'script' | 'storyboard'>('script');
  const [rawStoryboard, setRawStoryboard] = useState('');

  const handleApplyMasterStoryboard = () => {
    // Add master prompts logic to scenes
    const scenesWithMasterPrompt = MASTER_STORYBOARD.map(scene => ({
      ...scene,
      image_prompt_en: `${scene.image_prompt_en} --ar 16:9 --s 250, High-quality realistic photography style, SET IN MODERN KOREA, authentic Korean background (Seoul cityscape, Korean interior, local parks), natural lighting, 8k, photorealistic. Everything must look like South Korea. Negative prompt: foreign landscapes, non-Korean signs, anime, drawing, illustration, 2d, 3d render, text, watermark.`
    }));
    setScenes(scenesWithMasterPrompt);
    setError(null);
  };

  const handleImportStoryboard = () => {
    // Immediate feedback: Clear existing data and errors
    setScenes([]);
    setError(null);

    try {
      if (!rawStoryboard.trim()) {
        setError('스토리보드 데이터를 입력해주세요.');
        return;
      }

      // --- Ver 10.0: Robust Scene Extractor ---
      const cleanedInput = rawStoryboard.trim();
      let extractedScenes: Scene[] = [];

      // 1. Check if it's JSON first
      try {
        if (cleanedInput.startsWith('{') || cleanedInput.startsWith('[')) {
          const parsed = JSON.parse(cleanedInput);
          const rawScenes = Array.isArray(parsed) ? parsed : (parsed.scenes || []);
          if (Array.isArray(rawScenes) && rawScenes.length > 0) {
            extractedScenes = rawScenes.map((s, i) => ({
              scene_number: parseInt(String(s.scene_number || i + 1)),
              start_text: s.start_text || "",
              end_text: s.end_text || "",
              full_text: s.full_text || s.visual_description_ko || "장면 내용",
              visual_description_ko: s.visual_description_ko || "연출 설명",
              image_prompt_en: s.image_prompt_en || s.prompt || s.image_prompt || ""
            })).filter(s => s.image_prompt_en);
          }
        }
      } catch (e) {
        // Not valid JSON, proceed to text parsing
      }

      // 2. Text/Table/CSV Parsing if JSON failed or produced nothing
      if (extractedScenes.length === 0) {
        // Pre-process: handle weird triple quotes often found in copied Excel/Sheets data
        const normalizedInput = cleanedInput.replace(/"""/g, '"');
        const lines = normalizedInput.split('\n');

        lines.forEach((line) => {
          const trimmedLine = line.trim();

          // Skip headers and noise
          if (!trimmedLine || trimmedLine.length < 5) return;
          if (trimmedLine.includes('---')) return;
          if (trimmedLine.includes('번호') && (trimmedLine.includes('설명') || trimmedLine.includes('프롬프트'))) return;

          // Segment Analysis: Split by table pipes, tabs, OR commas
          const hasManyPipes = (trimmedLine.match(/\|/g) || []).length >= 2;
          const hasManyCommas = (trimmedLine.match(/,/g) || []).length >= 2;

          let parts: string[] = [];
          if (hasManyPipes) {
            parts = trimmedLine.split('|').map(p => p.trim());
          } else if (hasManyCommas) {
            // Robust CSV split: handle quotes and tricky spacing
            parts = trimmedLine.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(p => p.trim());
          } else {
            parts = trimmedLine.split(/\t|\s{4,}/).map(p => p.trim());
          }

          // Clean all parts from surrounding quotes and whitespace
          parts = parts.map(p => p.replace(/^["'\s\uFEFF\xA0]+|["'\s\uFEFF\xA0]+$/g, '').trim()).filter(p => p !== "");

          if (parts.length < 2) return;

          // Try to find scene number
          let sceneNum = extractedScenes.length + 1;
          const numMatch = parts[0].match(/^(\d+)/);
          if (numMatch) {
            sceneNum = parseInt(numMatch[1]);
          }

          // Smart Column Mapping
          let bestPrompt = "";
          let bestKoDesc = "";
          let startText = "";
          let endText = "";

          // If we have exactly 4 columns (Num, Start, End, Prompt/Desc)
          if (parts.length >= 4) {
            startText = parts[1];
            endText = parts[2];
            // If the 4th part is mostly English, it's the prompt
            const lastPart = parts[parts.length - 1];
            const enRatio = (lastPart.match(/[a-zA-Z]/g) || []).length / (lastPart.length || 1);
            if (enRatio > 0.3) {
              bestPrompt = lastPart;
              bestKoDesc = parts[3] !== bestPrompt ? parts[3] : "가져온 장면";
            } else {
              bestKoDesc = lastPart;
              bestPrompt = lastPart; // Fallback
            }
          } else {
            // Dynamic allocation for other formats
            parts.forEach((part, idx) => {
              if (idx === 0 && /^\d+$/.test(part)) return;

              const total = part.length || 1;
              const enCount = (part.match(/[a-zA-Z]/g) || []).length;
              const koCount = (part.match(/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g) || []).length;
              const enRatio = enCount / total;

              if (enRatio > 0.4 && total > 12 && !bestPrompt) {
                bestPrompt = part;
              } else if (koCount > 5 && !bestKoDesc) {
                bestKoDesc = part;
              } else if (!startText) {
                startText = part;
              } else if (!endText) {
                endText = part;
              }
            });
          }

          if (bestPrompt || bestKoDesc || startText) {
            extractedScenes.push({
              scene_number: sceneNum,
              start_text: startText,
              end_text: endText,
              full_text: "스토리보드 입력 데이터",
              visual_description_ko: bestKoDesc || startText || "가져온 장면",
              image_prompt_en: bestPrompt || bestKoDesc || startText || ""
            });
          }
        });

        // 3. Fallback: If line-by-line failed, try a looser block-based approach
        if (extractedScenes.length === 0) {
          // Look for any large segments of text that look like prompts
          const segments = cleanedInput.match(/"[^"]+"|[a-zA-Z\s,]{30,}/g);
          if (segments) {
            segments.forEach((seg, i) => {
              const cleanSeg = seg.replace(/^"+|"+$/g, '').trim();
              if (cleanSeg.length > 20) {
                extractedScenes.push({
                  scene_number: i + 1,
                  start_text: "",
                  end_text: "",
                  full_text: "스토리보드 입력 데이터",
                  visual_description_ko: "식별된 장면",
                  image_prompt_en: cleanSeg
                });
              }
            });
          }
        }
      }

      if (extractedScenes.length > 0) {
        // Remove duplicates and sort
        const uniqueMap = new Map();
        extractedScenes.forEach(s => {
          // Keep the one with longer prompt if number is same
          if (!uniqueMap.has(s.scene_number) || s.image_prompt_en.length > uniqueMap.get(s.scene_number).image_prompt_en.length) {
            uniqueMap.set(s.scene_number, s);
          }
        });

        const finalScenes = Array.from(uniqueMap.values()).sort((a, b) => a.scene_number - b.scene_number);

        // Apply master style suffix if missing
        const stylizedScenes = finalScenes.map(scene => {
          let prompt = scene.image_prompt_en;
          // Only add suffix if it doesn't already look stylized (no --ar or complex style keywords)
          if (!prompt.includes('--ar') && !prompt.includes('Negative prompt')) {
            prompt = `${prompt} --ar 16:9 --s 250, High-quality realistic photography style, SET IN MODERN KOREA, authentic Korean background (Seoul streets, Korean apartment interior, local scenery), natural lighting, 8k, photorealistic. STRICTLY KOREAN VIBE. Negative prompt: foreign style, anime, drawing, illustration, 2d, 3d render, text, watermark.`;
          }
          return { ...scene, image_prompt_en: prompt };
        });

        setScenes(stylizedScenes);
        setError(null);
      } else {
        throw new Error('데이터에서 영어 프롬프트를 인식하지 못했습니다. 제미나이가 생성한 표 전체를 그대로 복사해서 붙여넣어 주세요.');
      }
    } catch (err: any) {
      setError(`스토리보드 파싱 실패: ${err.message}`);
    }
  };

  const handleAnalyze = async (script: string) => {
    if (!googleKey) {
      setError('Google API Key를 먼저 설정해주세요.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setScenes([]);


    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-google-api-key': googleKey
        },
        body: JSON.stringify({ script }),
      });

      const contentType = response.headers.get("content-type");
      if (!response.ok) {
        if (contentType && contentType.includes("application/json")) {
          const errorData = await response.json();
          throw new Error(errorData.error || '대본 분석에 실패했습니다.');
        } else {
          const errorText = await response.text();
          console.error("Server Error:", errorText);
          throw new Error(`서버에서 HTML 응답이 왔습니다(${response.status}). Netlify 환경변수(GOOGLE_API_KEY) 설정을 확인해주세요.`);
        }
      }

      const data: ScriptAnalysisResult = await response.json();
      setScenes(data.scenes);

    } catch (err: any) {
      setError(err.message || '알 수 없는 오류가 발생했습니다.');
    } finally {
      setIsAnalyzing(false);
    }
  };



  const handleGenerateImage = async (id: number, prompt: string) => {
    // User requested Google API Key for image generation
    if (!googleKey) {
      setError('Google API Key를 먼저 설정해주세요.');
      return;
    }

    setScenes(prev => prev.map(scene =>
      scene.scene_number === id ? { ...scene, isLoading: true, error: undefined } : scene
    ));

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-google-api-key': googleKey
        },
        body: JSON.stringify({ prompt }),
      });

      const contentType = response.headers.get("content-type");
      if (!response.ok) {
        if (contentType && contentType.includes("application/json")) {
          const errorData = await response.json();
          throw new Error(errorData.error || '이미지 생성에 실패했습니다.');
        } else {
          const errorText = await response.text();
          console.error("Server Error:", errorText);
          throw new Error(`서버 오류(${response.status}). 여백 없는 16:9 환경을 위해 Netlify 설정을 다시 확인해주세요.`);
        }
      }

      const { url } = await response.json();

      setScenes(prev => prev.map(scene =>
        scene.scene_number === id ? { ...scene, imageUrl: url, isLoading: false } : scene
      ));
    } catch (err: any) {
      setScenes(prev => prev.map(scene =>
        scene.scene_number === id ? { ...scene, isLoading: false, error: err.message } : scene
      ));
    }
  };

  const handleGenerateAll = async () => {
    if (!googleKey) {
      setError('Google API Key를 먼저 설정해주세요.');
      return;
    }

    // Filter scenes that don't have an image yet and are not currently loading
    const pendingScenes = scenes.filter(s => !s.imageUrl && !s.isLoading);

    if (pendingScenes.length === 0) return;

    // Generate images sequentially to avoid hitting rate limits or overwhelming the server
    for (const scene of pendingScenes) {
      await handleGenerateImage(scene.scene_number, scene.image_prompt_en);
    }
  };

  const handleUpdatePrompt = (id: number, newPrompt: string) => {
    setScenes(prev => prev.map(scene =>
      scene.scene_number === id ? { ...scene, image_prompt_en: newPrompt } : scene
    ));
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="text-center relative">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
            말씀의 지혜 생성기 Pro
          </h1>
          <p className="text-lg text-gray-600">
            제미나이에서 분석한 스토리보드를 붙여넣어 즉시 이미지를 생성하세요.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="bg-white p-1 rounded-xl shadow-inner border border-gray-200 flex gap-1">
              <button
                onClick={() => setInputMode('script')}
                className={`px-8 py-2 rounded-lg font-bold transition-all ${inputMode === 'script' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                📜 대본 분석 모드
              </button>
              <button
                onClick={() => setInputMode('storyboard')}
                className={`px-8 py-2 rounded-lg font-bold transition-all ${inputMode === 'storyboard' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                🎬 스토리보드 입력 모드
              </button>
            </div>
          </div>
        </header>

        <ApiKeyInput
          googleKey={googleKey}
          onGoogleKeyChange={setGoogleKey}
        />

        <div className={!googleKey ? 'opacity-50 pointer-events-none' : ''}>
          {inputMode === 'script' ? (
            <ScriptInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          ) : (
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-indigo-100 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                  <span>✨</span> 제미나이 마스터 스토리보드 붙여넣기
                </h3>
                <button
                  onClick={handleApplyMasterStoryboard}
                  className="text-xs px-3 py-1 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 font-medium"
                >
                  기본 마스터 샘플 로드
                </button>
              </div>
              <textarea
                value={rawStoryboard}
                onChange={(e) => setRawStoryboard(e.target.value)}
                placeholder={`제미나이에서 받은 스토리보드 내용을 입력하세요.
(장면 번호, 한글 설명, 영어 프롬프트 등이 포함된 텍스트나 JSON 형식 모두 가능합니다)`}
                className="w-full h-64 p-4 rounded-xl border-2 border-indigo-50 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none text-sm font-mono"
              />
              <button
                onClick={handleImportStoryboard}
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 text-lg"
              >
                <span>🚀</span> 이미지 생성 목차 불러오기
              </button>
            </div>
          )}
        </div>

        {(!googleKey) && (
          <p className="text-center text-red-500 text-sm font-medium">
            ☝️ 원활한 사용을 위해 Google API Key를 설정해주세요.
          </p>
        )}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md flex items-start">
            <AlertCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5" />
            <div>
              <h3 className="text-red-800 font-medium">오류 발생</h3>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        )}



        {scenes.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-orange-100">
              <h2 className="text-2xl font-bold text-gray-800">분석된 장면 ({scenes.length})</h2>
              <button
                onClick={handleGenerateAll}
                disabled={scenes.every(s => s.imageUrl || s.isLoading)}
                className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-lg shadow-md hover:from-orange-600 hover:to-amber-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <span>✨</span>
                이미지 일괄 생성
              </button>
            </div>

            <div className="space-y-6">
              {scenes.map((scene) => (
                <SceneItem
                  key={scene.scene_number}
                  scene={scene}
                  onGenerate={handleGenerateImage}
                  onUpdatePrompt={handleUpdatePrompt}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

