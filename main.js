const numero = document.getElementById("numero");

let valor = 0;

const contador = setInterval(() => {

    valor += 50;

    numero.textContent =
    valor.toLocaleString("pt-BR");

    if(valor >= 10000){
        clearInterval(contador);
    }

}, 15);