//Declarações e variáveis
//var, let, const

var nome="Fiap";
console.log(nome);

var nome="Teste";
console.log(nome);

if(true){
    var apelido="Fiapinho";
    console.log(apelido);
}

const taxaJuros=0.05;
console.log(taxaJuros);
// taxaJuros=1.5;

var exemplo="ola-dev-var";
console.log(typeof exemplo);
let exemplo1="ola-dev-let";
console.log(exemplo1);
const exemplo2="ola-dev-const";
console.log(exemplo2);

let exemplo5={nome1:"teste"};
console.log(exemplo5);

let exemplo6=["Java", "C#", "PHP"];
console.log(exemplo6);


//Valor undefined
let exemplo7;
console.log(exemplo7)

// valor vazio
let exemplo8=null;
console.log(exemplo8);

//OPERADORES ARITMÉTICOS

const valor1=10;
const valor2=290;
console.log(valor1 + valor2);
console.log(valor1 - valor2);
console.log(valor1 * valor2);
console.log(valor1 / valor2);

//OPERADORES LÓGICOS
// = atribuição
// == comparação
// === valor e tipo(estritamente igual)
// && =E (todas condições tem que ser verdadeiras)
// || = OU (uma das condições tem que ser verdadeira)
console.log(valor1<valor2);
console.log(valor1 > valor2);
console.log(valor1 > 10 && valor2 > 10);
console.log(valor1 > 10 || valor2 > 10);
console.log(valor1 == valor2);
console.log(valor1 === valor2);


/************************************************ 
 * EXERCICIO1
*************************************************/

const p=20;
const v=10;

const precoFinal = p-v;
console.log("O preço final com desconto é",precoFinal)


/************************************************ 
 * EXERCICIO2
*************************************************/

let a=20;
let b=15;
let comparar=(a === 20 && b >= 10)
console.log("O resultado é: ", comparar);


/************************************************ 
 * EXERCICIO3
*************************************************/

const usuarioLogado=20;
const tempoToken=10;

const transacao=(usuarioLogado === 20 && tempoToken >= 10)
console.log("transação Autorizada", transacao)






