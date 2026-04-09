import { LanguageCode, PamirLanguage } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { WordBodyDto } from './dto/word-body.dto';
export declare class WordsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    search(q: string): Promise<{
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
    }[]>;
    findOne(id: number): Promise<{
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
    }>;
    create(dto: WordBodyDto): Promise<{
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
    }>;
    update(id: number, dto: WordBodyDto): Promise<{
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
    }>;
    private assertPamirBase;
    private buildCreateData;
    private mapTranslationsCreate;
    private mapExamplesCreate;
}
