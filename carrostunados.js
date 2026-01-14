const carroAntigo = {
  marca: "Volkswagen",
  modelo: "Gol",
  ano: 2010,
  cor: "prata",
  motor: "1.0",
  reformado: false
};

const carroTunado = {
  ...carroAntigo,
  cor: "preto fosco",
  motor: "1.8 Turbo",
  ano: 2015,
  reformado: true
};

console.log("Carro antigo:", carroAntigo);
console.log("Carro tunado:", carroTunado);