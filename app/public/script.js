const form = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");

function criarCelula(label, conteudo, classe) {
  const celula = document.createElement("td");
  celula.dataset.label = label;

  if (classe) {
    celula.className = classe;
  }

  if (conteudo instanceof HTMLElement) {
    celula.appendChild(conteudo);
  } else {
    celula.textContent = conteudo;
  }

  return celula;
}

function criarTextoDestaque(texto) {
  const destaque = document.createElement("strong");
  destaque.textContent = texto;
  return destaque;
}

function criarPill(texto, classe) {
  const pill = document.createElement("span");
  pill.className = classe;
  pill.textContent = texto;
  return pill;
}

async function carregarProdutos() {
  const resposta = await fetch("/api/produtos");
  const produtos = await resposta.json();

  listaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    const linhaVazia = document.createElement("tr");
    linhaVazia.className = "empty-row";

    const celula = document.createElement("td");
    celula.colSpan = 5;
    celula.textContent = "Nenhum produto cadastrado ainda.";

    linhaVazia.appendChild(celula);
    listaProdutos.appendChild(linhaVazia);
    return;
  }

  produtos.forEach((produto) => {
    const linha = document.createElement("tr");
    const estoqueBaixo = Number(produto.quantidade) <= 5;

    linha.appendChild(criarCelula("ID", criarPill(`#${produto.id}`, "id-pill")));
    linha.appendChild(criarCelula("Produto", criarTextoDestaque(produto.nome)));
    linha.appendChild(criarCelula("Descrição", produto.descricao || "-"));
    linha.appendChild(criarCelula("Preço", `R$ ${Number(produto.preco).toFixed(2)}`, "price"));
    linha.appendChild(
      criarCelula(
        "Estoque",
        criarPill(
          produto.quantidade,
          estoqueBaixo ? "stock-pill low" : "stock-pill"
        )
      )
    );

    listaProdutos.appendChild(linha);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const produto = {
    nome: document.getElementById("nome").value,
    descricao: document.getElementById("descricao").value,
    preco: Number(document.getElementById("preco").value),
    quantidade: Number(document.getElementById("quantidade").value)
  };

  await fetch("/api/produtos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(produto)
  });

  form.reset();
  carregarProdutos();
});

carregarProdutos();
