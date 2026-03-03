import './index.css';

export function Lista({temas, ...rest}){
    return (
        <select {...rest} className='lista' defaultValue=''>
            <option value="" disabled>Selecione uma opção</option>
            {temas.map(tema => {
                return <option key={tema.id} value={tema.id}>{tema.nome}</option>
            })}
        </select>
    )
}