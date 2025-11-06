#!/usr/bin/env python3
"""
Generate placeholder icons for the WhatsApp View Once Saver extension.
Requires PIL/Pillow: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Error: Pillow is not installed.")
    print("Please install it with: pip install Pillow")
    exit(1)

def create_icon(size, filename):
    """Create a simple icon with gradient background and emoji-like symbol."""
    # Create image with gradient background
    img = Image.new('RGB', (size, size))
    draw = ImageDraw.Draw(img)
    
    # Draw gradient background (WhatsApp green colors)
    for y in range(size):
        # Gradient from #128C7E to #075E54
        r = int(0x12 + (0x07 - 0x12) * y / size)
        g = int(0x8C + (0x5E - 0x8C) * y / size)
        b = int(0x7E + (0x54 - 0x7E) * y / size)
        draw.rectangle([(0, y), (size, y+1)], fill=(r, g, b))
    
    # Draw a simple save icon (circle with down arrow)
    center = size // 2
    
    # Draw white circle
    circle_radius = int(size * 0.35)
    draw.ellipse(
        [center - circle_radius, center - circle_radius,
         center + circle_radius, center + circle_radius],
        fill='white',
        outline='white'
    )
    
    # Draw download arrow (simplified)
    arrow_width = int(size * 0.15)
    arrow_height = int(size * 0.25)
    
    # Arrow shaft
    draw.rectangle(
        [center - arrow_width//4, center - arrow_height//2,
         center + arrow_width//4, center + arrow_height//4],
        fill='#128C7E'
    )
    
    # Arrow head
    points = [
        (center - arrow_width//2, center),
        (center + arrow_width//2, center),
        (center, center + arrow_height//2)
    ]
    draw.polygon(points, fill='#128C7E')
    
    # Save the image
    img.save(filename, 'PNG')
    print(f"[OK] Created {filename} ({size}x{size})")

def main():
    """Generate all required icon sizes."""
    print("Generating icons for WhatsApp View Once Saver extension...\n")
    
    create_icon(16, 'icon16.png')
    create_icon(48, 'icon48.png')
    create_icon(128, 'icon128.png')
    
    print("\n[SUCCESS] All icons generated successfully!")
    print("You can now load the extension in Chrome.")

if __name__ == '__main__':
    main()
