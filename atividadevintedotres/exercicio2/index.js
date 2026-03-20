function numerosPares(vetor) { 
    // 1. Verifica se o vetor está vazio
    if (vetor.length === 0) return { pares: null }; 
    
    // 2. Inicia o contador em 0
    let contador = 0; 
    
    // 3. Loop percorrendo o vetor
    for (let i = 0; i < vetor.length; i++) { 
        if (vetor[i] % 2 === 0) { 
            contador++; // Incremento direto
        } 
    } 
    
    // 4. Retorna o objeto com a chave correta
    return { contador }; 
} 

const meuVetor = [1, 2, 8, 4, 6]; 
const resultado = numerosPares(meuVetor); 
console.log("Quantidade de números pares são: ", resultado.contador);

