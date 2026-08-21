import os
filepath = r'C:\Users\mq202\PycharmProjects\AI Travel Companion Frontend\src\views\TripDetailView.jsx'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('const heroPhoto = getHeroPhoto(activeTrip.destination);', 'const heroPhoto = activeTrip?.cover_photo || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=85";')
# Fix the duplicate src={activeTrip?.cover_photo...} from the earlier regex
content = content.replace('src={activeTrip?.cover_photo || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=85"}', 'src={heroPhoto}')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("TripDetailView.jsx fixed")
