import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, Search, Info } from 'lucide-react'
import './App.css'

function ListaLivros() {
  const [params, setParams] = useSearchParams()
  const [busca, setBusca] = useState(params.get('busca') || '')
  const genero = params.get('genero')

  function pesquisar(e) {
    e.preventDefault()
    const novosParams = new URLSearchParams(params)
    if (busca.trim()) novosParams.set('busca', busca.trim())
    else novosParams.delete('busca')
    setParams(novosParams)
  }

  return (
    <div className="pagina-interna-livraria">
      <header className="topo-interno-livraria">
        <Link to="/" className="marca-livraria"><span className="marca-icone"><BookOpen size={23} /></span><span>Livraria <strong>FESO</strong></span></Link>
        <Link to="/" className="voltar-home"><ArrowLeft size={17} /> Voltar ao início</Link>
      </header>
      <main className="conteudo-interno-livraria">
        <span className="sobretitulo">Livraria FESO</span>
        <h1>Nosso catálogo</h1>
        <p className="descricao-interna">Encontre sua próxima leitura entre os livros disponíveis.</p>
        <form className="busca-catalogo" onSubmit={pesquisar}>
          <Search size={20} />
          <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Digite o título de um livro ou autor..." />
          <button type="submit">Pesquisar</button>
        </form>
        {genero && <p className="filtro-ativo">Filtro selecionado: <strong>{genero.replace('-', ' ')}</strong> <button onClick={() => { const novosParams = new URLSearchParams(params); novosParams.delete('genero'); setParams(novosParams) }}>Limpar</button></p>}
        <section className="aviso-catalogo">
          <div className="aviso-icone"><Info size={25} /></div>
          <div><h2>O catálogo está sendo preparado</h2><p>A rota de livros da API ainda não está implementada/conectada no backend atual. Assim que ela estiver disponível, esta página poderá listar os livros reais cadastrados, com busca e filtros.</p><p className="aviso-detalhe">Nenhum livro fictício está sendo exibido como se fosse um registro real.</p></div>
        </section>
      </main>
    </div>
  )
}

export default ListaLivros
