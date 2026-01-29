function calcularCursos() {
    const natureza = Number(document.getElementById("natureza").value);
    const humanas = Number(document.getElementById("humanas").value);
    const linguagens = Number(document.getElementById("linguagens").value);
    const matematica = Number(document.getElementById("matematica").value);
    const redacao = Number(document.getElementById("redacao").value);

    if (
        !natureza || !humanas || !linguagens || !matematica || !redacao
    ) {
        alert("Por favor, preencha todas as notas.");
        return;
    }

    const media =
        (natureza + humanas + linguagens + matematica + redacao) / 5;

    let cursos = "";

    if (media >= 750) {
        cursos = "Medicina, Direito, Engenharia";
    } else if (media >= 650) {
        cursos = "Enfermagem, Administração, Análise e Desenvolvimento de Sistemas";
    } else if (media >= 550) {
        cursos = "Pedagogia, Letras, História";
    } else {
        cursos = "Infelizmente sua média não alcança a nota de corte dos cursos.";
    }

    alert(
        `Sua média foi ${media.toFixed(2)}.\nCursos disponíveis:\n${cursos}`
    );
}