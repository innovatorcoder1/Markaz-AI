from PIL import Image
from collections import Counter

def get_dominant_colors(image_path, num_colors=2):
    try:
        image = Image.open(image_path)
        if image.mode == 'RGBA':
            background = Image.new('RGBA', image.size, (255, 255, 255))
            alpha_composite = Image.alpha_composite(background, image)
            image = alpha_composite.convert('RGB')
        else:
            image = image.convert('RGB')
            
        image = image.resize((100, 100)) # Slightly larger for better accuracy
        pixels = list(image.getdata())
        
        # Filter out ONLY pure white (or very close)
        filtered_pixels = [p for p in pixels if not (p[0] > 250 and p[1] > 250 and p[2] > 250)]
        
        counts = Counter(filtered_pixels)
        dominant = counts.most_common(num_colors + 5) # Get a few to manually select if needed
        
        print("---COLORS---")
        for color, count in dominant:
            hex_color = '#{:02x}{:02x}{:02x}'.format(*color)
            print(f"{hex_color} ({count})")
        print("---END---")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    get_dominant_colors("src/assets/arte analytics logo.png", num_colors=5)
