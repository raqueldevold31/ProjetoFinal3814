const API_URL = '/api/titulos';

const form = document.getElementById('form-titulo');
const tituloId = document.getElementById('titulo-id');
const nome = document.getElementById('nome');
const tipo = document.getElementById('tipo');
const genero = document.getElementById('genero');
const ano = document.getElementById('ano');
const nota = document.getElementById('nota');
const visto = document.getElementById('visto');
const listaTitulos = document.getElementById('lista-titulos');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('titulo-formulario');
const btnCancelar = document.getElementById('btn-cancelar');

const pesquisaNome = document.getElementById('pesquisa-nome');
const filtroTipo = document.getElementById('filtro-tipo');
const filtroGenero = document.getElementById('filtro-genero');
const filtroStatus = document.getElementById('filtro-status');

const totalTitulos = document.getElementById('total-titulos');
const totalVistos = document.getElementById('total-vistos');
const totalNaoVistos = document.getElementById('total-nao-vistos');
const mediaNotas = document.getElementById('media-notas');

let titulosGuardados = [];

function mostrarMensagem(texto, tipoMensagem) {
  mensagem.textContent = texto;
  mensagem.className = tipoMensagem === 'erro' ? 'erro-texto' : 'sucesso-texto';
}

function limparFormulario() {
  form.reset();
  tituloId.value = '';
  nota.value = 0;
  tituloFormulario.textContent = 'Adicionar título';
}

function atualizarResumo(titulos) {
  const vistos = titulos.filter((titulo) => titulo.visto).length;
  const naoVistos = titulos.length - vistos;
  const somaNotas = titulos.reduce((total, titulo) => total + Number(titulo.nota || 0), 0);
  const media = titulos.length ? somaNotas / titulos.length : 0;

  totalTitulos.textContent = titulos.length;
  totalVistos.textContent = vistos;
  totalNaoVistos.textContent = naoVistos;
  mediaNotas.textContent = media.toFixed(1);
}

function filtrarTitulos() {
  const texto = pesquisaNome.value.toLowerCase().trim();
  const tipoEscolhido = filtroTipo.value;
  const generoEscolhido = filtroGenero.value.toLowerCase().trim();
  const statusEscolhido = filtroStatus.value;

  const filtrados = titulosGuardados.filter((titulo) => {
    const combinaNome = titulo.nome.toLowerCase().includes(texto);
    const combinaTipo = !tipoEscolhido || titulo.tipo === tipoEscolhido;
    const combinaGenero = !generoEscolhido || titulo.genero.toLowerCase().includes(generoEscolhido);
    const combinaStatus =
      !statusEscolhido ||
      (statusEscolhido === 'visto' && titulo.visto) ||
      (statusEscolhido === 'nao-visto' && !titulo.visto);

    return combinaNome && combinaTipo && combinaGenero && combinaStatus;
  });

  mostrarTitulos(filtrados);
}

function mostrarTitulos(titulos) {
  listaTitulos.innerHTML = '';

  if (titulos.length === 0) {
    listaTitulos.innerHTML = '<p>Nenhum título encontrado.</p>';
    return;
  }

  titulos.forEach((titulo) => {
    const item = document.createElement('article');
    item.className = 'item';

    item.innerHTML = `
      <h3>${titulo.nome}</h3>
      <p><strong>Tipo:</strong> ${titulo.tipo}</p>
      <p><strong>Género:</strong> ${titulo.genero}</p>
      <p><strong>Ano:</strong> ${titulo.ano}</p>
      <p><strong>Nota:</strong> ${Number(titulo.nota).toFixed(1)}</p>
      <p class="${titulo.visto ? 'visto' : 'nao-visto'}">
        ${titulo.visto ? 'Visto' : 'Ainda não visto'}
      </p>
      <div class="acoes">
        <button class="sucesso" onclick="alterarVisto(${titulo.id})">Visto</button>
        <button onclick='editarTitulo(${JSON.stringify(titulo)})'>Editar</button>
        <button class="perigo" onclick="apagarTitulo(${titulo.id})">Apagar</button>
      </div>
    `;

    listaTitulos.appendChild(item);
  });
}

async function carregarTitulos() {
  try {
    const resposta = await fetch(API_URL);
    const titulos = await resposta.json();

    titulosGuardados = titulos;
    atualizarResumo(titulosGuardados);
    filtrarTitulos();
  } catch (erro) {
    mostrarMensagem('Erro ao carregar títulos.', 'erro');
  }
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const dados = {
    nome: nome.value,
    tipo: tipo.value,
    genero: genero.value,
    ano: Number(ano.value),
    nota: nota.value === '' ? 0 : Number(nota.value),
    visto: visto.checked
  };

  const id = tituloId.value;
  const metodo = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
      const erros = resultado.erros ? resultado.erros.join(' ') : resultado.erro;
      mostrarMensagem(erros || 'Erro ao guardar.', 'erro');
      return;
    }

    mostrarMensagem(id ? 'Título atualizado com sucesso.' : 'Título criado com sucesso.', 'sucesso');
    limparFormulario();
    carregarTitulos();
  } catch (erro) {
    mostrarMensagem('Erro de comunicação com a API.', 'erro');
  }
});

function editarTitulo(titulo) {
  tituloId.value = titulo.id;
  nome.value = titulo.nome;
  tipo.value = titulo.tipo;
  genero.value = titulo.genero;
  ano.value = titulo.ano;
  nota.value = titulo.nota;
  visto.checked = Boolean(titulo.visto);
  tituloFormulario.textContent = 'Editar título';
  document.getElementById('formulario').scrollIntoView({ behavior: 'smooth' });
}

async function alterarVisto(id) {
  try {
    const resposta = await fetch(`${API_URL}/${id}/visto`, { method: 'PATCH' });

    if (!resposta.ok) {
      mostrarMensagem('Erro ao alterar estado.', 'erro');
      return;
    }

    mostrarMensagem('Estado alterado com sucesso.', 'sucesso');
    carregarTitulos();
  } catch (erro) {
    mostrarMensagem('Erro de comunicação com a API.', 'erro');
  }
}

async function apagarTitulo(id) {
  const confirmar = confirm('Tem certeza que deseja apagar este título?');

  if (!confirmar) return;

  try {
    const resposta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

    if (!resposta.ok) {
      mostrarMensagem('Erro ao apagar título.', 'erro');
      return;
    }

    mostrarMensagem('Título apagado com sucesso.', 'sucesso');
    carregarTitulos();
  } catch (erro) {
    mostrarMensagem('Erro de comunicação com a API.', 'erro');
  }
}

btnCancelar.addEventListener('click', limparFormulario);
pesquisaNome.addEventListener('input', filtrarTitulos);
filtroTipo.addEventListener('change', filtrarTitulos);
filtroGenero.addEventListener('input', filtrarTitulos);
filtroStatus.addEventListener('change', filtrarTitulos);

carregarTitulos();
