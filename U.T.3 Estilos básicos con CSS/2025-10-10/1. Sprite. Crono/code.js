let posicion = -810;
let posicion2 = -810;

const intervalo = setInterval(() => {
    const nDiv = document.getElementById('tDivCrono');
    posicion += 90;
    // Función para parar el intervalo
    if(posicion===0) 
        clearInterval(intervalo);

    nDiv.style.backgroundPositionX = posicion + 'px';


}, 100);

const intervalo2 = setInterval(() => {
    const nDiv2 = document.getElementById('tDivCrono2');
    posicion2 += 90;
    if(posicion2 === 0){
        posicion2 = -810;
    }
    if(posicion2 === 0)  
        clearInterval(intervalo2);
    nDiv2.style.backgroundPositionX = posicion2 + 'px';
}, 10);