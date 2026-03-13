import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Check } from 'lucide-react';

interface ApiKeyInputProps {
    googleKey: string;
    onGoogleKeyChange: (key: string) => void;
}

export function ApiKeyInput({ googleKey, onGoogleKeyChange }: ApiKeyInputProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [tempGoogleKey, setTempGoogleKey] = useState('');
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        setTempGoogleKey(googleKey);
    }, [googleKey]);

    const handleSave = () => {
        onGoogleKeyChange(tempGoogleKey);
        localStorage.setItem('google_api_key', tempGoogleKey);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-sm border border-blue-100 flex flex-col gap-4 mb-8">

            {/* Google Key Input */}
            <div className="flex items-center gap-4">
                <div className="flex-shrink-0 p-2 bg-blue-50 rounded-full">
                    <Key className="w-5 h-5 text-blue-500" />
                </div>
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                        Google API Key (Gemini & Nano Banana)
                    </label>
                    <div className="relative">
                        <input
                            type={isVisible ? "text" : "password"}
                            value={tempGoogleKey}
                            onChange={(e) => setTempGoogleKey(e.target.value)}
                            placeholder="AI Studio Key를 입력하세요"
                            className="w-full text-sm p-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        <button
                            type="button"
                            onClick={() => setIsVisible(!isVisible)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>

            <button
                onClick={handleSave}
                className={`w-full py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 ${isSaved
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
            >
                {isSaved ? <><Check className="w-4 h-4" /> 저장됨</> : 'API 키 저장'}
            </button>
        </div>
    );
}
