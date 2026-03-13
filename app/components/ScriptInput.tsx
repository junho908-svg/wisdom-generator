import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface ScriptInputProps {
    onAnalyze: (script: string) => Promise<void>;
    isAnalyzing: boolean;
}

export function ScriptInput({ onAnalyze, isAnalyzing }: ScriptInputProps) {
    const [script, setScript] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (script.trim()) {
            onAnalyze(script);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-800">대본 입력</h2>
            <form onSubmit={handleSubmit}>
                <textarea
                    className="w-full h-48 p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900"
                    placeholder="여기에 유튜브 대본을 붙여넣으세요..."
                    value={script}
                    onChange={(e) => setScript(e.target.value)}
                    disabled={isAnalyzing}
                />
                <div className="mt-4 flex justify-end">
                    <button
                        type="submit"
                        disabled={!script.trim() || isAnalyzing}
                        className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        {isAnalyzing ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                분석 중...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4 mr-2" />
                                장면 분석하기
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
