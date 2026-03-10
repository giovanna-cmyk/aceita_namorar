const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

btnSim.addEventListener("click", aceitar);
btnNao.addEventListener("mouseover", desviar);
btnNao.addEventListener("click", desviar);

function aceitar() {
    alert("Você aceitou namorar comigo! :)");
    location.href = "https://youtu.be/LRHgFClcz1s"
}

function desviar() {
    btnNao.style.position = "absolute";
    btnNao.style.bottom = geraPosiçao (10, 90);
    btnNao.style.left = geraPosiao (10, 90);

    console.log("opa, desviei...");
}

function geraPosiçao(min, max) {
    return (Math,random() * (max - min) + min) + "%";
}