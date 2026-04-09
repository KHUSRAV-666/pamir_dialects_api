import { WordBodyDto } from './dto/word-body.dto';
import { WordsService } from './words.service';
export declare class WordsController {
    private readonly wordsService;
    constructor(wordsService: WordsService);
    search(q?: string): Promise<{
        translations: {
            audio_url?: string | undefined;
            id: number;
            word_id: number;
            language: import("@prisma/client").LanguageCode;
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
        language: import("@prisma/client").PamirLanguage;
        transcription: string;
        description: string;
    }[]>;
    findOne(id: number): Promise<{
        translations: {
            audio_url?: string | undefined;
            id: number;
            word_id: number;
            language: import("@prisma/client").LanguageCode;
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
        language: import("@prisma/client").PamirLanguage;
        transcription: string;
        description: string;
    }>;
    create(dto: WordBodyDto): Promise<{
        translations: {
            audio_url?: string | undefined;
            id: number;
            word_id: number;
            language: import("@prisma/client").LanguageCode;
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
        language: import("@prisma/client").PamirLanguage;
        transcription: string;
        description: string;
    }>;
    update(id: number, dto: WordBodyDto): Promise<{
        translations: {
            audio_url?: string | undefined;
            id: number;
            word_id: number;
            language: import("@prisma/client").LanguageCode;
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
        language: import("@prisma/client").PamirLanguage;
        transcription: string;
        description: string;
    }>;
}
