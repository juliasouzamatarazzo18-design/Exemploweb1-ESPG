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