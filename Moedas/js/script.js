let valorReais = Number(prompt("Digite o valor em Reais (R$):"));
let cotacaoDolar = Number(prompt("Digite a cotação do Dólar:"));
let valorDolar = valorReais / cotacaoDolar;
alert("O valor em Dólares é: US$ " + valorDolar.toFixed(2));