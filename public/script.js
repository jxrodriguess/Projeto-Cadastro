campoNome=document.getElementById("nome");
campoEmail=document.getElementById("email");
campoIdade=document.getElementById("idade");
botao=document.getElementById("botaoCadastro");
mensagem=document.getElementById("mensagem");

botao.addEventListener("click", function() {
    nome=campoNome.value.trim();
    email=campoEmail.value.trim();
    idade=campoIdade.value.trim();

    if (nome===""|| email==="" || idade==="") {
        alert("Preencha tudo")
        return;
    }
    novoUsuario= {
    nome: nome,
    email: email,
    idade: Number(idade)
    }

    fetch("/cadastrar", {
     method: "POST",
     headers: {"Content-Type": "application/json"},
     body: JSON.stringify(novoUsuario)
    })
.then(function(resposta) { return resposta.json();})
.then(function(dados) {
    mensagem.textContent='Usuário'+dados.nome+"cadastrado"
})
.catch(function(erro) {
    mensagem.textContent="Erro ao cadastrar"
    console.error(erro);
})

})