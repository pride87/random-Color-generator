const containerE1 = document.querySelector(".container");

for (let index = 0; index < 30; index++) {
  const colorContainerE1 = document.createElement("div");
  colorContainerE1.classList.add("color-container");
  // color box
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  colorContainerE1.style.backgroundColor = randomColor;

  colorContainerE1.textContent = randomColor;
  colorContainerE1.style.color = "#fff";
  colorContainerE1.style.display = "flex";
  colorContainerE1.style.alignItems = "center";
  colorContainerE1.style.justifyContent = "center";
  colorContainerE1.style.width = "100px";
  colorContainerE1.style.height = "100px";
  colorContainerE1.style.margin = "5px";
  colorContainerE1.style.borderRadius = "8px";
  colorContainerE1.style.fontWeight = "bold";
  colorContainerE1.style.cursor = "pointer";
  containerE1.appendChild(colorContainerE1);
  colorContainerE1.addEventListener("click",()=>{
    navigator.clipboard.writeText(randomColor)
    alert(`${randomColor} copied to clipboard`)
  })
}
