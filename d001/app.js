const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");


function verificar1(){
    alert(`Você clicou no Botão 1`)

}

function verificar2(){
    alert(`Você clicou no Botão 2`)

}

function verificar3(){
    alert(`Você clicou no Botão 3`)
}

btn1.addEventListener("click,", verificar1)
btn2.addEventListener("click,", verificar2)
btn3.addEventListener("click,", verificar3)