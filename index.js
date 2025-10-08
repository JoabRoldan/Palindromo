const palabraInput = document.querySelector("#palabra");
const resultadoTexto = document.querySelector("#resultado");
const btnVerificar = document.querySelector("#btnVerificar");


const esPalindromo = palabra => {
  const limpia = palabra.toLowerCase().replace(/\s+/g, '');
  const invertida = limpia.split('').reverse().join('');
  return limpia === invertida;
};

// Función principal
const verificarPalindromo = () => {
  const palabra = palabraInput.value.trim();

  if (!palabra) {
    alert("Por favor, ingresa una palabra o frase.");
    resultadoTexto.textContent = "Debes escribir algo.";
    resultadoTexto.style.color = "orange";
    return;
  }
  const regexSoloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ\s]+$/;   // Validación: solo letras 


  if (!regexSoloLetras.test(palabra)) {
    alert("Solo se permiten letras y espacios (sin números, símbolos ni emojis).");
    resultadoTexto.textContent = "Entrada no válida. Solo se permiten letras.";
    resultadoTexto.style.color = "orange";
    return;
  }

  if (esPalindromo(palabra)) {
    alert(`:D "${palabra}" es un palíndromo.`);
    resultadoTexto.textContent = `"${palabra}" es un palíndromo.`;
    resultadoTexto.style.color = "lightgreen";
  } else {
    alert(`:( "${palabra}" no es un palíndromo.`);
    resultadoTexto.textContent = `"${palabra}" no es un palíndromo.`;
    resultadoTexto.style.color = "red";
  }
};

btnVerificar.addEventListener("click", verificarPalindromo);
