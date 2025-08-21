function marcarEtapa(checkbox){
    const item= checkbox.parentElement;
    if (checkbox.checked){
        item.classList.add ('etapa-concluida')
    }
    else{
        item.classList.remove('etapa-concluida')
    }
}

