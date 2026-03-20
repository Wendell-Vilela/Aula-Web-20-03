// Função que encontra o maior valor de um vetor e sua posição
function MaiorValor(vetor) {

  // Verifica se o vetor está vazio
  // Se estiver, retorna valor nulo e posição inválida (-1)
  if (vetor.length === 0) return { maior: null, posicao: -1 };

  // Inicializa o maior valor com o primeiro elemento do vetor
  let valormaior = vetor[0]; 
  
  // Inicializa a posição com índice 0
  let posicao = 0;

  // Percorre o vetor a partir do segundo elemento (índice 1)
  for (let i = 1; i < vetor.length; i++) {

    // Se encontrar um valor maior que o atual
    if (vetor[i] > valormaior) {

      // Atualiza o maior valor
      valormaior = vetor[i];

      // Atualiza a posição do maior valor
      posicao = i; 
    }
  }
  
  // Retorna um objeto com o maior valor encontrado e sua posição
  return { valormaior, posicao };
}

// Vetor de exemplo
const meuVetor = [1, 2, 8, 4, 6];

// Chama a função e armazena o resultado
const resultado = MaiorValor(meuVetor);

// Exibe o maior valor no console
console.log("Maior valor:", resultado.valormaior);

// Exibe a posição do maior valor no console
console.log("Posição:", resultado.posicao);
