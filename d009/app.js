let txt = document.getElementById('text')

function calcular(){
    let a = prompt('Digite o valor de A.')
let b = prompt('Digite o valor de B.')
let c = prompt('Digite o valor de C.')

let delta = (b * b) - (4 * a * c);

if (delta > 0) {
    let x1 = (-b + Math.sqrt(delta)) / (2*a);
    let x2 = (-b - Math.sqrt(delta)) / (2*a);
    txt.innerHTML += `A equação atual é ${a}x² + ${b}x + ${c} = 0<br>`
    txt.innerHTML += `O Cáuculo realizado será ∆ = ${b}² - 4 . ${a} . ${c}<br>`
    txt.innerHTML += `O valor calculado foi ∆ = ${x1} e ${x2}<br>`
    
}else{
    txt.innerHTML += `<br>O valor não existe raiz real`
}

}

