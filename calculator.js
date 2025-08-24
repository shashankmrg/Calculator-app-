let numberBtns = document.querySelectorAll('.btn-num')
let calculate = document.getElementById('calculate')
let clear = document.getElementById('clear')
let display = document.getElementById('display')
let backOne = document.getElementById('backOne')

numberBtns.forEach((button)=>{
    button.addEventListener('click',()=>{
    display.value += button.innerText
})
})
backOne.addEventListener("click", ()=>{
    display.value = display.value.slice(0, -1)
})
clear.addEventListener('click', () => {
    display.value = ""
})
calculate.addEventListener('click', () => {
    try {
        display.value = eval(display.value)
    } catch (error) {
        display.value = "Error"
    }
})

