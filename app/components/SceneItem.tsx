import React from 'react';
import { Image as ImageIcon, Loader2, Download, RefreshCw } from 'lucide-react';
import { Scene } from '../types';

interface SceneItemProps {
    scene: Scene;
    onGenerate: (id: number, prompt: string) => void;
    onUpdatePrompt: (id: number, newPrompt: string) => void;
}

export function SceneItem({ scene, onGenerate, onUpdatePrompt }: SceneItemProps) {
    const imgRef = React.useRef<HTMLImageElement>(null);

    const handleDownload = async () => {
        const img = imgRef.current;
        if (!img || !img.naturalWidth) {
            alert("이미지가 아직 준비되지 않았습니다. 잠시만 기다려 주세요.");
            return;
        }

        try {
            const fileName = `wisdom-scene-${scene.scene_number}.png`;
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error("Canvas context failed");

            // Set 16:9 dimensions based on image width
            const width = img.naturalWidth;
            const height = (width * 9) / 16;
            canvas.width = width;
            canvas.height = height;

            // Draw the center portion
            const sy = Math.max(0, (img.naturalHeight - height) / 2);
            const sourceHeight = Math.min(img.naturalHeight, height);

            ctx.fillStyle = 'black';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, sy, width, sourceHeight, 0, (height - sourceHeight) / 2, width, sourceHeight);

            // --- Method 1: File System Access API (Forces "Save As" Dialog) ---
            if ('showSaveFilePicker' in window) {
                try {
                    const handle = await (window as any).showSaveFilePicker({
                        suggestedName: fileName,
                        types: [{
                            description: 'PNG Image',
                            accept: { 'image/png': ['.png'] },
                        }],
                    });

                    canvas.toBlob(async (blob) => {
                        if (blob) {
                            const writable = await handle.createWritable();
                            await writable.write(blob);
                            await writable.close();
                        }
                    }, 'image/png');
                    return; // Done
                } catch (pickerErr) {
                    // User cancelled or error, fall through to traditional method
                    console.log("File picker cancelled or failed, using fallback");
                }
            }

            // --- Method 2: Traditional Fallback (standard download) ---
            canvas.toBlob((blob) => {
                if (!blob) throw new Error("Blob creation failed");
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                setTimeout(() => {
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                }, 1000);
            }, 'image/png');

        } catch (err) {
            console.error("Download error:", err);
            // Final Fallback: Open in new tab for manual save
            if (scene.imageUrl) {
                window.open(scene.imageUrl, '_blank');
                alert("자동 저장이 차단되었습니다. 새로 열린 창에서 이미지를 우클릭하여 '다른 이름으로 저장'을 선택해 주세요.");
            }
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Left: Text and Prompt */}
                <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="inline-block px-2 py-1 text-xs font-semibold bg-indigo-100 text-indigo-700 rounded">
                            Scene #{scene.scene_number}
                        </span>
                        <span className="text-xs text-gray-500">K-Animation Style</span>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-md border border-gray-200 space-y-2">
                        <div>
                            <span className="text-xs font-bold text-gray-500 block uppercase">Script Coverage</span>
                            <div className="text-gray-800 font-medium leading-relaxed flex flex-col gap-1">
                                <p><span className="text-indigo-600 font-bold text-xs">[Start]</span> {scene.start_text}</p>
                                <p><span className="text-indigo-600 font-bold text-xs">[End]</span> {scene.end_text}</p>
                                <details className="mt-2 text-xs text-gray-400 cursor-pointer">
                                    <summary>View Full Text</summary>
                                    <p className="mt-1 text-gray-600 font-normal">{scene.full_text}</p>
                                </details>
                            </div>
                        </div>
                        <div className="pt-2 border-t border-gray-200">
                            <span className="text-xs font-bold text-gray-500 block uppercase">Visual Description (KO)</span>
                            <p className="text-gray-600 text-sm">
                                {scene.visual_description_ko}
                            </p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Image Prompt (EN)
                        </label>
                        <textarea
                            className="w-full text-sm p-3 border border-gray-300 rounded-md bg-white focus:ring-1 focus:ring-blue-500 transition-colors h-24 resize-y text-gray-900 font-mono"
                            value={scene.image_prompt_en}
                            onChange={(e) => onUpdatePrompt(scene.scene_number, e.target.value)}
                            placeholder="Design prompts here..."
                        />
                    </div>

                    <button
                        onClick={() => onGenerate(scene.scene_number, scene.image_prompt_en)}
                        disabled={scene.isLoading}
                        className="w-full flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors shadow-sm"
                    >
                        {scene.isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                생성 중...
                            </>
                        ) : scene.imageUrl ? (
                            <>
                                <RefreshCw className="w-5 h-5 mr-2" />
                                다시 생성하기
                            </>
                        ) : (
                            <>
                                <ImageIcon className="w-5 h-5 mr-2" />
                                이미지 생성하기
                            </>
                        )}
                    </button>

                    {scene.error && (
                        <p className="text-red-500 text-sm mt-2">{scene.error}</p>
                    )}
                </div>

                {/* Right: Image Result */}
                <div className="w-full md:w-[400px] flex-shrink-0">
                    <div className="aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden relative group">
                        {scene.imageUrl ? (
                            <>
                                <img
                                    ref={imgRef}
                                    src={scene.imageUrl}
                                    alt={`Generated scene ${scene.scene_number}`}
                                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                                    crossOrigin={scene.imageUrl.startsWith('data:') ? undefined : "anonymous"}
                                />
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDownload();
                                    }}
                                    className="absolute bottom-4 right-4 bg-white/95 p-3 rounded-full shadow-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:bg-orange-500 hover:text-white text-gray-800 flex items-center gap-2 font-bold text-sm z-10"
                                    title="16:9 와이드로 다운로드"
                                >
                                    <Download className="w-5 h-5" />
                                    <span>다운로드</span>
                                </button>
                            </>
                        ) : scene.isLoading ? (
                            <div className="text-center text-gray-500">
                                <Loader2 className="w-10 h-10 animate-spin mx-auto mb-2 text-indigo-500" />
                                <p className="text-sm">K-Animation 스타일로<br />그리는 중...</p>
                            </div>
                        ) : (
                            <div className="text-center text-gray-400">
                                <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">이미지가 여기에 표시됩니다</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
