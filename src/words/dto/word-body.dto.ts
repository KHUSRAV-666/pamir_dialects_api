import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { PamirLanguage, LanguageCode } from '@prisma/client';

const PAMIR = Object.values(PamirLanguage);
const ALL_LANG = Object.values(LanguageCode);

export class TranslationBodyDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsOptional()
  @IsInt()
  word_id?: number;

  @IsString()
  @IsIn(ALL_LANG)
  language: string;

  @IsOptional()
  @IsString()
  text?: string;

  @IsOptional()
  @IsString()
  transcription?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  audio_url?: string;
}

export class ExampleBodyDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsOptional()
  @IsInt()
  word_id?: number;

  @IsString()
  text: string;
}

export class WordBodyDto {
  @IsOptional()
  @IsInt()
  id?: number;

  @IsString()
  text: string;

  @IsString()
  @IsIn(PAMIR)
  language: string;

  @IsOptional()
  @IsString()
  transcription?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  audio_url?: string;

  @IsOptional()
  @Transform(({ value }: { value: unknown }): TranslationBodyDto[] =>
    Array.isArray(value) ? (value as TranslationBodyDto[]) : [],
  )
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TranslationBodyDto)
  translations?: TranslationBodyDto[];

  @IsOptional()
  @Transform(({ value }: { value: unknown }): ExampleBodyDto[] =>
    Array.isArray(value) ? (value as ExampleBodyDto[]) : [],
  )
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ExampleBodyDto)
  examples?: ExampleBodyDto[];
}
