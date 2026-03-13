export interface Scene {
    scene_number: number;
    start_text: string;
    end_text: string;
    full_text: string;
    visual_description_ko: string;
    image_prompt_en: string;
    imageUrl?: string;
    isLoading?: boolean;
    error?: string;
}

export interface ScriptAnalysisResult {
    scenes: Scene[];
}
