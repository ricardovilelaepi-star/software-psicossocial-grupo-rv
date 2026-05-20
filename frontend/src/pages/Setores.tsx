import { useEffect, useState } from 'react';
import {
  buscarEmpresas,
  buscarSetores,
  cadastrarSetor
} from '../services/api';

export function Setores() {
  const [setores, setSetores] = useState<any[]>([]);
  const [empresas, setEmpresas] = useState<any[]>([]);

  const [form, setForm] = useState({
    nome: '',
    descricao: '',
    empresaId: ''
  });

  async function carregarDados() {
    const dadosSetores = await buscarSetores();
    const dadosEmpresas = await buscarEmpresas();

    setSetores(dadosSetores.setores);
    setEmpresas(dadosEmpresas.empresas);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function salvarSetor(event: React.FormEvent) {
    event.preventDefault();

    await cadastrarSetor(form);

    setForm({
      nome: '',
      descricao: '',
      empresaId: ''
    });

    carregarDados();
  }

  return (
    <div>
      <h1 style={{ color: '#ffffff', fontSize: '38px' }}>
        Setores
      </h1>

      <p style={{ color: '#d1d5db', marginBottom: '30px' }}>
        Cadastre setores vinculados às empresas.
      </p>

      <form onSubmit={salvarSetor} style={{
        background: '#2f3b46',
        padding: '24px',
        borderRadius: '16px',
        marginBottom: '30px'
      }}>
        <input
          placeholder="Nome do setor"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="Descrição"
          value={form.descricao}
          onChange={(e) => setForm({ ...form, descricao: e.target.value })}
          style={inputStyle}
        />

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
          Cadastrar Setor
        </button>
      </form>

      <div style={{ display: 'grid', gap: '20px' }}>
        {setores.map((setor) => (
          <div key={setor.id} style={{
            background: '#2f3b46',
            borderRadius: '16px',
            padding: '22px',
            color: '#ffffff'
          }}>
            <h2>{setor.nome}</h2>
            <p><strong>Descrição:</strong> {setor.descricao || '-'}</p>
            <p><strong>Empresa:</strong> {setor.empresa?.razaoSocial || '-'}</p>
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