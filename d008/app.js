let txt = document.getElementById("txt");
let txt2 = document.getElementById("txt2");

function desconto() {
  let produto = prompt("Qual o produto que você está comprando?");
  let valorProduto = prompt(`Qual o preço do ${produto}?`);
  let valorDesconto = valorProduto * 0.1;
  let valorReal = valorProduto - valorDesconto;

  txt.innerHTML = `Calculando o desconto de 10% para ${produto}`;
  txt2.innerHTML += `O preço original era R$ ${valorProduto}<br>`;
  txt2.innerHTML += `Você acaba de ganhar R$ ${valorDesconto} de desconto (-10%)<br>`;
  txt2.innerHTML += `No fim, você vai pagar R$ ${valorReal} no produto ${produto}<br>`;
}
