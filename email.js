const usuario = {
  nome: "Luiz",
  idade: 17
};

const usuarioComEmail = {
  ...usuario,
  email: "luiz@email.com"
};

console.log("Usuário:", usuario);
console.log("Usuário com email:", usuarioComEmail);