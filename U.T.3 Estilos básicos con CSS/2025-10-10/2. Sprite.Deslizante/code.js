let position = -810;

const intervalo = setInterval(() => {
    const nDiv = document.getElementById('eDivDesl');
    position += 4.5;
    nDiv.style.backgroundPositionX = position + 'px';
    const nPar = document.getElementById('eParText');
    if(position === 0){
        clearInterval(intervalo);
       nPar.textContent = 'ADELANTE';
    }
    // nDiv.style.transitionDuration = 1000 + 'ms';
}, 50);