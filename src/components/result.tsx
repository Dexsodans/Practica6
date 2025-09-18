import React from "react";

interface Props{
    value:number,
}

const Result: React.FC<Props> = ({value}) => {
    return (
        <div>
             <h2>Resultado : {value}</h2>
        </div>
    )
}


export default Result;