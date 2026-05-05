//Crie um for que mostre a tabuada de um numero,
//Onde o usuario informe qual numero sera usado,
//o valor inicial e o valor final da tabuada

const readline = require('readline-sync')

const numero = readline.questionInt('Informe o numero para a tabuada: ')
const valorInicial = readline.questionInt('Informe o valor inicial da tabuada: ')
const valorFinal = readline.questionInt('Informe o valor final da tabuada: ')

for(let i = valorInicial; i <= valorFinal; i++){
    console.log(`${numero} x ${i} = ${numero * i}`)
}
