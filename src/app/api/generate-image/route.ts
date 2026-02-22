import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { terrainData } = body;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY not configured. Add it to .env.local' },
        { status: 500 }
      );
    }

    const { avgElevation, biome, hasWater, hasRoads, hubCount } = terrainData;

    const biomeDescriptions: Record<string, string> = {
      deep_water: 'deep ocean area',
      shallow_water: 'shallow coastal waters',
      beach: 'sandy coastal beach area',
      grass: 'lush green grassland plains',
      forest: 'dense temperate forest',
      rock: 'rocky mountainous highlands',
      snow: 'snow-capped mountain peaks',
    };

    const biomeDesc = biomeDescriptions[biome] || 'mixed terrain';
    const waterDesc = hasWater ? 'with rivers and water bodies visible' : 'with no water nearby';
    const roadDesc = hasRoads ? 'with paved roads and infrastructure' : 'with no visible roads';
    const hubDesc = hubCount > 0 ? `with ${hubCount} urban settlement(s) visible` : 'in an undeveloped area';
    const elevationM = Math.round(avgElevation * 1000);

    const prompt = `Photorealistic aerial photograph of a ${biomeDesc} urban neighborhood at elevation ${elevationM}m above sea level, ${waterDesc}, ${roadDesc}, ${hubDesc}. Top-down satellite view perspective, high detail, 4K resolution, realistic lighting with soft shadows, city planning visualization style.`;

    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt,
        n: 1,
        size: '1024x1024',
        quality: 'standard',
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return NextResponse.json(
        { error: err.error?.message || 'OpenAI API error' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const imageUrl = data.data?.[0]?.url;

    if (!imageUrl) {
      return NextResponse.json({ error: 'No image returned' }, { status: 500 });
    }

    return NextResponse.json({ imageUrl });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
