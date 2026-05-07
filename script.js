const botao = document.getElementById("adicionar");
const input = document.getElementById("tarefa");
const lista = document.getElementById("lista");

botao.addEventListener("click",function(){

    const texto = input.value;

    if(texto ===""){
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${texto}
        <button class="remover">
            X
        </button>
     `;

    lista.appendChild(li);

    input.value = "";

    const remover = li.querySelector(".remover");

    remover.addEventListener("click", function(){
        li.remove();
    });

});
