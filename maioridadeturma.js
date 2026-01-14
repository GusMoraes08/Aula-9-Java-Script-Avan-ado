const idades = [18, 21, 17, 25, 20];
function maiorIdade(...lista) {
  return Math.max(...lista);
}

console.log("Idades da turma:", idades);
console.log("Maior idade:", maiorIdade(...idades));