import { rodape } from '../data/content.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape__inner">
        <p>{rodape.esquerda}</p>
        <p>{rodape.direita}</p>
      </div>
    </footer>
  )
}
