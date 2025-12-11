let txt = document.getElementById("text");
let txt2 = document.getElementById("txt2");

function Verificar() {
  let ano = Number.parseFloat(prompt(`Qual o ano que quer verificar?`));
  if (ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0 )) {
        txt.innerHTML += `<br>O Ano: ${ano} é Bissexto<br><br>`;

  } else {
        txt.innerHTML += `<br>O Ano: ${ano} não é bissexto`;

  }
}
