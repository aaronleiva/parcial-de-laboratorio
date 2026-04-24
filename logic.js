const formulario = document.getElementById('formNotas');

const nota1 = document.getElementById('nota1');
const nota2 = document.getElementById('nota2');
const nota3 = document.getElementById('nota3');
const nota4 = document.getElementById('nota4');
const resultpromedio = document.getElementById('promedio');
const estatus = document.getElementById('status');

if (formulario){
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault(); 
    
    const valor1 = nota1.value.trim();
    const valor2 = nota2.value.trim();
    const valor3 = nota3.value.trim();
    const valor4 = nota4.value.trim();

    
    if (valor1 === '' || valor2 === '' || valor3 === '' || valor4 === '') {
        alert('Por favor, rellena todos los campos');
        return;
    }


    const num1 = Number(valor1);
    const num2 = Number(valor2);
    const num3 = Number(valor3);
    const num4 = Number(valor4);

    
    if (isNaN(num1) || isNaN(num2) || isNaN(num3) || isNaN(num4)) {
        alert("Las notas deben ser números");
        return;
    }

    
    if (num1 < 0 || num1 > 100 || num2 < 0 || num2 > 100 || 
        num3 < 0 || num3 > 100 || num4 < 0 || num4 > 100) {
        alert("Las notas deben estar entre 0 y 100");
        return;
    }


    const promedio = (num1 + num2 + num3 + num4) / 4;
    const promedioTotal = Math.floor(promedio);

    
    let estado = '';
    if (promedioTotal >=90 && promedioTotal <=100) {
        estado = 'A';
    } else if (promedioTotal >= 70) {
        estado = 'B';
    } else if (promedioTotal >= 60) {
        estado = 'C';
    } else if (promedioTotal >= 50) {
        estado = 'D';
    } else {
        estado = 'E';
    }

    
    resultpromedio.textContent = 'El promedio es:' + promedioTotal;
    estatus.textContent = 'calificion ' + estado;
})};
