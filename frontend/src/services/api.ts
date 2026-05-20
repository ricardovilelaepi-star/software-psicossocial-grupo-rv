const API_URL = 'http://localhost:3001';

export async function buscarEmpresas() {
  const resposta = await fetch(`${API_URL}/empresas`);
  return resposta.json();
}

export async function cadastrarEmpresa(data: {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  email: string;
  telefone: string;
  consultoriaId: string;
}) {
  const resposta = await fetch(`${API_URL}/empresas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  return resposta.json();
}

export async function buscarSetores() {
  const resposta = await fetch(`${API_URL}/setores`);
  return resposta.json();
}

export async function cadastrarSetor(data: {
  nome: string;
  descricao: string;
  empresaId: string;
}) {
  const resposta = await fetch(`${API_URL}/setores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  return resposta.json();
}

export async function buscarCampanhas() {
  const resposta = await fetch(`${API_URL}/campanhas`);
  return resposta.json();
}

export async function cadastrarCampanha(data: {
  titulo: string;
  descricao: string;
  status: 'RASCUNHO' | 'ATIVA' | 'PAUSADA' | 'ENCERRADA';
  empresaId: string;
}) {
  const resposta = await fetch(`${API_URL}/campanhas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  return resposta.json();
}

export async function buscarPerguntas() {
  const resposta = await fetch(`${API_URL}/perguntas`);
  return resposta.json();
}

export async function salvarResposta(data: {
  valor: number;
  perguntaId: string;
  campanhaId: string;
  setorId: string;
}) {
  const resposta = await fetch(`${API_URL}/respostas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  return resposta.json();
}

export async function buscarDashboard(campanhaId: string) {
  const resposta = await fetch(`${API_URL}/dashboard/resumo-campanha`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campanhaId })
  });

  return resposta.json();
}

export async function buscarMatriz(campanhaId: string) {
  const resposta = await fetch(`${API_URL}/matrix/gerar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campanhaId })
  });

  return resposta.json();
}