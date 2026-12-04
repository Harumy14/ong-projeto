import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <header class="topo">
    <div class="marca">
      <span class="marca-icone">♡</span>
      <div>
        <h1>ConectaAção</h1>
        <p>Solidariedade que transforma</p>
      </div>
    </div>

    <nav>
      <a href="#inicio">Início</a>
      <a href="#doadores">Doadores</a>
      <a href="#doacoes">Doações</a>
    </nav>
  </header>

  <main class="conteudo" id="inicio">

    <section class="boas-vindas">
      <p class="subtitulo">ONG CONECTAAÇÃO</p>
      <h2>Gestão de doadores e doações</h2>
      <p>Organize os cadastros e acompanhe quem faz a diferença.</p>
    </section>

    <!-- CADASTRO DE DOADORES -->
    <section class="painel" id="doadores">
      <div class="painel-titulo">
        <div>
          <h2>Cadastro de doadores</h2>
          <p>Preencha os dados para registrar um novo doador.</p>
        </div>
      </div>

      <form id="form-doador">
        <input type="hidden" id="id-doador">

        <label for="nome">Nome completo</label>
        <input id="nome" type="text" maxlength="150"
          placeholder="Digite o nome" required>

        <label for="email">E-mail</label>
        <input id="email" type="email" maxlength="150"
          placeholder="exemplo@email.com">

        <label for="telefone">Telefone</label>
        <input id="telefone" type="tel" maxlength="20"
          placeholder="Digite o telefone">

        <div class="acoes">
          <button type="submit" id="btn-salvar">
            Cadastrar doador
          </button>
          <button type="button" id="btn-cancelar" hidden>
            Cancelar edição
          </button>
        </div>
      </form>

      <p id="mensagem" role="status"></p>
    </section>

    <!-- LISTAGEM DE DOADORES -->
    <section class="painel lista-painel">
      <div class="painel-titulo">
        <div>
          <h2>Doadores cadastrados</h2>
          <p>Lista de pessoas que contribuem com a ONG.</p>
        </div>
        <span id="total-doadores">0 doadores</span>
      </div>

      <div class="tabela-container">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody id="lista-doadores"></tbody>
        </table>
      </div>
    </section>

    <!-- CADASTRO DE DOAÇÕES -->
    <section class="painel" id="doacoes">
      <div class="painel-titulo">
        <div>
          <h2>Cadastro de doações</h2>
          <p>Registre uma doação e adicione um ou mais itens.</p>
        </div>
      </div>

      <form id="form-doacao">

        <label for="doador-doacao">Doador</label>
        <select id="doador-doacao" required>
          <option value="">Selecione um doador</option>
        </select>

        <label for="data-doacao">Data da doação</label>
        <input type="date" id="data-doacao" required>

        <label for="observacao-doacao">Observação</label>
        <textarea id="observacao-doacao" maxlength="255"
          placeholder="Observações sobre a doação"></textarea>

        <label for="status-doacao">Status</label>
        <select id="status-doacao" required>
          <option value="recebida">Recebida</option>
          <option value="em_analise">Em análise</option>
          <option value="entregue">Entregue</option>
          <option value="cancelada">Cancelada</option>
        </select>

        <h3>Itens da doação</h3>
        <p>Selecione os itens e informe as quantidades.</p>

        <div id="lista-itens-form"></div>

        <div class="acoes">
          <button type="button" id="btn-adicionar-item">
            + Adicionar item
          </button>

          <button type="submit" id="btn-salvar-doacao">
            Registrar doação
          </button>
        </div>
      </form>

      <p id="mensagem-doacao" role="status"></p>
    </section>

    <!-- LISTAGEM DE DOAÇÕES -->
    <section class="painel lista-painel">
      <div class="painel-titulo">
        <div>
          <h2>Doações cadastradas</h2>
          <p>Consulte as doações e os itens recebidos pela ONG.</p>
        </div>
        <span id="total-doacoes">0 doações</span>
      </div>

      <div class="tabela-container">
        <table>
          <thead>
            <tr>
              <th>Doador</th>
              <th>Data</th>
              <th>Itens</th>
              <th>Status</th>
              <th>Observação</th>
            </tr>
          </thead>
          <tbody id="lista-doacoes"></tbody>
        </table>
      </div>
    </section>

  </main>

  <footer>
    ONG ConectaAção — Solidariedade que transforma vidas.
  </footer>
`;

// ELEMENTOS DOS DOADORES
const form = document.querySelector("#form-doador");
const lista = document.querySelector("#lista-doadores");
const mensagem = document.querySelector("#mensagem");
const idCampo = document.querySelector("#id-doador");
const btnSalvar = document.querySelector("#btn-salvar");
const btnCancelar = document.querySelector("#btn-cancelar");

// ELEMENTOS DAS DOAÇÕES
const formDoacao = document.querySelector("#form-doacao");
const listaDoacoes = document.querySelector("#lista-doacoes");
const mensagemDoacao = document.querySelector("#mensagem-doacao");
const selectDoador = document.querySelector("#doador-doacao");
const listaItensForm = document.querySelector("#lista-itens-form");
const btnAdicionarItem = document.querySelector("#btn-adicionar-item");

let itensDisponiveis = [];

// MENSAGENS
function mostrarMensagem(texto, erro = false) {
  mensagem.textContent = texto;
  mensagem.className = erro ? "mensagem erro" : "mensagem sucesso";
}

function mostrarMensagemDoacao(texto, erro = false) {
  mensagemDoacao.textContent = texto;
  mensagemDoacao.className = erro
    ? "mensagem erro"
    : "mensagem sucesso";
}

// DATA ATUAL
function dataAtual() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

// CARREGAR DOADORES
async function carregarDoadores() {
  lista.replaceChildren();

  try {
    const resposta = await fetch("/api/doadores");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar os doadores.");
    }

    const doadores = await resposta.json();

    document.querySelector("#total-doadores").textContent =
      `${doadores.length} doador(es)`;

    selectDoador.replaceChildren();

    const opcaoInicial = document.createElement("option");
    opcaoInicial.value = "";
    opcaoInicial.textContent = "Selecione um doador";
    selectDoador.append(opcaoInicial);

    doadores.forEach((doador) => {
      const opcao = document.createElement("option");
      opcao.value = doador.id_doador;
      opcao.textContent = doador.nome;
      selectDoador.append(opcao);
    });

    if (doadores.length === 0) {
      const linha = document.createElement("tr");
      const celula = document.createElement("td");
      celula.colSpan = 4;
      celula.textContent = "Nenhum doador cadastrado.";
      linha.append(celula);
      lista.append(linha);
      return;
    }

    doadores.forEach((doador) => {
      const linha = document.createElement("tr");

      [
        doador.nome,
        doador.email || "Não informado",
        doador.telefone || "Não informado"
      ].forEach((valor) => {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.append(celula);
      });

      const acoes = document.createElement("td");

      const editar = document.createElement("button");
      editar.textContent = "Editar";
      editar.type = "button";
      editar.className = "btn-editar";
      editar.addEventListener("click", () => editarDoador(doador));

      const excluir = document.createElement("button");
      excluir.textContent = "Excluir";
      excluir.type = "button";
      excluir.className = "btn-excluir";
      excluir.addEventListener("click", () =>
        excluirDoador(doador.id_doador)
      );

      acoes.append(editar, excluir);
      linha.append(acoes);
      lista.append(linha);
    });

  } catch (erro) {
    mostrarMensagem(erro.message, true);
  }
}

// EDITAR DOADOR
function editarDoador(doador) {
  idCampo.value = doador.id_doador;
  document.querySelector("#nome").value = doador.nome;
  document.querySelector("#email").value = doador.email || "";
  document.querySelector("#telefone").value = doador.telefone || "";

  btnSalvar.textContent = "Salvar alterações";
  btnCancelar.hidden = false;

  form.scrollIntoView({ behavior: "smooth" });
}

// LIMPAR FORMULÁRIO DE DOADOR
function limparFormulario() {
  form.reset();
  idCampo.value = "";
  btnSalvar.textContent = "Cadastrar doador";
  btnCancelar.hidden = true;
}

btnCancelar.addEventListener("click", limparFormulario);

// SALVAR DOADOR
form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const id = idCampo.value;

  const dados = {
    nome: document.querySelector("#nome").value.trim(),
    email: document.querySelector("#email").value.trim(),
    telefone: document.querySelector("#telefone").value.trim()
  };

  try {
    const resposta = await fetch(
      id ? `/api/doadores/${id}` : "/api/doadores",
      {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      }
    );

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(resultado.erro || "Não foi possível salvar.");
    }

    mostrarMensagem(resultado.mensagem);
    limparFormulario();

    await carregarDoadores();

  } catch (erro) {
    mostrarMensagem(erro.message, true);
  }
});

// EXCLUIR DOADOR
async function excluirDoador(id) {
  if (!confirm("Deseja realmente excluir este doador?")) return;

  try {
    const resposta = await fetch(`/api/doadores/${id}`, {
      method: "DELETE"
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(resultado.erro || "Não foi possível excluir.");
    }

    mostrarMensagem(resultado.mensagem);
    await carregarDoadores();

  } catch (erro) {
    mostrarMensagem(erro.message, true);
  }
}

// CARREGAR CATÁLOGO DE ITENS
async function carregarCatalogo() {
  try {
    const resposta = await fetch("/api/itens");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar os itens.");
    }

    itensDisponiveis = await resposta.json();

  } catch (erro) {
    mostrarMensagemDoacao(erro.message, true);
  }
}

// ADICIONAR ITEM AO FORMULÁRIO
function adicionarLinhaItem() {
  const linha = document.createElement("div");
  linha.className = "linha-item";

  const select = document.createElement("select");
  select.className = "select-item";
  select.required = true;

  const opcaoInicial = document.createElement("option");
  opcaoInicial.value = "";
  opcaoInicial.textContent = "Selecione um item";
  select.append(opcaoInicial);

  itensDisponiveis.forEach((item) => {
    const opcao = document.createElement("option");
    opcao.value = item.id_item;
    opcao.textContent =
      `${item.nome} — ${item.categoria} (${item.unidade_medida})`;
    select.append(opcao);
  });

  const quantidade = document.createElement("input");
  quantidade.type = "number";
  quantidade.className = "quantidade-item";
  quantidade.min = "1";
  quantidade.step = "1";
  quantidade.value = "1";
  quantidade.required = true;
  quantidade.setAttribute("aria-label", "Quantidade do item");

  const remover = document.createElement("button");
  remover.type = "button";
  remover.textContent = "Remover";
  remover.className = "btn-excluir";

  remover.addEventListener("click", () => {
    linha.remove();
  });

  linha.append(select, quantidade, remover);
  listaItensForm.append(linha);
}

btnAdicionarItem.addEventListener("click", adicionarLinhaItem);

// CADASTRAR DOAÇÃO
formDoacao.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const linhas = listaItensForm.querySelectorAll(".linha-item");

  const itens = Array.from(linhas).map((linha) => ({
    id_item: Number(linha.querySelector(".select-item").value),
    quantidade: Number(linha.querySelector(".quantidade-item").value),
    valor_unitario: null
  }));

  if (
    itens.length === 0 ||
    itens.some((item) =>
      !item.id_item ||
      !Number.isInteger(item.quantidade) ||
      item.quantidade <= 0
    )
  ) {
    mostrarMensagemDoacao(
      "Selecione os itens e informe quantidades válidas.",
      true
    );
    return;
  }

  const dados = {
    id_doador: Number(selectDoador.value),
    data_doacao: document.querySelector("#data-doacao").value,
    observacao: document.querySelector("#observacao-doacao").value.trim(),
    status: document.querySelector("#status-doacao").value,
    itens
  };

  try {
    const resposta = await fetch("/api/doacoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      throw new Error(
        resultado.erro || "Não foi possível registrar a doação."
      );
    }

    mostrarMensagemDoacao(resultado.mensagem);

    formDoacao.reset();
    document.querySelector("#data-doacao").value = dataAtual();
    listaItensForm.replaceChildren();
    adicionarLinhaItem();

    await carregarDoacoes();

  } catch (erro) {
    mostrarMensagemDoacao(erro.message, true);
  }
});

// CARREGAR DOAÇÕES
async function carregarDoacoes() {
  listaDoacoes.replaceChildren();

  try {
    const resposta = await fetch("/api/doacoes");

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar as doações.");
    }

    const doacoes = await resposta.json();

    document.querySelector("#total-doacoes").textContent =
      `${doacoes.length} doação(ões)`;

    if (doacoes.length === 0) {
      const linha = document.createElement("tr");
      const celula = document.createElement("td");
      celula.colSpan = 5;
      celula.textContent = "Nenhuma doação cadastrada.";
      linha.append(celula);
      listaDoacoes.append(linha);
      return;
    }

    const nomesStatus = {
      recebida: "Recebida",
      em_analise: "Em análise",
      entregue: "Entregue",
      cancelada: "Cancelada"
    };

    doacoes.forEach((doacao) => {
      const linha = document.createElement("tr");

      const valores = [
        doacao.nome_doador,
        doacao.data_doacao
          ? String(doacao.data_doacao)
              .slice(0, 10)
              .split("-")
              .reverse()
              .join("/")
          : "Não informada",
        (doacao.itens || []).map((item) =>
          `${item.nome_item} (${item.quantidade})`
        ).join(", ") || "Sem itens",
        nomesStatus[doacao.status] || doacao.status,
        doacao.observacao || "Sem observações"
      ];

      valores.forEach((valor) => {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.append(celula);
      });

      listaDoacoes.append(linha);
    });

  } catch (erro) {
    mostrarMensagemDoacao(erro.message, true);
  }
}

// INICIAR SISTEMA
async function iniciarSistema() {
  document.querySelector("#data-doacao").value = dataAtual();

  await Promise.all([
    carregarDoadores(),
    carregarCatalogo(),
    carregarDoacoes()
  ]);

  adicionarLinhaItem();
}

iniciarSistema();