function verificar(){
    let produto = prompt('Que produto você está comprando?')
    let preço = Number(prompt(`Quanto custa o ${produto} que você está comprando?`)) 
    let pago = Number(prompt(`Qual foi o valor que você deu para pagar o ${produto}`)) 
    let troco =  pago - preço

    alert(`Você está comprando: ${produto}\nO Valor é: ${preço}\nVocê está pagando: ${pago}\nSeu troco é: ${troco}\nVolte Sempre!`)


}   