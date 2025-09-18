import React from "react";

interface Props {
  texto: string;
  palabra: string;
  onFound: (found: boolean) => void;
}

const BinarySearchResult: React.FC<Props> = ({ texto, palabra, onFound }) => {

  const palabras = texto.replace(/[.,]/g, "").split(" ");
  const ordenadas = palabras.slice().sort();

  let encontrado = false;

  let low = 0;
  let high = ordenadas.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (ordenadas[mid].toLowerCase() === palabra.toLowerCase()) {
      encontrado = true;
      break;
    } else if (ordenadas[mid].toLowerCase() < palabra.toLowerCase()) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  onFound(encontrado);

  return (
    <div>
      {palabra && (
        <p>
          {encontrado 
            ? `La palabra "${palabra}" si se encuentra en el texto` 
            : `La palabra "${palabra}" no se encuentra en el texto.`}
        </p>
      )}
    </div>
  );
};

export default BinarySearchResult;
