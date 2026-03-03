import './index.css'


//props é um objeto que contém as propriedades passadas para um componente. Ele é usado para passar dados de um componente pai para um componente filho. No exemplo abaixo, o componente TituloForm recebe uma propriedade chamada children, que é o conteúdo entre as tags de abertura e fechamento do componente. O valor de children é então exibido dentro de um elemento h2.
export function TituloForm(props){
  return(
    <h2 className='tituloForm'>{props.children}</h2>
  )
}
