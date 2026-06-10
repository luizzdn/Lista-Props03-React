import imagem from './assets/robo.webp'

function PaginaDinamica(props){
    return(
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column"
            }}
        >
            <header
                style={{
                    padding: "20px",
                    borderBottom: "1px solid #ccc"
                }}
            >
                <h1>{props.titulo}</h1>
            </header>


            <main
                style={{
                    flex: 1,
                    padding: "30px"
                }}
            >
                <h2>{props.subtitulo}</h2>

                <img
                    src={props.imagem}
                    alt={props.titulo}
                    width="300"
                />

                <p>{props.conteudo}</p>
            </main>

            <footer
                style={{
                    padding: "20px",
                    borderTop: "1px solid #ccc",
                    textAlign: "center"
                }}
            >
                <p>{props.rodape}</p>

            </footer>
        </div>
    )
}

function App30(){
    return (
        <PaginaDinamica
            titulo="Tecnologia Full"
            subtitulo="Receba as notícias mais importantes do mercado Tech"
            imagem={imagem}
            conteudo="Confira as novidades do mundo da programação, inteligência artificial e desenvolvimento web."
            rodape="© 2026 - Todos os direitos reservados"
        />
    )
}
export default App30