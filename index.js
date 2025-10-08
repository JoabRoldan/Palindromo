
const palabraInput = document.querySelector("#palabra");
const resultadoTexto = document.querySelector("#resultado");
const btnVerificar = document.querySelector("#btnVerificar");

const esPalindromo = palabra => {
  const limpia = palabra.toLowerCase().replace(/\s+/g, '');
  const invertida = limpia.split('').reverse().join('');
  return limpia === invertida;
};

const verificarPalindromo = () => {
  const palabra = palabraInput.value.trim();
  
  if (!palabra) {
    alert("ingresa una palabra o frase.");
    resultadoTexto.textContent = "Debes escribir algo.";
    resultadoTexto.style.color = "orange";
    return;
  }

  if (esPalindromo(palabra)) {
    alert(`:D"${palabra}" es un palíndromo.`);
    resultadoTexto.textContent = `"${palabra}" es un palíndromo.`;
    resultadoTexto.style.color = "lightgreen";
  } else {
    alert(`:( "${palabra}" no es un palíndromo.`);
    resultadoTexto.textContent = ` "${palabra}" no es un palíndromo.`;
    resultadoTexto.style.color = "red";
  }
};

// Evento del botón
btnVerificar.addEventListener("click", verificarPalindromo);
