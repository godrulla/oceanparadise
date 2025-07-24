#!/bin/bash

# Video optimization script for Ocean Paradise website
# This script compresses the hero video for web use

cd "$(dirname "$0")/.."

echo "🎬 Starting video optimization..."

# Input and output paths
INPUT_VIDEO="public/hero.mp4"
OUTPUT_VIDEO="public/hero-optimized.mp4"
BACKUP_VIDEO="public/hero-original.mp4"

# Check if input video exists
if [ ! -f "$INPUT_VIDEO" ]; then
    echo "❌ Input video not found: $INPUT_VIDEO"
    exit 1
fi

# Get original video info
echo "📊 Original video info:"
ffprobe -v quiet -show_entries format=duration,size,format_name -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 "$INPUT_VIDEO"

# Create backup of original
echo "💾 Creating backup..."
cp "$INPUT_VIDEO" "$BACKUP_VIDEO"

# Optimize video for web
echo "🔧 Optimizing video..."
ffmpeg -i "$INPUT_VIDEO" \
    -c:v libx264 \
    -preset medium \
    -crf 28 \
    -c:a aac \
    -b:a 128k \
    -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
    -movflags +faststart \
    -pix_fmt yuv420p \
    -r 30 \
    -y "$OUTPUT_VIDEO"

# Check if optimization was successful
if [ $? -eq 0 ]; then
    echo "✅ Video optimization completed!"
    
    # Get optimized video info
    echo "📊 Optimized video info:"
    ffprobe -v quiet -show_entries format=duration,size,format_name -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 "$OUTPUT_VIDEO"
    
    # Replace original with optimized version
    mv "$OUTPUT_VIDEO" "$INPUT_VIDEO"
    
    echo "🎉 Hero video has been optimized for web use!"
    echo "📁 Original backup saved as: $BACKUP_VIDEO"
    
    # Show file size comparison
    ORIGINAL_SIZE=$(du -h "$BACKUP_VIDEO" | cut -f1)
    NEW_SIZE=$(du -h "$INPUT_VIDEO" | cut -f1)
    echo "📈 Size comparison: $ORIGINAL_SIZE → $NEW_SIZE"
    
else
    echo "❌ Video optimization failed!"
    exit 1
fi

echo "✨ Video optimization complete!"