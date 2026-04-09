import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { LanguageCode, PamirLanguage, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { WordBodyDto } from './dto/word-body.dto';
import { serializeWord } from './word-serializer';

@Injectable()
export class WordsService {
  constructor(private readonly prisma: PrismaService) {}

  async search(q: string) {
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
    return rows.map(serializeWord);
  }

  async findOne(id: number) {
    const row = await this.prisma.word.findUnique({
      where: { id },
      include: { translations: true, examples: true },
    });
    if (!row) {
      throw new NotFoundException(`Word ${id} not found`);
    }
    return serializeWord(row);
  }

  async create(dto: WordBodyDto) {
    this.assertPamirBase(dto.language);
    const data = this.buildCreateData(dto);
    const row = await this.prisma.word.create({
      data,
      include: { translations: true, examples: true },
    });
    return serializeWord(row);
  }

  async update(id: number, dto: WordBodyDto) {
    this.assertPamirBase(dto.language);
    const existing = await this.prisma.word.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Word ${id} not found`);
    }
    const row = await this.prisma.word.update({
      where: { id },
      data: {
        text: dto.text,
        language: dto.language as PamirLanguage,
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
    return serializeWord(row);
  }

  private assertPamirBase(lang: string) {
    const ok = Object.values(PamirLanguage).includes(lang as PamirLanguage);
    if (!ok) {
      throw new UnprocessableEntityException(
        `Invalid base language: ${lang}. Must be a Pamir language only.`,
      );
    }
  }

  private buildCreateData(dto: WordBodyDto): Prisma.WordCreateInput {
    return {
      text: dto.text,
      language: dto.language as PamirLanguage,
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

  private mapTranslationsCreate(dto: WordBodyDto) {
    const list = dto.translations ?? [];
    return list.map((t) => {
      if (!Object.values(LanguageCode).includes(t.language as LanguageCode)) {
        throw new UnprocessableEntityException(
          `Invalid translation language: ${t.language}`,
        );
      }
      return {
        language: t.language as LanguageCode,
        text: t.text ?? '',
        transcription: t.transcription ?? '',
        description: t.description ?? '',
        audioUrl: t.audio_url?.trim() ? t.audio_url : null,
      };
    });
  }

  private mapExamplesCreate(dto: WordBodyDto) {
    const list = dto.examples ?? [];
    return list
      .map((e) => e.text?.trim() ?? '')
      .filter((text) => text.length > 0)
      .map((text) => ({ text }));
  }
}
