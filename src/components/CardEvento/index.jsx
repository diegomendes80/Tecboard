import './index.css';

export function CardEvento({ evento }) {

    return(
        <div className='cardEvento'>
            <img src={evento.capa} alt={evento.titulo}/>
            <div className="corpo">
                <p className="tag">{evento.tema.nome}</p>
                <p className="data">{evento.data.toLocaleDateString('pt-BR')}</p>
                <h4 className="tituloCard">{evento.titulo}</h4>
                <p className="descricao">{evento.descricao}</p>
            </div>
        </div>
    )
}