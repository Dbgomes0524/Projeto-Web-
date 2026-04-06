    const formulario = document.getElementById("formulario");
    const lista = document.getElementById("lista");

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const cpf = document.getElementById("cpf").value;
        const email = document.getElementById("email").value;
        const telefone = document.getElementById("telefone").value;

        const listar = document.createElement("ul");
        listar.innerHTML = 
        `Nome: ${nome} <br> 
         CPF: ${cpf} <br> 
         Email: ${email} <br> 
         Telefone: ${telefone} <hr>`;

        lista.appendChild(listar);
    });
