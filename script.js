const passwordField = document.getElementById("password")
const generateBtn = document.getElementById("generate")
const copyBtn = document.getElementById("copy")
const toggleBtn = document.getElementById("toggle")

const lengthInput = document.getElementById("length")
const lettersCheck = document.getElementById("letters")
const numbersCheck = document.getElementById("numbers")
const symbolsCheck = document.getElementById("symbols")

const strengthBar = document.getElementById("strength-bar")
const strengthText = document.getElementById("strength-text")

const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
const numbers = "0123456789"
const symbols = "!@#$%&*?"

function generatePassword(){

let characters = ""

if(lettersCheck.checked) characters += letters
if(numbersCheck.checked) characters += numbers
if(symbolsCheck.checked) characters += symbols

if(characters === ""){
alert("Selecione pelo menos uma opção")
return
}

let password = ""

for(let i = 0; i < lengthInput.value; i++){

const randomIndex = Math.floor(Math.random() * characters.length)

password += characters[randomIndex]

}

typePassword(password)

function typePassword(password){

passwordField.value = ""

let index = 0

const typing = setInterval(()=>{

passwordField.value += password[index]

index++

if(index === password.length){
clearInterval(typing)
}

},30)

}

checkStrength(password)

animatePassword()

}

function checkStrength(password){

let strength = 0

if(password.length >= 8) strength++
if(/[A-Z]/.test(password)) strength++
if(/[0-9]/.test(password)) strength++
if(/[^A-Za-z0-9]/.test(password)) strength++

if(strength <= 1){
strengthBar.style.width = "33%"
strengthBar.style.background = "red"
strengthText.innerText = "Senha fraca"
}

else if(strength === 2 || strength === 3){
strengthBar.style.width = "66%"
strengthBar.style.background = "orange"
strengthText.innerText = "Senha média"
}

else{
strengthBar.style.width = "100%"
strengthBar.style.background = "green"
strengthText.innerText = "Senha forte"
}

}

function animatePassword(){

passwordField.style.transform = "scale(1.05)"

setTimeout(()=>{
passwordField.style.transform = "scale(1)"
},200)

}

generateBtn.addEventListener("click", generatePassword)

copyBtn.addEventListener("click", () => {

if(passwordField.value === ""){
alert("Gere uma senha primeiro!")
return
}

navigator.clipboard.writeText(passwordField.value)

copyBtn.innerText = "Copiado!"

setTimeout(()=>{
copyBtn.innerText = "Copiar"
},1500)

})

toggleBtn.addEventListener("click", () => {

if(passwordField.type === "password"){
passwordField.type = "text"
toggleBtn.innerText = "🙈"
}else{
passwordField.type = "password"
toggleBtn.innerText = "👁️"
}

})

document.querySelectorAll("input").forEach(input => {
input.addEventListener("change", generatePassword)
})

const themeToggle = document.getElementById("theme-toggle")

themeToggle.addEventListener("click", () => {

document.body.classList.toggle("dark")

if(document.body.classList.contains("dark")){
themeToggle.innerText = "☀️"
}else{
themeToggle.innerText = "🌙"
}

})