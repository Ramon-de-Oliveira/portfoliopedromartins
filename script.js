// Seleciona o botão
const botao = document.querySelector("#btn-descricao");

// Seleciona a descrição
const descricao = document.querySelector("#descricao-pedro");

// Cria a ação de clique
botao.addEventListener("click", function () {

    // Mostra ou esconde a descrição
    descricao.classList.toggle("visivel");

});
