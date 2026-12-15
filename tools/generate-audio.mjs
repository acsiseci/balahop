// Tüm cümleleri ElevenLabs ile BİR KEZ mp3'e çevirir: audio/*.mp3 + audio/index.json
// Kullanım: ELEVENLABS_API_KEY=... [VOICE_ID=... VOICE_NAME=...] node tools/generate-audio.mjs
// Var olan dosyalar atlanır; yalnız yeni ya da değişen cümleler üretilir. Anahtar dosyaya yazılmaz.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import phrases, { stories } from './phrases.mjs';

const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) { console.error('ELEVENLABS_API_KEY tanımlı değil'); process.exit(1); }
const VOICE = { name: process.env.VOICE_NAME || 'Aylin', id: process.env.VOICE_ID || 'hlUWkpYImm6GeTddXpJF' };
const MODEL = 'eleven_multilingual_v2';
const SETTINGS = { stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true };
const dir = new URL('../audio/', import.meta.url);
mkdirSync(dir, { recursive: true });

const files = {};
let made = 0;
const jobs = [
  ...phrases.map(text => ({ text, voice: VOICE.id, settings: SETTINGS })),
  // masallar kendi sesiyle, canlı ve heyecanlı anlatımla
  ...stories.flatMap(s => s.texts.map(text => ({ text, voice: s.voice, settings: { stability: 0.3, similarity_boost: 0.8, style: 0.65, use_speaker_boost: true } }))),
];
for (const { text, voice, settings } of jobs) {
  const name = createHash('sha1').update(`${voice}|${MODEL}|${JSON.stringify(settings)}|${text}`).digest('hex').slice(0, 12) + '.mp3';
  files[text] = name;
  if (existsSync(new URL(name, dir))) continue;
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: MODEL, voice_settings: settings }),
  });
  if (!r.ok) { console.error(`HATA ${r.status}: ${text}\n${await r.text()}`); process.exit(1); }
  writeFileSync(new URL(name, dir), Buffer.from(await r.arrayBuffer()));
  made++; console.log('✓', text);
}
// kullanılmayan eski dosyaları sil
const keep = new Set(Object.values(files));
for (const f of readdirSync(dir)) if (f.endsWith('.mp3') && !keep.has(f)) unlinkSync(new URL(f, dir));
writeFileSync(new URL('index.json', dir), JSON.stringify({ voice: VOICE.name, model: MODEL, files }, null, 1) + '\n');
console.log(`${made} yeni ses üretildi, toplam ${keep.size}.`);
