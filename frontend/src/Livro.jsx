import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, Info } from 'lucide-react'
import './App.css'

function Livro() {
  const { id } = useParams()

  return (
    <div className="pagina-interna-livraria">
      <header className="topo-interno-livraria">
        <Link to="/" className="marca-livraria"><span className="marca-icone"><BookOpen size={23} /></span><span>Livraria <strong>FESO</strong></span></Link>
        <Link to="/catalogo" className="voltar-home"><ArrowLeft size={17} /> Voltar ao catálogo</Link>
      </header>
      <main className="conteudo-interno-livraria">
        <span className="sobretitulo">Detalhes do livro</span>
        <h1>Livro #{id}</h1>
        <section className="aviso-catalogo">
          <div className="aviso-icone"><Info size={25} /></div>
          <div><h2>Detalhes indisponíveis no momento</h2><p>A consulta de livros ainda depende da implementação da rota correspondente no backend. Esta tela já está criada e será conectada quando a API estiver pronta.</p></div>
        </section>
      </main>
    </div>
  )
}

export default Livro
