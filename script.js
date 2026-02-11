// Obtener elementos
const inputNumero = document.getElementById("numero");
const btnCalcular = document.getElementById("calcularBtn");
const divResultado = document.getElementById("resultado");

// Función para calcular factorial
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

// Función para manejar clic del botón
btnCalcular.addEventListener("click", () => {
    const numero = parseInt(inputNumero.value);

    // Validación de número
    if (isNaN(numero) || numero < 0) {
        divResultado.innerHTML = "<span style='color:red'>Por favor ingresa un número válido (0 o mayor).</span>";
        return;
    }

    // Limitar números grandes
    if (numero > 170) {
        divResultado.innerHTML = "<span style='color:red'>Número demasiado grande (factorial muy grande).</span>";
        return;
    }

    const resultado = factorial(numero);
    divResultado.innerHTML = `El factorial de <strong>${numero}</strong> es <strong>${resultado}</strong>.`;
});
