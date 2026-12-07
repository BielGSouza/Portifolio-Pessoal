import { useApp } from '../AppContext.js'

// Rabisco sob a palavra marcada do título — se desenha da esquerda para a direita
// quando a seção entra na tela. Fica ancorado na palavra, então acompanha a quebra de linha.
// `inverso` usa a versão do asset feita para as seções de paleta invertida.
export function TituloMarcado({ texto, marca, inverso = false, centro = false }) {
  const { a } = useApp()
  const i = texto.lastIndexOf(marca)
  if (i < 0) return texto
  return (
    <>
      {texto.slice(0, i)}
      <span className={`marca ${centro ? 'marca--centro' : ''}`}>
        {marca}
        <img
          className="rabisco"
          src={inverso ? a['rabisco-inverso'] : a.rabisco}
          width="123.501"
          height="8.5"
          alt=""
        />
      </span>
      {texto.slice(i + marca.length)}
    </>
  )
}
