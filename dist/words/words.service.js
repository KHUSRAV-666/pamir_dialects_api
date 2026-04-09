"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WordsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const word_serializer_1 = require("./word-serializer");
let WordsService = class WordsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async search(q) {
        const term = q.trim();
        if (!term) {
            return [];
        }
        const rows = await this.prisma.word.findMany({
            where: {
                OR: [
                    { text: { contains: term, mode: 'insensitive' } },
                    { description: { contains: term, mode: 'insensitive' } },
                    { transcription: { contains: term, mode: 'insensitive' } },
                ],
            },
            include: { translations: true, examples: true },
            orderBy: { updatedAt: 'desc' },
            take: 100,
        });
        return rows.map(word_serializer_1.serializeWord);
    }
    async findOne(id) {
        const row = await this.prisma.word.findUnique({
            where: { id },
            include: { translations: true, examples: true },
        });
        if (!row) {
            throw new common_1.NotFoundException(`Word ${id} not found`);
        }
        return (0, word_serializer_1.serializeWord)(row);
    }
    async create(dto) {
        this.assertPamirBase(dto.language);
        const data = this.buildCreateData(dto);
        const row = await this.prisma.word.create({
            data,
            include: { translations: true, examples: true },
        });
        return (0, word_serializer_1.serializeWord)(row);
    }
    async update(id, dto) {
        this.assertPamirBase(dto.language);
        const existing = await this.prisma.word.findUnique({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException(`Word ${id} not found`);
        }
        const row = await this.prisma.word.update({
            where: { id },
            data: {
                text: dto.text,
                language: dto.language,
                transcription: dto.transcription ?? '',
                description: dto.description ?? '',
                audioUrl: dto.audio_url?.trim() ? dto.audio_url : null,
                translations: {
                    deleteMany: {},
                    create: this.mapTranslationsCreate(dto),
                },
                examples: {
                    deleteMany: {},
                    create: this.mapExamplesCreate(dto),
                },
            },
            include: { translations: true, examples: true },
        });
        return (0, word_serializer_1.serializeWord)(row);
    }
    assertPamirBase(lang) {
        const ok = Object.values(client_1.PamirLanguage).includes(lang);
        if (!ok) {
            throw new common_1.UnprocessableEntityException(`Invalid base language: ${lang}. Must be a Pamir language only.`);
        }
    }
    buildCreateData(dto) {
        return {
            text: dto.text,
            language: dto.language,
            transcription: dto.transcription ?? '',
            description: dto.description ?? '',
            audioUrl: dto.audio_url?.trim() ? dto.audio_url : null,
            translations: {
                create: this.mapTranslationsCreate(dto),
            },
            examples: {
                create: this.mapExamplesCreate(dto),
            },
        };
    }
    mapTranslationsCreate(dto) {
        const list = dto.translations ?? [];
        return list.map((t) => {
            if (!Object.values(client_1.LanguageCode).includes(t.language)) {
                throw new common_1.UnprocessableEntityException(`Invalid translation language: ${t.language}`);
            }
            return {
                language: t.language,
                text: t.text ?? '',
                transcription: t.transcription ?? '',
                description: t.description ?? '',
                audioUrl: t.audio_url?.trim() ? t.audio_url : null,
            };
        });
    }
    mapExamplesCreate(dto) {
        const list = dto.examples ?? [];
        return list
            .map((e) => e.text?.trim() ?? '')
            .filter((text) => text.length > 0)
            .map((text) => ({ text }));
    }
};
exports.WordsService = WordsService;
exports.WordsService = WordsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WordsService);
//# sourceMappingURL=words.service.js.map