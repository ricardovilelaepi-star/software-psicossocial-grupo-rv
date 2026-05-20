import { useEffect, useState } from 'react';
import { buscarEmpresas, cadastrarEmpresa } from '../services/api';

const CONSULTORIA_ID = 'ba3ac48a-8dab-4fc5-a966-1e8306420fc6';

export function Empresas() {
  const [empresas, setEmpresas] = useState<any[]>([]);
  const [form, setForm] = useState({
    razaoSocial: '',
    nomeFantasia: '',
    cnpj: '',
    email: '',
    telefone: ''
  });

  async function carregarEmpresas() {
    const dados = await buscarEmpresas();
    setEmpresas(dados.empresas);
  }

  useEffect(() => {
    carregarEmpresas();
  }, []);

  async function salvarEmpresa(event: React.FormEvent) {
    event.preventDefault();

    await cadastrarEmpresa({
      ...form,
      consultoriaId: CONSULTORIA_ID
    });

    setForm({
      razaoSocial: '',
      nomeFantasia: '',
      cnpj: '',
      email: '',
      telefone: ''
    });

    carregarEmpresas();
  }

  return (
    <div>
      <h1 style={{ color: '#ffffff', fontSize: '38px' }}>
        Empresas
      </h1>

      <form onSubmit={salvarEmpresa} style={{
        background: '#2f3b46',
        padding: '24px',
        borderRadius: '16px',
        marginBottom: '30px'
      }}>
        <input placeholder="Razão Social" value={form.razaoSocial}
          onChange={(e) => setForm({ ...form, razaoSocial: e.target.value })} style={inputStyle} />

        <input placeholder="Nome Fantasia" value={form.nomeFantasia}
          onChange={(e) => setForm({ ...form, nomeFantasia: e.target.value })} style={inputStyle} />

        <input placeholder="CNPJ" value={form.cnpj}
          onChange={(e) => setForm({ ...form, cnpj: e.target.value })} style={inputStyle} />

        <input placeholder="E-mail" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />

        <input placeholder="Telefone" value={form.telefone}
          onChange={(e) => setForm({ ...form, telefone: e.target.value })} style={inputStyle} />

        <button type="submit" style={buttonStyle}>
          Cadastrar Empresa
        </button>
      </form>

      <div style={{ display: 'grid', gap: '20px' }}>
        {empresas.map((empresa) => (
          <div key={empresa.id} style={{
            background: '#2f3b46',
            borderRadius: '16px',
            padding: '22px',
            color: '#ffffff'
          }}>
            <h2>{empresa.razaoSocial}</h2>
            <p><strong>Fantasia:</strong> {empresa.nomeFantasia || '-'}</p>
            <p><strong>CNPJ:</strong> {empresa.cnpj}</p>
            <p><strong>E-mail:</strong> {empresa.email || '-'}</p>
            <p><strong>Telefone:</strong> {empresa.telefone || '-'}</p>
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