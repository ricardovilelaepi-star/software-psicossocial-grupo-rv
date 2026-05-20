import { useEffect, useState } from 'react';
import { buscarDashboard } from './services/api';

function App() {
  const [dashboard, setDashboard] = useState<any[]>([]);

  useEffect(() => {
    async function carregar() {
      const dados = await buscarDashboard(
        '04cb4846-1a79-4e9d-97af-48241189a30b'
      );

      setDashboard(dados.resumo);
    }

    carregar();
  }, []);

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
          <h1 style={{
            fontSize: '42px',
            marginBottom: '10px',
            color: '#ffffff'
          }}>
            Dashboard Psicossocial
          </h1>

          <p style={{ color: '#d1d5db', fontSize: '18px' }}>
            Resumo automático da campanha psicossocial por dimensão.
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {dashboard.map((item, index) => (
            <div key={index} style={{
              background: '#2f3b46',
              borderRadius: '18px',
              padding: '26px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              border: `2px solid ${corClassificacao(item.classificacao)}`
            }}>
              <h2 style={{
                fontSize: '24px',
                marginBottom: '20px',
                color: '#ffffff'
              }}>
                {item.dimensao}
              </h2>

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
      </section>
    </main>
  );
}

export default App;