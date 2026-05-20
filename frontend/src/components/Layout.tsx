import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: '#1b1f23',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }}>
      <aside style={{
        width: '260px',
        background: '#1b232b',
        padding: '30px 20px',
        borderRight: '1px solid #334155'
      }}>
        <h2 style={{
          fontSize: '22px',
          marginBottom: '30px'
        }}>
          Psicossocial NR-1
        </h2>

        <nav style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}>
          <Link style={linkStyle} to="/">
            Dashboard
          </Link>

          <Link style={linkStyle} to="/empresas">
            Empresas
          </Link>

          <Link style={linkStyle} to="/campanhas">
            Campanhas
          </Link>

          <Link style={linkStyle} to="/setores">
            Setores
          </Link>

          <Link style={linkStyle} to="/login">
            Login
          </Link>
        </nav>
      </aside>

      <main style={{
        flex: 1,
        padding: '40px'
      }}>
        <Outlet />
      </main>
    </div>
  );
}

const linkStyle: React.CSSProperties = {
  color: '#ffffff',
  textDecoration: 'none',
  background: '#2f3b46',
  padding: '14px 16px',
  borderRadius: '12px',
  fontWeight: 'bold'
};