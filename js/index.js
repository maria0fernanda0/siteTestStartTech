function abrirModal(){

let modal = document.querySelector(".modal");
let janelaEscura = document.querySelector('.janelaEscura');

modal.computedStyleMap.visibility = "visible";
janelaEscura.style.visibility = "visible"

}

function fecharModal(){

    let fecharModal = document.querySelector('.modal');
    let fecharJanelaEscura = document.querySelector('.janelaEscura');

    fecharModal.style.visibility = '';
    fecharJanelaEscura.style.visibility = '';
    
}