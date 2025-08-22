import './App.css'

function App() {
  

  return (
    <div className='containerGeneral'>
      <h1>Temporizador</h1>
      <section>
        <div className="containerTimer">
          <h3>00</h3>
          <p>:</p>
          <h3>00</h3>
          <p>:</p>
          <h3>00</h3>
        </div>
        <div>
          <button>Iniciar</button>
          <button>Pausa</button>
          <button>Detener</button>
        </div>
      </section>
    </div>
  )
}

export default App
