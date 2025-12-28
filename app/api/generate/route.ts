import { NextRequest, NextResponse } from 'next/server';

interface Scene {
  sceneNumber: number;
  prompt: string;
}

export async function POST(request: NextRequest) {
  try {
    const { script, aspectRatio } = await request.json();

    if (!script || typeof script !== 'string') {
      return NextResponse.json(
        { error: 'Script is required' },
        { status: 400 }
      );
    }

    const scenes = generateVideoPrompts(script, aspectRatio || '9:16');

    return NextResponse.json({ scenes });
  } catch (error) {
    console.error('Error generating prompts:', error);
    return NextResponse.json(
      { error: 'Failed to generate prompts' },
      { status: 500 }
    );
  }
}

function generateVideoPrompts(script: string, aspectRatio: string): Scene[] {
  const sentences = script
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  const scenes: Scene[] = [];
  let sceneNumber = 1;

  for (let i = 0; i < sentences.length; i++) {
    const sentence = sentences[i];

    const prompt = createCinematicPrompt(sentence, sceneNumber, aspectRatio);

    scenes.push({
      sceneNumber: sceneNumber,
      prompt: prompt
    });

    sceneNumber++;
  }

  return scenes;
}

function createCinematicPrompt(sentence: string, sceneNumber: number, aspectRatio: string): string {
  const cameraMovements = [
    'slow cinematic pan',
    'smooth tracking shot',
    'gentle zoom in',
    'subtle dolly forward',
    'elegant crane shot',
    'steady handheld movement',
    'slow reveal',
    'dramatic push in',
    'graceful orbit around subject',
    'smooth glide'
  ];

  const lightingStyles = [
    'golden hour lighting',
    'dramatic cinematic lighting',
    'soft natural light',
    'moody atmospheric lighting',
    'warm sunset glow',
    'ethereal backlight',
    'cinematic rim lighting',
    'diffused morning light',
    'dramatic side lighting',
    'volumetric light rays'
  ];

  const atmospheres = [
    'cinematic and emotional',
    'dramatic and powerful',
    'serene and peaceful',
    'intense and gripping',
    'dreamy and ethereal',
    'raw and authentic',
    'mysterious and atmospheric',
    'uplifting and inspiring',
    'contemplative and intimate',
    'epic and grand'
  ];

  const cameraMovement = cameraMovements[sceneNumber % cameraMovements.length];
  const lighting = lightingStyles[sceneNumber % lightingStyles.length];
  const atmosphere = atmospheres[sceneNumber % atmospheres.length];

  const aspectRatioText = aspectRatio === '9:16' ? 'vertical 9:16 format' : 'cinematic 16:9 format';

  const subjects = extractSubjectsAndActions(sentence);

  const prompt = `${subjects}, ${cameraMovement}, ${lighting}, ${atmosphere}, highly detailed, realistic, cinematic color grading, film grain, professional cinematography, ${aspectRatioText}, 4K quality, YouTube-safe content`;

  return prompt;
}

function extractSubjectsAndActions(sentence: string): string {
  const cleaned = sentence
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .trim();

  if (cleaned.length < 20) {
    return `cinematic scene depicting: ${sentence}`;
  }

  const actionWords = ['walk', 'run', 'jump', 'fly', 'swim', 'dance', 'fight', 'talk', 'sing', 'cry', 'laugh', 'stand', 'sit', 'look', 'watch', 'move', 'turn'];
  const hasAction = actionWords.some(word => cleaned.includes(word));

  if (hasAction) {
    return `cinematic shot of ${sentence}`;
  } else {
    return `beautiful cinematic scene showing ${sentence}`;
  }
}
