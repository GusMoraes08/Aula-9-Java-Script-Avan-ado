function primeiroEUltimo(...nomes) {
  const primeiroNome = nomes[0];
  const ultimoSobrenome = nomes[nomes.length - 1];

  console.log(`Primeiro nome: ${primeiroNome}`);
  console.log(`Último sobrenome: ${ultimoSobrenome}`);
}

primeiroEUltimo("Luiz", "Gustavo", "Mascarenhas");