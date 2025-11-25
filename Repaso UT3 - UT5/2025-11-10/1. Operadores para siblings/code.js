document.querySelector('button').addEventListener('click', _ => {
    // console.log(radios);
    
    const checkeados = document.querySelectorAll('[type="checkbox"]:checked');
    let continentesId = '';
    checkeados.forEach(checkeado => continentesId+= checkeado.value + ',');
    location = `continente.html?continente=${continentesId}`;
});
