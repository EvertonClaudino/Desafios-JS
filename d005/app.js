function verificar() {
  let distancia = Number.parseFloat(prompt(`Digite uma distancia em metros (m)`));
  let km = distancia * 1000;
  let hm = distancia * 100;
  let dam = distancia * 10;
  let dm = distancia / 10;
  let cm = distancia / 100;
  let mm = distancia / 1000;

  alert(
    `A Distancia digitada foi: ${distancia}\nEm KM é: ${km}/KM\nEm HM é: ${hm}/HM\nEm DAM é: ${dam}/DAM\nEm DM é:${dm}/DM\nEm CM é:${cm}/CM\nEm MM é: ${mm}/MM`
  );
}
