import { useState } from 'react'
import React from 'react'
import './App.css'
import BusquedaBinaria from './components/busqueda'
import BusquedaPosicion from './components/posicion'

const App: React.FC = () => {
  const texto = "El hotel del centro es el más antiguo del pueblo y también es aquel que tiene más comodidades. Este hotel fue construido en 1911, pero primero se utilizó como casa de familia. En 1975 un inversionista compró esta propiedad y la reformó para transformarla en el hotel que hoy conocemos. Es un hotel pequeño, pero cuenta con servicio a la habitación, con pileta climatizada, con un restaurante de categoría, entre otras cosas.";

  const [palabra, setPalabra] = useState<string>("");  
  const [found, setFound] = useState<boolean>(false);  
  const [buscar, setBuscar] = useState<boolean>(false);

  const handleBuscar = () => {
    if(palabra.trim() !== "") {
      setBuscar(true); 
    }
  }

  return (
    <div>
      <p>Parrafo Bonito</p>
      <textarea
        rows={10}
        cols={50}
        readOnly
        value={texto}
      />
      <br />
      <label> Pon una palabra </label>
      <input 
        type="text" 
        value={palabra}
        onChange={(e) => {
          setPalabra(e.target.value);
          setBuscar(false);
        }}
      />
      <br />
      <button onClick={handleBuscar}>Buscar</button>

      {buscar && (
        <>
          <BusquedaBinaria texto={texto} palabra={palabra} onFound={setFound} />
          <BusquedaPosicion texto={texto} palabra={palabra} />
        </>
      )}
    </div>
  )
}

export default App
