const color1 = document.getElementById("color2-1")
const color2 = document.getElementById("color2-2")
const color3 = document.getElementById("color2-3")
const color4 = document.getElementById("color2-4")
const color5 = document.getElementById("color2-5")
const hex1 = document.getElementById("hex-1")
const hex2 = document.getElementById("hex-2")
const hex3 = document.getElementById("hex-3")
const hex4 = document.getElementById("hex-4")
const hex5 = document.getElementById("hex-5")
const mainColor = document.getElementById("color1")
const coclorMode = document.getElementById("color-scheme")
const submitBtn = document.getElementById("submit-btn")

console.log(hex1.value)
function getColors() {
    fetch(`https://www.thecolorapi.com/scheme?hex=${mainColor.value.slice(1)}&mode=${coclorMode.value}&count=5`,{method:"GET",
    }).then(res => res.json())
    .then(data => {
        color1.style.backgroundColor = data.colors[0].hex.value
        color2.style.backgroundColor = data.colors[1].hex.value
        color3.style.backgroundColor = data.colors[2].hex.value
        color4.style.backgroundColor = data.colors[3].hex.value
        color5.style.backgroundColor = data.colors[4].hex.value
        hex1.innerText = data.colors[0].hex.value
        hex2.innerText = data.colors[1].hex.value
        hex3.innerText = data.colors[2].hex.value
        hex4.innerText = data.colors[3].hex.value
        hex5.innerText = data.colors[4].hex.value
        })
}
getColors()

submitBtn.addEventListener("click", (e)=>{
    e.preventDefault()
    getColors()
})


