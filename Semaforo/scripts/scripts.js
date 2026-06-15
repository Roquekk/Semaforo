const luzes = [
  document.getElementById("vermelho"),
  document.getElementById("amarelo"),
  document.getElementById("verde")
];

let index = 0;

function trocarLuz() {
  luzes.forEach(luz => luz.classList.remove("ativo"));

  luzes[index].classList.add("ativo");

  index = (index + 1) % luzes.length;
}

trocarLuz();

setInterval(trocarLuz, 3000);