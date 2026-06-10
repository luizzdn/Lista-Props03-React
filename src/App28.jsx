function Formulario(props){
    return(
        <div>
            <h2>{props.titulo}</h2>

            {props.campos.map((campo, index) => (
                <input
                    key={index}
                    type="text"
                    placeholder={campo}
                />
            ))}
        </div>
    )
}

function App28(){

    const campos = [
        "Nome",
        "Email",
        "Telefone"
    ]

    return(
        <Formulario
            titulo="Cadastro"
            campos={campos}
        />
    )
}

export default App28