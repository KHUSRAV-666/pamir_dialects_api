import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { LanguageCode, PamirLanguage } from '@prisma/client';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

describe('Words API (e2e)', () => {
  let app: INestApplication<App>;
  const prismaMock = {
    $connect: jest.fn(),
    $disconnect: jest.fn(),
    word: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /words?q= returns [] without hitting DB', () => {
    return request(app.getHttpServer())
      .get('/words')
      .query({ q: '  ' })
      .expect(200)
      .expect([]);
  });

  it('POST /words validates base language', () => {
    return request(app.getHttpServer())
      .post('/words')
      .send({
        text: 'test',
        language: 'RUSSIAN',
        translations: [],
        examples: [],
      })
      .expect(400);
  });

  it('POST /words creates via Prisma', async () => {
    const created = {
      id: 1,
      text: 'салом',
      language: PamirLanguage.SHUGNAN,
      transcription: '',
      description: '',
      audioUrl: null as string | null,
      createdAt: new Date(),
      updatedAt: new Date(),
      translations: [
        {
          id: 1,
          wordId: 1,
          language: LanguageCode.RUSSIAN,
          text: 'привет',
          transcription: '',
          description: '',
          audioUrl: null as string | null,
        },
      ],
      examples: [{ id: 1, wordId: 1, text: 'example' }],
    };
    prismaMock.word.create.mockResolvedValueOnce(created);

    const res = await request(app.getHttpServer())
      .post('/words')
      .send({
        text: 'салом',
        language: 'SHUGNAN',
        translations: [
          {
            language: 'RUSSIAN',
            text: 'привет',
            transcription: '',
            description: '',
          },
        ],
        examples: [{ text: 'example' }],
      })
      .expect(201);

    const body = res.body as {
      id: number;
      translations: { language: string }[];
    };
    expect(body.id).toBe(1);
    expect(body.translations[0].language).toBe('RUSSIAN');
    expect(prismaMock.word.create).toHaveBeenCalled();
  });
});
