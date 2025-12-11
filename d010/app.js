let txt = document.getElementById('text')
let txt2 = document.getElementById('txt2')


function calcular(){
    let name = prompt('Digite o nome do funcionário?')
    let salario = Number.parseFloat(prompt(`Qual o salário de ${name}?`)) 
    let porcentagem = Number.parseFloat(prompt(`O Salário de ${name} vai ser reajustado em qual porcentagem`)) 
    let restoSalario = (salario * porcentagem) / 100;
    let novoSalario = restoSalario + salario;

    txt2.innerHTML = `${name} Recebeu um aumento salarial!<br>`
    txt.innerHTML += `O Salario atual era R$ ${salario}<br><br>`
    txt.innerHTML += `Com um aumento de ${porcentagem}, o salario atual vai aumentar R$ ${restoSalario}<br><br>`
    txt.innerHTML += `E a partir daí, ${name} vai passar a ganhar R$${novoSalario}<br>`

}

