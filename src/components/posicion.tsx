import React from "react";

interface Props {
  texto: string;
  palabra: string;
}

const BusquedaPosicion: React.FC<Props> = ({ texto, palabra }) => {
  const palabras = texto.replace(/[.,]/g, "").split(" ");

  const posiciones = palabras
    .map((p, i) => (p.toLowerCase() === palabra.toLowerCase() ? i + 1 : -1))
    .filter(i => i !== -1);

  return (
    <div>
      {posiciones.length > 0 
        ? <p>La palabra "{palabra}" aparece en las posiciones: {posiciones.join(", ")}</p>
        : <p>No se encontró la palabra "{palabra}".</p>
      }
    </div>
  );
};

export default BusquedaPosicion;
