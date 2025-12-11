let dolar = prompt(`Antes de mais nada. Quanto está a cotação do dólar agora?`)
const result = document.getElementById('result')
function verificar(){
    let real = prompt(`Quantos R$ você tem na carteira?`)
    let converção =  real / dolar;

    result.innerHTML = (`Você consegue comprar: $${converção}`)


}
