const usuarios = [
  {
    nome: "Carlos",
    idade: 28,
    email: "carlos@exemplo.com",
    cidade: "São Paulo",
    interesses: ["Música", "Tecnologia", "Fotografia"]
  },
  {
    nome: "Beatriz",
    idade: 22,
    email: "beatriz@exemplo.com",
    cidade: "Rio de Janeiro",
    interesses: ["Viagens", "Leitura", "Cinema"]
  }
];

// Desafio 1: Extrair e imprimir apenas o nome e a cidade do primeiro usuário
const { nome, cidade } = usuarios[0];
console.log(`Nome: ${nome}, Cidade: ${cidade}`);

// Desafio 2: Criar um novo array `usuariosDoNorte` com spread operator
const usuariosDoNorte = [
  ...usuarios,
  {
    nome: "Ana",
    idade: 25,
    email: "ana@exemplo.com",
    cidade: "Manaus",
    interesses: ["Natureza", "Artesanato"]
  }
];
console.log("Usuários do Norte:", usuariosDoNorte);

// Desafio 3: Novo objeto `beatrizAtualizada` com email alterado
const beatrizAtualizada = {
  ...usuarios[1],
  email: "bia.dev@exemplo.com"
};
console.log("Beatriz atualizada:", beatrizAtualizada);

// Desafio 4: Função que mostra interesses
function mostrarInteresses({ nome, interesses }) {
  console.log(`${nome} tem interesse em: ${interesses.join(", ")}.`);
}

// Teste
mostrarInteresses(usuarios[0]); 
mostrarInteresses(beatrizAtualizada); 
