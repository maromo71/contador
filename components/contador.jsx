import {useState} from 'react'

export default function Contador(){
    const [contador, setContador] = useState(0)

    return (
        <div>
            <h2>Contador: {contador}</h2>
            <br />
            <button onClick={() => setContador(contador + 1)}>Aumentar</button>
            <button onClick={() => setContador(contador - 1)}>Diminuir</button>
            <button onClick={() => setContador(0)}>Resetar</button>
        </div>
    )
}