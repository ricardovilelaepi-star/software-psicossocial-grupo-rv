import { useEffect, useState } from 'react';
import {
  buscarCampanhas,
  cadastrarCampanha,
  buscarEmpresas
} from '../services/api';

export function Campanhas() {
  const [campanhas, setCampanhas] = useState<any[]>([]);
  const [empresas, setEmpresas] = useState<any[]>([]);

  const [form, setForm] = useState({
    titulo: '',
    descricao: '',
    status: 'ATIVA' as 'RASCUNHO' | 'ATIVA' | 'PAUSADA' | 'ENCERRADA',
    empresaId: ''
  });

  async function carregarDados() {
    const dadosCampanhas = await buscarCampanhas();
    const dadosEmpresas = await buscarEmpresas();

    setCampanhas(dadosCampanhas.campanhas);
    setEmpresas(dadosEmpresas.empresas);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function salvarCampanha(event: React.FormEvent) {
    event.preventDefault();

    await cadastrarCampanha(form);

    setForm({
      titulo: '',
      descricao: '',
      status: 'ATIVA',
      empresaId: ''
    });

    carregarDados();
  }

  function gerarLinkResposta(campanha: any) {
    return `${window.location.origin}/responder?campanhaId=${campanha.id}&empresaId=${campanha.empresaId}`;
  }

  async function copiarLink(campanha: any) {
    const link = gerarLinkResposta(campanha);
    await navigator.clipboard.writeText(link);
    alert('Link do questionário copiado com sucesso!');
  }

  return (
    <div>
      <h1 style={{ color: '#ffffff', fontSize: '38px' }}>
        Campanhas
      </h1>

      <p style={{ color: '#d1d5db', marginBottom: '30px' }}>
        Crie campanhas psicossociais vinculadas às empresas.
      </p>

      <form onSubmit={salvarCampanha} style={{
        background: '#2f3b46',
        padding: '24px',
        borderRadius: '16px',
        marginBottom: '30px'
      }}>
        <input
          placeholder="Título da campanha"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="Descrição"
          value={form.descricao}
          onChange={(e) => setForm({ ...form, descricao: e.target.value })}
          style={inputStyle}
        />

        <select
          value={form.status}
          onChange={(e) => setForm({
            ...form,
            status: e.target.value as 'RASCUNHO' | 'ATIVA' | 'PAUSADA' | 'ENCERRADA'
          })}
          style={inputStyle}
        >
          <option value="RASCUNHO">Rascunho</option>
          <option value="ATIVA">Ativa</option>
          <option value="PAUSADA">Pausada</option>
          <option value="ENCERRADA">Encerrada</option>
        </select>

        <select
          value={form.empresaId}
          onChange={(e) => setForm({ ...form, empresaId: e.target.value })}
          style={inputStyle}
        >
          <option value="">Selecione a empresa</option>
          {empresas.map((empresa) => (
            <option key={empresa.id} value={empresa.id}>
              {empresa.razaoSocial}
            </option>
          ))}
        </select>

        <button type="submit" style={buttonStyle}>
          Criar Campanha
        </button>
      </form>

      <div style={{ display: 'grid', gap: '20px' }}>
        {campanhas.map((campanha) => (
          <div key={campanha.id} style={{
            background: '#2f3b46',
            borderRadius: '16px',
            padding: '22px',
            color: '#ffffff'
          }}>
            <h2>{campanha.titulo}</h2>
            <p><strong>Descrição:</strong> {campanha.descricao || '-'}</p>
            <p><strong>Status:</strong> {campanha.status}</p>
            <p><strong>Empresa:</strong> {campanha.empresa?.razaoSocial || '-'}</p>

            <div style={{
              marginTop: '16px',
              background: '#1b232b',
              padding: '12px',
              borderRadius: '10px',
              fontSize: '13px',
              wordBreak: 'break-all'
            }}>
              {gerarLinkResposta(campanha)}
            </div>

            <button
              onClick={() => copiarLink(campanha)}
              style={{
                ...buttonStyle,
                marginTop: '12px',
                background: '#38bdf8'
              }}
            >
              Copiar link do questionário
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  marginBottom: '12px',
  borderRadius: '10px',
  border: '1px solid #475569'
};

const buttonStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px',
  borderRadius: '10px',
  border: 'none',
  background: '#22c55e',
  color: '#111827',
  fontWeight: 'bold',
  cursor: 'pointer'
};