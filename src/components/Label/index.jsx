import './index.css'

//podemos também passar outras propriedades para o componente Label, como htmlFor, que é usada para associar o rótulo a um elemento de formulário específico. No exemplo abaixo, o componente Label recebe a propriedade htmlFor e a usa para definir o atributo htmlFor do elemento label. O conteúdo do rótulo é passado como children.
export function Label({children, htmlFor}){
 
  return (
    <label htmlFor={htmlFor} className='labelForm'>
    {children}
    </label>
  )
}
