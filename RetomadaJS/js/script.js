function executarConversao() {
    let celsius = Number(document.getElementById("inputCelsius").value);
    let fahrenheit = (celsius * 9 / 5) + 32;
    alert("A temperatura em Fahrenheit é: " + fahrenheit);
}
