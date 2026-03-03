  import './index.css'  
  //também tem essa outra forma que usamos o spreads operator para passar todas as propriedades de um objeto props para o elemento input. Isso é útil quando queremos passar várias propriedades para um componente sem precisar listá-las individualmente. No exemplo abaixo, o componente CampoInput recebe um objeto props e usa o operador spread para passar todas as propriedades para o elemento input.
  export function CampoInput(props){
    return(
      <input {...props} className='campoInput'/>
    )
  }
