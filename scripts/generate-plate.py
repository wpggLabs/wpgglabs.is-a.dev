#!/usr/bin/env python3
"""
Generate the city background plate.

The scene is a hybrid composition: this script produces the *stage* — an
original cinematic street — and the app perspective-maps live HTML project
content onto the blank billboard surfaces in it. Nothing readable is baked in,
so project copy stays real HTML: indexable, translatable, screen-reader
friendly, and updated from GitHub without regenerating anything.

Requires GEMINI_API_KEY. Output goes to public/city/environment/.

    python scripts/generate-plate.py --variant main
    python scripts/generate-plate.py --variant main --flash   # faster draft
"""

import argparse
import os
import sys
from pathlib import Path

try:
    from google import genai
    from google.genai import types
except ImportError:
    sys.exit("google-genai not installed. Run: pip install google-genai")

API_KEY = os.environ.get("GEMINI_API_KEY")
PRO = "gemini-3-pro-image-preview"
FLASH = "gemini-2.5-flash-image"

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "city" / "environment"

# The composition has to match src/config/city.ts: vanishing point at 50%/55%,
# buildings on both sides running to the top of frame, road in the lower half.
BASE = """
Cinematic photographic night scene, shot from street level standing in the
middle of a rain-soaked city intersection inspired by New York. Ultra
photorealistic, 35mm lens, shallow depth of field falling off toward the
distance, high dynamic range, deep black shadows with bright saturated
practical lights.

Composition: strict one-point perspective. The vanishing point sits at the
horizontal centre of the frame, slightly below the middle. Tall buildings fill
the entire left and right thirds of the frame from the very top edge down to
the pavement, converging toward that centre point. A wide wet asphalt road
occupies the lower half of the frame, narrowing as it recedes. A sliver of
night sky is visible only in the narrow wedge above the far end of the street.

Lighting: dense magenta, cyan, amber and warm white neon and LED light spilling
onto the buildings and pooling on the wet road as long vertical coloured
reflections. Volumetric fog and light haze between the buildings. Steam rising
from street grates. Light rain in the air catching the light.

Street detail: raised kerbs, wide sidewalks, crosswalk stripes, lamp posts,
traffic signals, fire hydrant, metal barriers, newspaper boxes, storefronts
with lit windows and awnings at ground level, fire escapes and air conditioning
units on the facades, water towers on the rooflines.

CRITICAL REQUIREMENT — blank sign faces: every billboard, marquee, LED panel
and large sign surface on both buildings must be BLANK — switched off, matte
dark grey or very dim neutral panels with visible frames, mounting brackets and
bulb borders, but NO text, NO letters, NO numbers, NO logos and NO artwork on
them. The frames and hardware should be clearly visible so they read as real
sign structures waiting to be lit. Smaller distant background signs may glow as
abstract colour with no legible text.

Absolutely no readable words anywhere in the image. No real company names, no
brand logos, no recognisable advertising, no traced real-world locations. No
people in the foreground close to camera. Original artwork.
"""

VARIANTS = {
    "main": BASE,
    "warmer": BASE + "\nGrade warmer: stronger amber and gold marquee light, deeper shadows.",
    "cooler": BASE + "\nGrade cooler: stronger cyan and blue, heavier fog, more rain.",
}


def generate(variant: str, use_pro: bool) -> Path:
    if not API_KEY:
        sys.exit("GEMINI_API_KEY is not set.")

    client = genai.Client(api_key=API_KEY)
    model = PRO if use_pro else FLASH
    prompt = VARIANTS[variant]

    print(f"Model: {model}")
    print(f"Variant: {variant}")

    config = types.GenerateContentConfig(
        response_modalities=["IMAGE"],
        image_config=types.ImageConfig(aspect_ratio="16:9"),
    )

    response = client.models.generate_content(model=model, contents=prompt, config=config)

    data = None
    for candidate in response.candidates or []:
        for part in candidate.content.parts or []:
            inline = getattr(part, "inline_data", None)
            if inline and inline.mime_type.startswith("image/"):
                data = inline.data
                break
        if data:
            break

    if not data:
        sys.exit("No image returned. Try again or use --flash.")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f"city-{variant}.png"
    path.write_bytes(data)
    print(f"Wrote {path} ({len(data) / 1024:.0f} KB)")
    return path


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate the city background plate")
    parser.add_argument("--variant", default="main", choices=list(VARIANTS))
    parser.add_argument("--flash", action="store_true", help="Use the faster draft model")
    args = parser.parse_args()
    generate(args.variant, use_pro=not args.flash)


if __name__ == "__main__":
    main()
