import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpen, Info } from 'lucide-react'
import './App.css'

function AreaEmPreparacao({ titulo, descricao }) {
  return (
    <div className="pagina-interna-livraria">
      <header className="topo-interno-livraria">
        <Link to="/" className="marca-livraria"><span className="marca-icone"><BookOpen size={23} /></span><span>Livraria <strong>FESO</strong></span></Link>
        <Link to="/" className="voltar-home"><ArrowLeft size={17} /> Voltar ao início</Link>
      </header>
      <main className="conteudo-interno-livraria">
        <span className="sobretitulo">Livraria FESO</span>
        <h1>{titulo}</h1>
        <section className="aviso-catalogo">
          <div className="aviso-icone"><Info size={25} /></div>
          <div><h2>Esta funcionalidade está em preparação</h2><p>{descricao}</p></div>
        </section>
      </main>
    </div>
  )
}

export default AreaEmPreparacao
