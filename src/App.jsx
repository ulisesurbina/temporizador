import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const tiempoInicial = 3600;
  const [tiempo, setTiempo] = useState(tiempoInicial);
  const [activo, setActivo] = useState(false);
   const [pausas, setPausas] = useState([]);

  useEffect(() => {
    if (!activo || tiempo <= 0) return;

    const intervalo = setInterval(() => {
      setTiempo((tiempoAnterior) => tiempoAnterior - 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [activo, tiempo]);

  const formatearTiempo = (segundos) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;
    return {
      horas: horas.toString().padStart(2, "0"),
      minutos: minutos.toString().padStart(2, "0"),
      segundos: segundosRestantes.toString().padStart(2, "0"),
    };
  };

  const { horas, minutos, segundos } = formatearTiempo(tiempo);

  const iniciar = () => setActivo(true);
  const pausar = () => {
    setPausas((prev) => [...prev, `${horas}:${minutos}:${segundos}`]);
  };
  const detener = () => {
    setActivo(false);
    setTiempo(tiempoInicial);
    setPausas([]);
  };

  return (
    <div className="containerGeneral">
      <h1>Temporizador</h1>
      <section>
        <div className="containerTimer">
          <h3>{horas}</h3>
          <p>:</p>
          <h3>{minutos}</h3>
          <p>:</p>
          <h3>{segundos}</h3>
        </div>
        <div>
          <button onClick={iniciar}>Iniciar</button>
          <button onClick={pausar}>Pausa</button>
          <button onClick={detener}>Detener</button>
        </div>
        {pausas.length > 0 && (
          <div>
            <h2>Tiempos en pausa</h2>
            <ul>
              {pausas.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
