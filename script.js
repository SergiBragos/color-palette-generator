const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function(e){
  //creem l'objecte copyBtn associat a la classe copy-btn
  const copyBtn = e.target.querySelector(".copy-btn");

  //cas si s'ha clicat a sobre del botó de copiar
  if(e.target.classList.contains("copy-btn")){
    const hexValue = e.target.previousElementSibling.textContent;
    navigator.clipboard.writeText(hexValue)
    .then(()=> showCopySuccess(e.target))
    .catch((err) => console.log(err))
  }
  //cas si s'ha clicat a sobre del color i no del botó de copiar (hauria de passar el mateix, però la propietat hexValue s'ha d'agafar de l'objecte fill)
  else if(e.target.classList.contains("color")){
    const hexValue = e.target.querySelector(".hex-value").textContent; //agafar propietat textContent de l'objecte .hex-value que està dins del contenidor de color!
    navigator.clipboard.writeText(hexValue)
    .then(()=> showCopySuccess(e.target.querySelector(".copy-btn")))
    .catch((err) => console.log(err))
  }
})

function showCopySuccess(copyBtn){
  copyBtn.classList.remove("far", "fa-copy");
  copyBtn.classList.add("fas", "fa-check");
  copyBtn.style.color = "#48bb78";
  setTimeout(() => {
    copyBtn.classList.remove("fas", "fa-check");
    copyBtn.classList.add("far", "fa-copy");
    copyBtn.style.color = "";
  }, 1500);
}

function generatePalette(){
  const colors = []
  for(let i = 0; i<5;i++){
    colors.push(generateRandomColor())
  }
  updatePaletteDisplay(colors)
}

function generateRandomColor(){
  const letters = "0123456789ABCDEF";
  let color = "#";
  for(let i=0; i<6;i++){
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color
}

function updatePaletteDisplay(colors){
  const colorBoxes = document.querySelectorAll(".color-box")
  colorBoxes.forEach((box,index) => {
    const color = colors[index];
    const colorDiv = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");
    colorDiv.style.backgroundColor = color;
    hexValue.textContent = color;
  })
}

//si entres a la pàgina o refresques també es genera una paleta nova! la funció està cridada aquí a baix sense cap condicional, per tant cada cop que entres s'executa
generatePalette()