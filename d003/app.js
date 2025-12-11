function verificar() {
  let numDigitado = Number(prompt("Digite um Número Inteiro ")); 
  let sucessor = numDigitado + 1;
  let antecessor = numDigitado - 1;

  alert(
    `O Numero digitado foi: ${numDigitado}\nO seu Antecessor é: ${antecessor}\nE o seu sucessor é: ${sucessor}`
  );
}
