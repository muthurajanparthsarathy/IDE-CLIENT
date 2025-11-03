import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ 
      padding: 40, 
      maxWidth: 800, 
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 20 }}>
        🐍 Python IDE - Full Stack
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: 30, color: '#666' }}>
        A complete online Python IDE with code execution and testing capabilities
      </p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: 20, 
        marginTop: 40 
      }}>
        <div style={{ 
          padding: 30, 
          backgroundColor: 'white', 
          borderRadius: 10,
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>🚀 Frontend</h3>
          <p>Next.js 14 + React</p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: 10 }}>
            Deployed on Vercel
          </p>
        </div>
        
        <div style={{ 
          padding: 30, 
          backgroundColor: 'white', 
          borderRadius: 10,
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>⚡ Backend</h3>
          <p>Node.js + Express</p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: 10 }}>
            Deployed on Render with Docker
          </p>
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <Link 
          href="/editor" 
          style={{
            display: 'inline-block',
            padding: '12px 30px',
            backgroundColor: '#0070f3',
            color: 'white',
            borderRadius: 5,
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: 'bold'
          }}
        >
          Open Python Editor →
        </Link>
      </div>

      <div style={{ 
        marginTop: 50, 
        padding: 20,
        backgroundColor: '#f8f9fa',
        borderRadius: 10,
        textAlign: 'left'
      }}>
        <h3>Features:</h3>
        <ul style={{ marginTop: 10, paddingLeft: 20 }}>
          <li>Real-time Python code editing with Monaco Editor</li>
          <li>Docker-based code execution for security</li>
          <li>Custom test case creation and execution</li>
          <li>Function testing and output validation</li>
          <li>Responsive design with modern UI</li>
        </ul>
      </div>
    </div>
  )
}