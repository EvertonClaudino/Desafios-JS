let txt = document.getElementById("txt");
let h2 = document.getElementById("h2");

function Verificar() {
  let precoAnterior = Number.parseFloat(
    prompt(`Qual o preço anterior do produto?`)
  );
  let precoAtual = Number.parseFloat(prompt(`Qual o preço atual do produto?`));
  let qtdSubida = precoAtual - precoAnterior;
  let pctPreco = (precoAnterior / precoAtual) * 100;

  
  if(precoAtual > precoAnterior){
       h2.innerHTML += `Analisando os valores informados<br>`;
      txt.innerHTML = `O produto custava R$ ${precoAnterior} e agora custa R$ ${precoAtual} <br>`;
      txt.innerHTML += `O Preço subiu R$ ${qtdSubida} em relação ao preço anterior <br>`;
      txt.innerHTML += `Uma variação de ${pctPreco} % pra cima <br> `;


  }else if(precoAtual < precoAnterior){
      h2.innerHTML += `Analisando os valores informados <br>`;
      txt.innerHTML = `O produto custava R$ ${precoAnterior} e agora custa R$ ${precoAtual}<br> `;
      txt.innerHTML += `O Preço caiu R$ ${qtdSubida} em relação ao preço anterior<br> `;
      txt.innerHTML += `Uma variação de ${pctPreco} % pra baixo<br> `;

  }
}