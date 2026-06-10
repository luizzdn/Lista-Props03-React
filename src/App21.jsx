import './App21.css'

function Children(props) {

    return (
        <div className='card'>
            <h2>{props.titulo}</h2>
            <p>{props.texto}</p>
            <div className='divButton'>
            <a href="" className='btn'>Clique aqui</a>
            </div>
        </div>
    )
}

function App21() {

    return (
        <>
            <Children titulo="TITULO DO CARD" texto="Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum explicabo ex nemo dolorem dolore quasi!" />
        </>
    )
}

export default App21