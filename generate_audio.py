import asyncio
import edge_tts
import os

affirmations = [
"Giving birth is the most wonderful and empowering experience.",
"Giving birth is powerful but so am I.",
"My body knows how to grow.",
"All the strength I need is in me.",
"I love and respect my pregnant body.",
"My surges can't be stronger than me because they are me.",
"I trust in the instinctive nature of birth.",
"My job is simply to relax and allow my body to birth my baby.",
"Baby will be born gently, calmly and safely.",
"I am a strong and capable woman.",
"My baby will come when my baby is ready.",
"I listen to my body and do what it needs me to do.",
"I feel calm, relaxed and at ease.",
"I look forward to holding my baby in my arms.",
"Paul is by my side and on my side.",
"The birth of my baby will be beautiful.",
"I inhale peace and exhale tension.",
"My baby knows when and how to be born.",
"Relaxing my mind relaxes my muscles.",
"I welcome my baby with love and confidence.",
"Every surge brings me closer to meeting my baby.",
"I make decisions that feel right for me and my baby.",
"Where my mind leads, my baby follows.",
"Birth is a safe and wonderful experience.",
"My baby is the perfect size for my body.",
"My body is designed perfectly to birth my baby.",
"I will birth my baby comfortably, calmly, and confidently."
]

VOICE = "en-IE-EmilyNeural"

os.makedirs("audio", exist_ok=True)

async def generate():
    for i, text in enumerate(affirmations, start=1):
        filename = f"audio/affirmation_{i:02}.mp3"
        communicate = edge_tts.Communicate(text, VOICE, rate="-10%")
        await communicate.save(filename)
        print("Created:", filename)

asyncio.run(generate())