
// Exercício 1
function ex1() {
  let nome = prompt("Qual seu nome?")
  document.getElementById("saida1").innerText = `Olá, ${nome}, ! Estou fazendo a prova parcial.`
}
// Exercício parcial 1
function ex2() {
  let nome = prompt("Qual o seu nome?")
  let idade = prompt("Qual a sua idade?")
  let cidade = prompt("Qual a sua cidade?")

  document.getElementById("saida2").innerText = `Meu nome é ${nome}, tenho ${idade} anos e moro em ${cidade}.`;
}

// Exercício 3
function ex3() {
  let n1 = prompt("Digite um numero")
  let n2 = prompt("Digite outro numero")
  let saida = `Soma: ${n1 + n2}\nSubtração: ${n1 - n2}\nMultiplicação: ${n1 * n2}\nDivisão: ${(n1 / n2).toFixed(2)}`;
  document.getElementById("saida3").innerText = saida;
}

// Exercício 4
function ex4() {
  let idade = prompt("Digite sua idade")
  let msg = idade >= 18 ? "Você é maior de idade." : "Você é menor de idade.";
  document.getElementById("saida4").innerText = msg;
}

// Exercício 5
function ex5() {
  let texto = "";
  for (let i = 1; i <= 10; i++) texto += i + " ";
  document.getElementById("saida5").innerText = texto;
}

// Exercício 6
function ex6() {
  let n = Number(document.getElementById("numero").value);
  document.getElementById("saida6").innerText = (n % 2 === 0) ? "O número é par." : "O número é ímpar.";
}

// Exercício 7
function ex7() {
  let num = Number(document.getElementById("tabuada").value);
  let result = "";
  for (let i = 1; i <= 10; i++) result += `${num} x ${i} = ${num * i}\n`;
  document.getElementById("saida7").innerText = result;
}

// Exercício 8
function ex8() {
  let nome = document.getElementById("nome").value;
  document.getElementById("saida8").innerText = `Olá, ${nome}! Seja bem-vindo ao JavaScript!`;
}

// Exercício 9
function ex9() {
  let a = Number(document.getElementById("maior1").value);
  let b = Number(document.getElementById("maior2").value);
  let msg = a > b ? `O maior número é ${a}` : (b > a ? `O maior número é ${b}` : "Os números são iguais.");
  document.getElementById("saida9").innerText = msg;
}

// Exercício 10
function ex10() {
  let frutas = ["Desenvolvedor", "Gerente", "Analista"];
  document.getElementById("saida10").innerText = frutas.join("\n");
}

