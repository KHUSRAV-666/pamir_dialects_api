import { LanguageCode, PamirLanguage, Translation, Word, WordExample } from '@prisma/client';
export type WordWithRelations = Word & {
    translations: Translation[];
    examples: WordExample[];
};
export declare function serializeWord(w: WordWithRelations): {
    translations: {
        audio_url?: string | undefined;
        id: number;
        word_id: number;
        language: LanguageCode;
        text: string;
        transcription: string;
        description: string;
    }[];
    examples: {
        id: number;
        word_id: number;
        text: string;
    }[];
    audio_url?: string | undefined;
    id: number;
    text: string;
    language: PamirLanguage;
    transcription: string;
    description: string;
};
