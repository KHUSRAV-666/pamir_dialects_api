export declare class TranslationBodyDto {
    id?: number;
    word_id?: number;
    language: string;
    text?: string;
    transcription?: string;
    description?: string;
    audio_url?: string;
}
export declare class ExampleBodyDto {
    id?: number;
    word_id?: number;
    text: string;
}
export declare class WordBodyDto {
    id?: number;
    text: string;
    language: string;
    transcription?: string;
    description?: string;
    audio_url?: string;
    translations?: TranslationBodyDto[];
    examples?: ExampleBodyDto[];
}
