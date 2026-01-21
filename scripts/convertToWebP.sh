#!/bin/bash

# Convert priority JPG images to WebP format
# Quality setting: 85 (good balance between quality and file size)

cd "$(dirname "$0")/../public" || exit 1

echo "🖼️  Converting priority JPG images to WebP format..."
echo ""

IMAGES=(
  "hero-beach-view.jpg"
  "beachview.jpg"
  "internal-yard.jpg"
  "hero-aerial-view.jpg"
  "aerialview.jpg"
  "beavhclub.jpg"
  "building.jpg"
  "hero-ocean-view.jpg"
  "Beachfront.jpg"
  "hero-pool-view.jpg"
  "hero-penthouse-view.jpg"
  "longpoolview.jpg"
  "poolpentbeachview.jpg"
)

TOTAL_BEFORE=0
TOTAL_AFTER=0
CONVERTED=0

for img in "${IMAGES[@]}"; do
  if [ -f "$img" ]; then
    # Get original size in bytes
    BEFORE=$(stat -f%z "$img" 2>/dev/null || stat -c%s "$img" 2>/dev/null)
    TOTAL_BEFORE=$((TOTAL_BEFORE + BEFORE))

    echo "Converting: $img"
    cwebp -q 85 "$img" -o "${img%.jpg}.webp" 2>/dev/null

    if [ -f "${img%.jpg}.webp" ]; then
      # Get new size in bytes
      AFTER=$(stat -f%z "${img%.jpg}.webp" 2>/dev/null || stat -c%s "${img%.jpg}.webp" 2>/dev/null)
      TOTAL_AFTER=$((TOTAL_AFTER + AFTER))

      # Calculate savings
      SAVED=$((BEFORE - AFTER))
      PERCENT=$((SAVED * 100 / BEFORE))

      echo "  ✅ Created: ${img%.jpg}.webp"
      echo "  📊 Size: $(numfmt --to=iec $BEFORE) → $(numfmt --to=iec $AFTER) (saved ${PERCENT}%)"
      echo ""

      CONVERTED=$((CONVERTED + 1))
    else
      echo "  ❌ Failed to convert $img"
      echo ""
    fi
  fi
done

if [ $CONVERTED -gt 0 ]; then
  TOTAL_SAVED=$((TOTAL_BEFORE - TOTAL_AFTER))
  TOTAL_PERCENT=$((TOTAL_SAVED * 100 / TOTAL_BEFORE))

  echo "🎉 Conversion complete!"
  echo "📈 Total: $(numfmt --to=iec $TOTAL_BEFORE) → $(numfmt --to=iec $TOTAL_AFTER)"
  echo "💾 Saved: $(numfmt --to=iec $TOTAL_SAVED) (${TOTAL_PERCENT}% reduction)"
  echo "📁 Converted $CONVERTED images"
else
  echo "⚠️  No images were converted"
fi
