function goTo(screenId){
    const screens = document.querySelectorAll('.screen');

    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    document.getElementById(screenId).classList.add('active');
}
function startSearch(){
    goTo('buscandoEntregador');

    setTimeout(() => {
        goTo('entregadorAceitou');
    }, 3000); // 3 segundos simulando busca
}