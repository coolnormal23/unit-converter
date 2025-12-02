/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const lengthEl = document.getElementById("length-res")
const volumeEl = document.getElementById("volume-res")
const massEl = document.getElementById("mass-res")
const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")

lengthEl.style.margin = "0"
volumeEl.style.margin = "0"
massEl.style.margin = "0"

convertBtn.addEventListener("click",function(){
    console.log("get input")
    const val = inputEl.value
    if(val && val > 0){
        lengthEl.textContent = `${val} meters = ${(val*3.281).toFixed(3)} feet | ${val} feet = ${(val/3.281).toFixed(3)} meters`
        lengthEl.style.removeProperty("margin")
        volumeEl.textContent = `${val} liters = ${(val*0.264).toFixed(3)} gallons | ${val} gallons = ${(val/0.264).toFixed(3)} liters`
        volumeEl.style.removeProperty("margin")
        massEl.textContent = `${val} kilos = ${(val*2.204).toFixed(3)} pounds | ${val} pounds = ${(val/2.204).toFixed(3)} kilos`
        massEl.style.removeProperty("margin")
    }
    console.log("rendering")
})