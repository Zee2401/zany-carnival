# Build Assets Placeholder

This directory contains game assets:
- Images (splash screen, icons, etc.)
- Fonts (if using custom fonts)
- Audio files (placeholder for now)

To use actual assets:
1. Replace splash.png, adaptive-icon.png with your images
2. Add audio files in WAV or MP3 format
3. Update app.json paths if needed

## Asset Guidelines

### Image Sizes
- Splash: 1080 x 1920 px
- Icon: 1024 x 1024 px
- App Icon: 192 x 192 px

### File Formats
- Images: PNG preferred
- Audio: WAV, MP3, M4A
- Fonts: TTF, OTF

## Placeholder Note

This is a music-themed game. To fully utilize the audio system:
1. Add your game music files to assets/
2. Update useAudio.ts to load actual files
3. Reference them in RhythmChallengeCard component
