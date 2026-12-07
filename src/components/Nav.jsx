import { DESCOBERTAS, useApp } from '../AppContext.js'
import { perfil } from '../data/content.js'
import './Nav.css'

export default function Nav() {
  const { a, theme, toggleTheme, found, scrollToId } = useApp()
  const total = DESCOBERTAS.length
  const faltam = DESCOBERTAS.filter((d) => !found.has(d.id))
  const dica =
    faltam.length === 0
      ? 'Você achou tudo. Obrigado por explorar!'
      : `Ainda falta: ${faltam.map((d) => d.dica.toLowerCase()).join(' · ')}`

  return (
    <header className="nav">
      <div className="nav__inner">
        <a
          className="nav__logo"
          href="#topo"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          aria-label="Voltar ao topo"
        >
          <span className="nav__logo-til">~/</span>
          <span className="nav__logo-nome">{perfil.slug}</span>
        </a>

        <div className="nav__acoes">
          <button
            type="button"
            className="nav__descobertas"
            title={dica}
            onClick={() => scrollToId('topo')}
            aria-label={`${found.size} de ${total} descobertas. ${dica}`}
          >
            <span className="medidor" aria-hidden="true">
              {DESCOBERTAS.map((d, i) => (
                <span key={d.id} className={i < found.size ? 'is-on' : ''} />
              ))}
            </span>
            <span className="nav__descobertas-texto">
              {found.size}/{total}
              <span className="nav__descobertas-label"> descobertas</span>
            </span>
          </button>

          <button
            type="button"
            className="nav__tema"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
            title="Trocar tema"
          >
            <img src={a.tema} width="44" height="44" alt="" />
          </button>
        </div>
      </div>
    </header>
  )
}
