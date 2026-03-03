
import './index.css'

//nesse caso nós desestruturamos o objeto props para acessar diretamente a propriedade children, sem precisar usar props.children. Isso torna o código mais limpo e fácil de ler.
export function CampoForm({children}){
 
  return(
    <fieldset className='campoForm'>
       {children}
    </fieldset>

  )
 
}
