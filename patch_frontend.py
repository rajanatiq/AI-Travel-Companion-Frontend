import os
import re

# Fix DashboardView.jsx
filepath = r'C:\Users\mq202\PycharmProjects\AI Travel Companion Frontend\src\views\DashboardView.jsx'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove DEST_PHOTOS block
content = re.sub(r'const DEST_PHOTOS = \{.*?\};\n', '', content, flags=re.DOTALL)
content = re.sub(r'function getDestPhoto\(dest\) \{.*?\n\}\n', '', content, flags=re.DOTALL)

# Replace getDestPhoto usage
content = content.replace('src={getDestPhoto(dest)}', 'src={trip.cover_photo || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"}')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)


# Fix TripDetailView.jsx
filepath_detail = r'C:\Users\mq202\PycharmProjects\AI Travel Companion Frontend\src\views\TripDetailView.jsx'
with open(filepath_detail, 'r', encoding='utf-8') as f:
    content_d = f.read()

# Remove DEST_PHOTOS block
content_d = re.sub(r'const DEST_PHOTOS = \{.*?\};\n', '', content_d, flags=re.DOTALL)
content_d = re.sub(r'function getHeroPhoto\(dest\) \{.*?\n\}\n', '', content_d, flags=re.DOTALL)

# Replace getHeroPhoto usage
content_d = content_d.replace('src={getHeroPhoto(activeTrip?.destination)}', 'src={activeTrip?.cover_photo || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=85"}')

with open(filepath_detail, 'w', encoding='utf-8') as f:
    f.write(content_d)

print("Patched frontend components!")
