const lista = document.getElementById('cadastrarDados');
const form = document.getElementById('formCadastro');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');

const url = "https://crudcrud.com/api/4ba5d4c617804110a4174656d46ca196/dadoscliente";

// LISTAR DADOS
fetch(url)
  .then(resposta => resposta.json())
  .then(dados => {
    dados.forEach(dado => {
      criarItem(dado);
    });
  });

// CRIAR ITEM NA LISTA
function criarItem(dado) {
  const item = document.createElement('li');
  item.innerHTML = `
    ${dado.nome} - ${dado.email}
    <button onclick="deletar('${dado._id}')">X</button>
  `;
  lista.appendChild(item);
}

// CADASTRAR
form.addEventListener('submit', e => {
  e.preventDefault();

  const novoDado = {
    nome: nomeInput.value,
    email: emailInput.value
  };

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(novoDado)
  })
  .then(() => location.reload());
});

// DELETAR
function deletar(id) {
  fetch(`${url}/${id}`, { method: "DELETE" })
    .then(() => location.reload());
}
