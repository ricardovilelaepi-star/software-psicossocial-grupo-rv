import { useEffect, useState } from 'react';
import {
  buscarDashboard,
  buscarCampanhas,
  buscarMatriz
} from '../services/api';

export function Dashboard() {
  const [dashboard, setDashboard] = useState<any[]>([]);
  const [matriz, setMatriz] = useState<any[]>([]);
  const [campanhas, setCampanhas] = useState<any[]>([]);
  const [campanhaId, setCampanhaId] = useState('');

  useEffect(() => {
    carregarCampanhas();
  }, []);

  async function carregarCampanhas() {
    const dados = await buscarCampanhas();
    setCampanhas(dados.campanhas);

    if (dados.campanhas.length > 0) {
      const primeiraCampanha = dados.campanhas[0].id;
      setCampanhaId(primeiraCampanha);
      carregarDadosCampanha(primeiraCampanha);
    }
  }

  async function carregarDadosCampanha(id: string) {
    const dadosDashboard = await buscarDashboard(id);
    const dadosMatriz = await buscarMatriz(id);

    setDashboard(dadosDashboard.resumo);
    setMatriz(dadosMatriz.matriz);
  }

  function trocarCampanha(id: string) {
    setCampanhaId(id);
    carregarDadosCampanha(id);
  }

  function corClassificacao(classificacao: string) {
    if (classificacao === 'BAIXO') return '#22c55e';
    if (classificacao === 'MODERADO') return '#facc15';
    if (classificacao === 'ALTO') return '#fb923c';
    if (classificacao === 'CRITICO') return '#ef4444';
    return '#94a3b8';
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#232d37',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
      padding: '40px'
    }}>
      <section style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '42px', marginBottom: '10px', color: '#ffffff' }}>
            Dashboard Psicossocial
          </h1>

          <p style={{ color: '#d1d5db', fontSize: '18px' }}>
            Selecione uma campanha para visualizar os riscos psicossociais.
          </p>
        </header>

        <select
          value={campanhaId}
          onChange={(e) => trocarCampanha(e.target.value)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '12px',
            marginBottom: '30px',
            fontSize: '16px'
          }}
        >
          <option value="">Selecione uma campanha</option>
          {campanhas.map((campanha) => (
            <option key={campanha.id} value={campanha.id}>
              {campanha.titulo} - {campanha.empresa?.razaoSocial || 'Empresa não informada'}
            </option>
          ))}
        </select>

        <div style={{ display: 'grid', gap: '20px', marginBottom: '40px' }}>
          {dashboard.map((item, index) => (
            <div key={index} style={{
              background: '#2f3b46',
              borderRadius: '18px',
              padding: '26px',
              border: `2px solid ${corClassificacao(item.classificacao)}`
            }}>
              <h2 style={{ color: '#ffffff' }}>{item.dimensao}</h2>
              <p><strong>Média:</strong> {item.media}</p>
              <p><strong>Respostas:</strong> {item.totalRespostas}</p>

              <div style={{
                marginTop: '20px',
                padding: '12px',
                borderRadius: '12px',
                background: corClassificacao(item.classificacao),
                color: '#111827',
                fontWeight: 'bold',
                textAlign: 'center'
              }}>
                {item.classificacao}
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>
          Matriz de Risco Psicossocial
        </h2>

        <div style={{ display: 'grid', gap: '20px' }}>
          {matriz.map((item, index) => (
            <div key={index} style={{
              background: '#2f3b46',
              borderRadius: '18px',
              padding: '24px',
              borderLeft: `8px solid ${corClassificacao(item.classificacao)}`
            }}>
              <h3 style={{ color: '#ffffff' }}>{item.fatorRisco}</h3>

              <p><strong>Média:</strong> {item.media}</p>
              <p><strong>Probabilidade:</strong> {item.probabilidade}</p>
              <p><strong>Severidade:</strong> {item.severidade}</p>
              <p><strong>Nível de risco:</strong> {item.nivelRisco}</p>
              <p><strong>Classificação:</strong> {item.classificacao}</p>
              <p><strong>Fonte geradora:</strong> {item.fonteGeradora}</p>
              <p><strong>Grupo exposto:</strong> {item.grupoExposto}</p>
              <p><strong>Plano de ação:</strong> {item.planoAcao}</p>

              <strong>Medidas preventivas:</strong>
              <ul>
                {item.medidasPreventivas?.map((medida: string, i: number) => (
                  <li key={i}>{medida}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}