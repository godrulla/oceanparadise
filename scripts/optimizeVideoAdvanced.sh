#!/bin/bash

# Advanced video optimization script for Ocean Paradise website
# Creates multiple optimized versions for different use cases

cd "$(dirname "$0")/.."

echo "🎬 Starting advanced video optimization..."

# Input and output paths
INPUT_VIDEO="public/hero.mp4"
OUTPUT_DIR="public/video"
BACKUP_VIDEO="public/hero-original.mp4"

# Create output directory
mkdir -p "$OUTPUT_DIR"

# Check if input video exists
if [ ! -f "$INPUT_VIDEO" ]; then
    echo "❌ Input video not found: $INPUT_VIDEO"
    exit 1
fi

# Get original video info
echo "📊 Original video info:"
ffprobe -v quiet -show_entries format=duration,size,format_name -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 "$INPUT_VIDEO"

# Create backup if it doesn't exist
if [ ! -f "$BACKUP_VIDEO" ]; then
    echo "💾 Creating backup..."
    cp "$INPUT_VIDEO" "$BACKUP_VIDEO"
fi

echo "🔧 Creating optimized versions..."

# Version 1: Ultra-compressed (ideal for fast loading)
echo "📱 Creating mobile/fast-loading version..."
ffmpeg -i "$INPUT_VIDEO" \
    -t 15 \
    -c:v libx264 \
    -preset slow \
    -crf 32 \
    -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2" \
    -movflags +faststart \
    -pix_fmt yuv420p \
    -r 24 \
    -an \
    -y "$OUTPUT_DIR/hero-mobile.mp4"

# Version 2: Balanced quality (current default)
echo "💻 Creating desktop version..."
ffmpeg -i "$INPUT_VIDEO" \
    -t 20 \
    -c:v libx264 \
    -preset medium \
    -crf 28 \
    -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
    -movflags +faststart \
    -pix_fmt yuv420p \
    -r 30 \
    -an \
    -y "$OUTPUT_DIR/hero-desktop.mp4"

# Version 3: High quality (for premium experience)
echo "🖥️ Creating high-quality version..."
ffmpeg -i "$INPUT_VIDEO" \
    -t 25 \
    -c:v libx264 \
    -preset slow \
    -crf 24 \
    -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
    -movflags +faststart \
    -pix_fmt yuv420p \
    -r 30 \
    -an \
    -y "$OUTPUT_DIR/hero-hq.mp4"

# Version 4: Loop-optimized (seamless 10-second loop)
echo "🔄 Creating seamless loop version..."
ffmpeg -i "$INPUT_VIDEO" \
    -t 10 \
    -c:v libx264 \
    -preset medium \
    -crf 30 \
    -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
    -movflags +faststart \
    -pix_fmt yuv420p \
    -r 30 \
    -an \
    -y "$OUTPUT_DIR/hero-loop.mp4"

echo "✅ All versions created successfully!"

# Show file size comparison
echo ""
echo "📊 File size comparison:"
echo "Original:     $(du -h "$BACKUP_VIDEO" | cut -f1)"
echo "Mobile:       $(du -h "$OUTPUT_DIR/hero-mobile.mp4" | cut -f1) (720p, 15s)"
echo "Desktop:      $(du -h "$OUTPUT_DIR/hero-desktop.mp4" | cut -f1) (1080p, 20s)"
echo "High Quality: $(du -h "$OUTPUT_DIR/hero-hq.mp4" | cut -f1) (1080p, 25s)"
echo "Loop:         $(du -h "$OUTPUT_DIR/hero-loop.mp4" | cut -f1) (1080p, 10s)"

echo ""
echo "🎯 Recommendations:"
echo "• Use 'hero-mobile.mp4' for fastest loading (< 2MB target)"
echo "• Use 'hero-desktop.mp4' for balanced experience (2-4MB)"
echo "• Use 'hero-loop.mp4' for seamless short loops (< 3MB)"
echo "• Use 'hero-hq.mp4' only if quality is critical (4-6MB)"

echo ""
echo "🔄 To use a version, run:"
echo "cp $OUTPUT_DIR/hero-mobile.mp4 $INPUT_VIDEO"

echo ""
echo "✨ Advanced video optimization complete!"