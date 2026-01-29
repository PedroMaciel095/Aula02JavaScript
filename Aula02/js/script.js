// function verificar(){

//     const valor = document.getElementById('ternario').value;
//     (valor === "1") ? alert("o número digitado é 1") : alert ("numero igual a 2");
// }

//  function ternario2() {
//         var valor = document.getElementsById("ternario2").value;
//         if (valor == "1") {
//             alert("O valor digitado é 1");
//         } 
        
//         else{
         
//            alert("O valor digitado é 2");
//         }


//     }

function  pesquisar() {
    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if(nome === "digimon" || nome === "Digimon"){
        img.setAttribute('src' , 'img/digimon.png');
    }
    else if(nome === "dragon ball" || nome === "Dragon Ball" || nome === "Dragon ball"){
        img.setAttribute('src', 'img/dragonballgt.png');
    }


    else if(nome === "google" || nome === "Google"){
        window.location.href = "https://www.google.com";
    }


    else{
        img.setAttribute('src', 'img/duvida.png');
    }


}