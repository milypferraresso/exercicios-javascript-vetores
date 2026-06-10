let idades = Array(4);
let maiorIdade = 0;
let posicaoMaior = 0;

for (let i = 0; i < 4; i++) {
    idades[i] = parseInt(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    
    if (i === 0 || idades[i] > maiorIdade) {
        maiorIdade = idades[i];
        posicaoMaior = i;
    }
}

alert("Idades digitadas:", idades);
alert(`A maior idade digitada foi: ${maiorIdade}`);
alert(`A maior idade foi digitada na posição: ${posicaoMaior + 1} (Índice do vetor: ${posicaoMaior})`);