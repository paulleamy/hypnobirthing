const affirmations = [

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
"I feel calm relaxed and at ease.",
"I look forward to holding my baby in my arms.",
"Paul is by my side and on my side.",
"The birth of my baby will be beautiful.",
"I inhale peace and exhale tension.",
"My baby knows when and how to be born.",
"Relaxing my mind relaxes my muscles.",
"I welcome my baby with love and confidence.",
"Every surge brings me closer to meeting my baby.",
"I make decisions that feel right for me and my baby.",
"Where my mind leads my baby follows.",
"Birth is a safe and wonderful experience.",
"My baby is the perfect size for my body.",
"My body is designed perfectly to birth my baby.",
"I will birth my baby comfortably calmly and confidently."

]

function loadAffirmations(){

const grid=document.getElementById("affirmationGrid")

affirmations.forEach((text,index)=>{

const card=document.createElement("div")

card.className="affirmationCard"

card.innerText=text

card.onclick=()=>playAffirmation(index+1)

grid.appendChild(card)

})

}

function playAffirmation(num){

const audio=new Audio(`audio/affirmation_${String(num).padStart(2,"0")}.mp3`)

audio.play()

}

function nextMeditation(){

const files=[
"audio/affirmation_01.mp3",
"audio/affirmation_02.mp3",
"audio/affirmation_03.mp3",
"audio/affirmation_04.mp3",
"audio/affirmation_05.mp3",
"audio/affirmation_06.mp3",
"audio/affirmation_07.mp3",
"audio/affirmation_08.mp3",
"audio/affirmation_09.mp3",
"audio/affirmation_10.mp3",
"audio/affirmation_11.mp3",
"audio/affirmation_12.mp3",
"audio/affirmation_13.mp3",
"audio/affirmation_14.mp3",
"audio/affirmation_15.mp3",
"audio/affirmation_16.mp3",
"audio/affirmation_17.mp3",
"audio/affirmation_18.mp3",
"audio/affirmation_19.mp3",
"audio/affirmation_20.mp3",
"audio/affirmation_21.mp3",
"audio/affirmation_22.mp3",
"audio/affirmation_23.mp3",
"audio/affirmation_24.mp3",
"audio/affirmation_25.mp3",
"audio/affirmation_26.mp3",
"audio/affirmation_27.mp3"
]

let i=Math.floor(Math.random()*files.length)

document.getElementById("meditationAudio").src=files[i]

}

window.onload=loadAffirmations