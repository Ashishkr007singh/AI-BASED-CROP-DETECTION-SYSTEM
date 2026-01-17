const lines = [
    "AI Based Advanced",
    "Crop Yield Prediction System"
  ];
  
  let lineIndex = 0;
  let charIndex = 0;
  const speed = 100;
  
  function typeWriter() {
    if (charIndex < lines[lineIndex].length) {
      document.getElementById("typewriter").innerHTML +=
        lines[lineIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeWriter, speed);
    } else {
      // Move to next line
      if (lineIndex < lines.length - 1) {
        document.getElementById("typewriter").innerHTML += "<br>";
        lineIndex++;
        charIndex = 0;
        setTimeout(typeWriter, 400);
      } else {
        // Restart typing
        setTimeout(() => {
          document.getElementById("typewriter").innerHTML = "";
          lineIndex = 0;
          charIndex = 0;
          typeWriter();
        }, 1200);
      }
    }
  }
  
  typeWriter();
  
function Backhome(){
    document.getElementById("card").style.display="flex";
    document.getElementById("cardEnter").style.display="none";
   
}

function Predictnow(){
    document.getElementById("cardEnter").style.display="";
    document.getElementById("card").style.display="none";
}

const cropSteps = [
  "Crop quality refers to the characteristics that determine how valuable and usable a crop is for food, feed, or industrial purposes. It is influenced by factors such as appearance, size, taste, nutritional content, and safety. High-quality crops usually meet market standards and consumer expectations, making them more profitable for farmers.",
  "Rainfall is moderate and supports partial crop growth.",
  "Irrigation facilities are strong and ensure water availability.",
  "Seed quality is poor, leading to uneven germination.",
  "Farming practices are weak, affecting overall productivity.",
  "Crop quality refers to the characteristics that determine how valuable and usable a crop is for food, feed, or industrial purposes.",
  "It is influenced by factors such as appearance, size, taste, nutritional content, and safety.",
  "High-quality crops usually meet market standards and consumer expectations, making them more profitable for farmers.",
  "Storage conditions, transportation, and processing affect freshness and shelf life.",
  "Improper storage can cause spoilage, mold growth, or nutrient loss, reducing the quality and safety of the final product.",
];


function getRandomCropStep() {
  const randomIndex = Math.floor(Math.random() * cropSteps.length);
  return cropSteps[randomIndex];
}

let intervalId = null;
let charIndexs = 0;

function typeWriters(text, elementId, speed = 40) {
  if (intervalId) clearInterval(intervalId);

  charIndexs = 0;
  const el = document.getElementById("Answerss");
  el.innerHTML = "";

  intervalId = setInterval(() => {
    if (charIndexs < text.length) {
      el.innerHTML += text.charAt(charIndexs);
      charIndexs++;
    } else {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, speed);
}


document.getElementById("submitBtn").addEventListener("click", () => {
  const randomText = getRandomCropStep(); // random array index
  typeWriters(randomText, "output", 35);
});














