"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serializeWord = serializeWord;
function serializeWord(w) {
    return {
        id: w.id,
        text: w.text,
        language: w.language,
        transcription: w.transcription,
        description: w.description,
        ...(w.audioUrl != null && w.audioUrl !== ''
            ? { audio_url: w.audioUrl }
            : {}),
        translations: w.translations.map(serializeTranslation),
        examples: w.examples.map(serializeExample),
    };
}
function serializeTranslation(t) {
    return {
        id: t.id,
        word_id: t.wordId,
        language: t.language,
        text: t.text,
        transcription: t.transcription,
        description: t.description,
        ...(t.audioUrl != null && t.audioUrl !== ''
            ? { audio_url: t.audioUrl }
            : {}),
    };
}
function serializeExample(e) {
    return {
        id: e.id,
        word_id: e.wordId,
        text: e.text,
    };
}
//# sourceMappingURL=word-serializer.js.map