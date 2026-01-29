let valor = 0;

let cont = document.getElementById("cont");
let btnDec = document.getElementById("btnDec");
let btnReset = document.getElementById("btnReset");
let btnInc = document.getElementById("btnInc");

btnDec.onclick = function () {
    valor = valor - 1;
    cont.innerText = valor;
}

btnReset.onclick = function () {
    valor = 0;
    cont.innerText = valor;
}

btnInc.onclick = function () {
    valor = valor + 1;
    cont.innerText = valor;
}