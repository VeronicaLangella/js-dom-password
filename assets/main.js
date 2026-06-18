console.log("script caricato");

const firtsPassword = document.querySelector("#firstPassword");
const secondPassword = document.querySelector("#secondPassword");


function checkPassword() {
    if (firtsPassword.value === secondPassword.value) {
        console.log("Password corretta");
    } else {
        console.log("Errore");
    }
}

firtsPassword.addEventListener("input", checkPassword);
secondPassword.addEventListener("input", checkPassword)