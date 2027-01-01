# Viral Reel Studio: make YouTube Shorts and Reels with code

Viral Reel Studio builds vertical 1080x1920 story videos from code. Remotion and three.js draw the characters and sets, Edge TTS or ElevenLabs reads the script, Whisper times the captions to each word, and FFmpeg handles cuts and mixing.

It runs the [Doodle Story Tales](https://www.youtube.com/@DoodleStoryTalesOfficial) channel.

> **Channel rules for @DoodleStoryTalesOfficial** live in the sibling project `../claude-shorts-animation-refined/claude-animated-shorts-main/`. Read `GROWTH-RULES.md` first (it wins on topic, hook, ending, packaging and publishing). Start each story from `MASTER-PROMPT.md`, fill `CRAFT-CARD.md` in every script, and check `VISUAL-TOOLKITS.md` before using `lemo-opuscar`, `pixelfx` or `video-shotcraft`.

## What do I need to run it?

- macOS with FFmpeg from Homebrew (`/opt/homebrew/bin/ffmpeg`)
- Node.js
- Python 3.12

```bash
npm install
```

```bash
npm install --prefix kahani-stories
```

```bash
python3.12 -m venv .venv
```

```bash
./.venv/bin/pip install edge-tts openai-whisper requests -r kahani-stories/requirements.txt
```

For ElevenLabs voices, copy `.env.example` to `.env` and add your API key. Edge TTS needs no key.

Audio, video, most story photos and your own footage are not in git. Add your voice-overs, music and sound effects to `kahani-stories/voice/`, `music/` and `sfx/`, and your pictures to `kahani-stories/public/`.

## How do I make an animated story video?

Stories live in [`kahani-stories/`](kahani-stories/). The full rules are in [`kahani-stories/CLAUDE.md`](kahani-stories/CLAUDE.md).

1. Copy `stories/_template` and write `script.md`.
2. Record the voice-over.
3. Create word timings for the captions.
4. Build the scenes and register them in `stories/registry.tsx`.
5. Review still frames, then render.

Run these from `kahani-stories/`:

```bash
npm run voice -- --voice en-male --text "Your script" -o voice/my-story.mp3
```

```bash
npm run timings -- voice/my-story.mp3 --language en
```

```bash
npm run storyboard -- <CompositionId> 0 60 150
```

```bash
npm run render -- <CompositionId> out/my-story.mp4
```

`npm run studio` opens a live preview and `npm run typecheck` checks the code.

## How do I edit footage I recorded myself?

Run these from the repository root.

Trim a clip:

```bash
npm run cut -- --input "Raw footage/clip.mp4" --start 00:00:03 --duration 10 --output export/trimmed.mp4
```

Turn a wide video into a vertical one:

```bash
npm run format-reel -- --input export/trimmed.mp4 --output export/vertical.mp4
```

Make subtitles from speech:

```bash
npm run subtitles -- --input audio/voice.mp3 --output-dir subtitles
```

Put video, voice, subtitles and music together:

```bash
npm run compose -- --video export/vertical.mp4 --audio audio/voice.mp3 --subtitles subtitles/voice.srt --bgm audio/music.mp3 --output export/final.mp4
```

## Which voices can I use?

```bash
npm run voice -- --list-voices
```

`hi-male`, `hi-female`, `en-male` and `en-female` are short names for Edge TTS voices. Add `--engine elevenlabs --voice adam` to use ElevenLabs.

## What is in each folder?

| Path | What it holds |
| --- | --- |
| `kahani-stories/` | Remotion project: characters, sets, captions and one folder per story |
| `scripts/` | Voice-over, subtitle and FFmpeg tools |
| `export/<Name>/` | Title, description, tags and subtitles for each video |
| `brand/` | Channel logo |
| `Raw footage/`, `References/`, `style reference/` | Your private material, kept out of git |
| `.claude/skills/3d-character-short/` | Agent skill for 3D character Shorts |

## Style and publishing guides

- [Editing, captions and pacing](REEL_STYLE_GUIDE.md)
- [Measured style profile](STYLE_PROFILE.md)
- [Thumbnails](THUMBNAIL_STYLE_GUIDE.md)
- [When to post Shorts and Reels, in IST and worldwide](POSTING_TIMING_GUIDE.md)
- [What has been published](SERIES_POSTING_RECORD.md)
