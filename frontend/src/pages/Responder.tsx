import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  buscarPerguntas,
  buscarSetores,
  salvarResposta
} from '../services/api';

const escala = [
  { valor: 1, label: 'Nunca' },
  { valor: 2, label: 'Raramente' },
  { valor: 3, label: 'Às vezes' },
  { valor: 4, label: 'Frequentemente' },
  { valor: 5, label: 'Sempre' }
];

export function Responder() {
  const [searchParams] = useSearchParams();

  const campanhaId = searchParams.get('campanhaId');
  const empresaId = searchParams.get('empresaId');

  const [perguntas, setPerguntas] = useState<any[]>([]);
  const [setores, setSetores] = useState<any[]>([]);
  const [setorId, setSetorId] = useState('');
  const [respostas, setRespostas] = useState<any>({});
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const dadosPerguntas = await buscarPerguntas();
    const dadosSetores = await buscarSetores();

    setPerguntas(dadosPerguntas.perguntas);

    const setoresDaEmpresa = dadosSetores.setores.filter(
      (setor: any) => setor.empresaId === empresaId
    );

    setSetores(setoresDaEmpresa);
  }

  function responder(perguntaId: string, valor: number) {
    setRespostas({
      ...respostas,
      [perguntaId]: valor
    });
  }

  async function enviarRespostas() {
    if (!campanhaId) {
      alert('Campanha não encontrada.');
      return;
    }

    if (!setorId) {
      alert('Selecione o setor antes de enviar.');
      return;
    }

    if (Object.keys(respostas).length < perguntas.length) {
      alert('Responda todas as perguntas antes de enviar.');
      return;
    }

    setEnviando(true);

    for (const perguntaId of Object.keys(respostas)) {
      await salvarResposta({
        valor: respostas[perguntaId],
        perguntaId,
        campanhaId,
        setorId
      });
    }

    setEnviando(false);
    alert('Respostas enviadas com sucesso!');
  }

  return (
    <div>
      <h1 style={{ color: '#ffffff', fontSize: '38px' }}>
        Questionário Psicossocial
      </h1>

      <p style={{ color: '#d1d5db', marginBottom: '30px' }}>
        Responda cada pergunta conforme sua percepção no ambiente de trabalho.
      </p>

      <div style={{
        background: '#2f3b46',
        padding: '20px',
        borderRadius: '16px',
        marginBottom: '24px',
        color: '#ffffff'
      }}>
        <p><strong>Campanha ID:</strong> {campanhaId}</p>
        <p><strong>Empresa ID:</strong> {empresaId}</p>

        <select
          value={setorId}
          onChange={(e) => setSetorId(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            marginTop: '12px',
            borderRadius: '10px'
          }}
        >
          <option value="">Selecione seu setor</option>
          {setores.map((setor) => (
            <option key={setor.id} value={setor.id}>
              {setor.nome}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        {perguntas.map((pergunta, index) => (
          <div
            key={pergunta.id}
            style={{
              background: '#2f3b46',
              padding: '24px',
              borderRadius: '16px',
              color: '#ffffff'
            }}
          >
            <h2 style={{
              marginBottom: '20px',
              fontSize: '22px',
              color: '#ffffff'
            }}>
              {index + 1}. {pergunta.texto}
            </h2>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '12px'
            }}>
              {escala.map((item) => (
                <button
                  key={item.valor}
                  onClick={() => responder(pergunta.id, item.valor)}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    background:
                      respostas[pergunta.id] === item.valor
                        ? '#22c55e'
                        : '#475569',
                    color: '#ffffff'
                  }}
                >
                  {item.valor} - {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={enviarRespostas}
        disabled={enviando}
        style={{
          width: '100%',
          padding: '18px',
          marginTop: '30px',
          borderRadius: '14px',
          border: 'none',
          background: '#22c55e',
          color: '#111827',
          fontWeight: 'bold',
          fontSize: '18px',
          cursor: 'pointer'
        }}
      >
        {enviando ? 'Enviando...' : 'Enviar respostas'}
      </button>
    </div>
  );
}