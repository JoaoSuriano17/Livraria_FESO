import './App.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SocialIcon } from 'react-social-icons'
import {
  Search, Heart, ShoppingCart, User, Menu, Star, BookOpenCheck,
  Quote, ChevronsRight, BookOpen, ArrowRight, Sparkles, LibraryBig,
  BookMarked, PenLine, ChevronRight
} from 'lucide-react'

function Home(props) {
  const [busca, setBusca] = useState('')
  const [menuAberto, setMenuAberto] = useState(false)
  const navigate = useNavigate()

  function pesquisar(e) {
    e.preventDefault()
    navigate(`/catalogo${busca.trim() ? `?busca=${encodeURIComponent(busca.trim())}` : ''}`)
  }

  const secoesLivros = [
    { id: 'populares', titulo: 'Populares', descricao: 'O que os leitores procuram', genero: '', cor: 'capa-popular', simbolo: 'LEITURA EM DESTAQUE' },
    { id: 'fantasia', titulo: 'Fantasia', descricao: 'Mundos imaginários e histórias criativas', genero: 'fantasia', cor: 'capa-fantasia', simbolo: 'OUTROS MUNDOS' },
    { id: 'romance', titulo: 'Romance', descricao: 'Histórias que despertam emoções', genero: 'romance', cor: 'capa-romance', simbolo: 'HISTÓRIAS DE AMOR' },
    { id: 'misterio', titulo: 'Mistério e suspense', descricao: 'Tramas emocionantes e reviravoltas', genero: 'misterio', cor: 'capa-misterio', simbolo: 'DESCUBRA O SEGREDO' },
  ]

  return (
    <div className="pagina-livraria">
      <header className="cabecalho-livraria">
        <nav className="navbar-livraria">
          <Link to="/" className="marca-livraria">
            <span className="marca-icone"><BookOpen size={25} /></span>
            <span>Livraria <strong>FESO</strong></span>
          </Link>

          <div className={`links-navbar ${menuAberto ? 'aberto' : ''}`}>
            <Link to="/">Início</Link>
            <Link to="/catalogo">Catálogo</Link>
            <a href="#generos" onClick={() => setMenuAberto(false)}>Gêneros</a>
            <Link to="/resenhas">Resenhas</Link>
            <Link to="/minha-estante">Minha estante</Link>
            <Link to="/autores">Autores</Link>
            <Link to="/editoras">Editoras</Link>
          </div>

          <div className="acoes-navbar">
            <form className="busca-navbar" onSubmit={pesquisar}>
              <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar livros..." aria-label="Buscar livros" />
              <button type="submit" aria-label="Pesquisar"><Search size={19} /></button>
            </form>
            <Link to="/favoritos" aria-label="Favoritos" title="Favoritos"><Heart /></Link>
            <Link to="/carrinho" aria-label="Carrinho" title="Carrinho"><ShoppingCart /></Link>
            {props.encaminhar || <Link to="/login" aria-label="Minha conta"><User /></Link>}
            <button className="botao-menu" onClick={() => setMenuAberto(!menuAberto)} aria-label="Abrir menu" aria-expanded={menuAberto}><Menu /></button>
          </div>
        </nav>

        <section className="hero-livraria">
          <div className="hero-conteudo">
            <span className="selo-hero"><Sparkles size={15} /> Um universo de histórias espera por você</span>
            <h1>Descubra sua<br /><span>próxima leitura.</span></h1>
            <p>Encontre mais do que simples obras: encontre perspectivas, inspirações e emoções. Explore nosso catálogo feito para quem ama ser leitor e descubra novos mundos a cada página.</p>
            <div className="botoes-hero">
              <Link to="/catalogo" className="botao-principal">Explorar catálogo <ArrowRight size={18} /></Link>
              <Link to="/resenhas" className="botao-secundario">Ver resenhas</Link>
            </div>
            <div className="hero-indicadores">
              <span><BookOpenCheck size={17} /> Descubra novos autores</span>
              <span><Star size={17} /> Opiniões de leitores</span>
            </div>
          </div>
          <div className="hero-ilustracao" aria-label="Ilustração de livros">
            <div className="orbita orbita-1"></div><div className="orbita orbita-2"></div>
            <div className="livro-hero"><BookOpen size={104} strokeWidth={1.1} /></div>
            <span className="brilho brilho-1">✦</span><span className="brilho brilho-2">✧</span>
            <div className="etiqueta-hero"><Sparkles size={15} /> Sua próxima história começa aqui</div>
          </div>
        </section>
      </header>

      <main className="conteudo-home">
        <section className="secao-intro" id="generos">
          <div>
            <span className="sobretitulo">Explore possibilidades</span>
            <h2>Encontre seu próximo universo</h2>
            <p>Do romance ao suspense: há sempre uma história esperando por você.</p>
          </div>
          <Link to="/catalogo" className="link-ver-todos">Ver catálogo completo <ArrowRight size={17} /></Link>
        </section>

        <section className="grade-generos">
          <Link to="/catalogo?genero=fantasia" className="card-genero genero-fantasia"><span>01 / IMAGINAÇÃO</span><div><h3>Fantasia</h3><p>Explore mundos extraordinários</p></div><ArrowRight /></Link>
          <Link to="/catalogo?genero=romance" className="card-genero genero-romance"><span>02 / SENTIMENTOS</span><div><h3>Romance</h3><p>Histórias que emocionam</p></div><ArrowRight /></Link>
          <Link to="/catalogo?genero=misterio" className="card-genero genero-misterio"><span>03 / INVESTIGAÇÃO</span><div><h3>Mistério e suspense</h3><p>Descubra o que está por trás</p></div><ArrowRight /></Link>
          <Link to="/catalogo?genero=nao-ficcao" className="card-genero genero-nao-ficcao"><span>04 / CONHECIMENTO</span><div><h3>Não ficção</h3><p>Aprenda e amplie horizontes</p></div><ArrowRight /></Link>
        </section>

        <div className="secoes-vitrine">
          {secoesLivros.map((secao, indice) => (
            <section className="vitrine-livros" id={`livros-${secao.id}`} key={secao.id}>
              <div className="cabecalho-vitrine">
                <div><span className="sobretitulo">{indice === 0 ? 'Escolhas da comunidade' : 'Explore por categoria'}</span><h2>{secao.titulo}</h2><p>{secao.descricao}</p></div>
                <Link to={`/catalogo${secao.genero ? `?genero=${secao.genero}` : ''}`} className="link-ver-todos">Ver livros <ArrowRight size={17} /></Link>
              </div>
              <div className="vitrine-placeholder">
                <div className={`capa-placeholder ${secao.cor}`}><BookOpen size={43} strokeWidth={1.2} /><span>{secao.simbolo}</span></div>
                <div className="texto-placeholder"><span className="status-vitrine">CATÁLOGO EM INTEGRAÇÃO</span><h3>Os livros desta seleção aparecerão aqui</h3><p>Estamos preparando a conexão com o catálogo para exibir títulos, autores, avaliações e preços cadastrados na Livraria FESO.</p><Link to={`/catalogo${secao.genero ? `?genero=${secao.genero}` : ''}`}>Acessar seção <ChevronRight size={16} /></Link></div>
                <div className="placeholder-detalhe"><BookMarked size={27} /><span>Novas leituras<br />em breve</span></div>
              </div>
            </section>
          ))}
        </div>

        <section className="faixa-catalogo" id="sobre">
          <div className="faixa-icone"><LibraryBig size={34} /></div>
          <div><span className="sobretitulo">Sua próxima descoberta</span><h2>Histórias novas começam aqui.</h2><p>Explore o catálogo, conheça os autores e encontre livros para todas as fases da sua vida.</p></div>
          <Link to="/catalogo" className="botao-principal">Acessar catálogo <ArrowRight size={18} /></Link>
        </section>

        <section className="beneficios-home">
          <div><BookOpenCheck /><h3>Uma boa leitura</h3><p>Conheça obras de diferentes gêneros e autores.</p></div>
          <div><Heart /><h3>Sua estante</h3><p>Guarde seus livros favoritos para encontrar depois.</p></div>
          <div><PenLine /><h3>Compartilhe sua opinião</h3><p>Leia e escreva resenhas sobre suas descobertas.</p></div>
        </section>
      </main>

      <section className="secao-resenhas-home">
        <div className="resenhas-conteudo">
          <span className="sobretitulo"><BookOpenCheck size={17} /> HALL DE RESENHAS</span>
          <h2>Descubra o que os leitores estão dizendo</h2>
          <p>Uma comunidade para compartilhar experiências, descobertas e emoções despertadas pela leitura.</p>
          <div className="resenha-em-preparacao"><Quote size={28} /><div><strong>As opiniões da comunidade terão seu espaço aqui.</strong><span>Assim que as avaliações estiverem integradas, você poderá conhecer as experiências de outros leitores.</span></div></div>
          <Link to="/resenhas" className="botao-principal">Conhecer o hall de resenhas <ChevronsRight size={19} /></Link>
        </div>
        <div className="resenhas-decoracao"><div className="resenha-estrelas"></div><Quote size={100} strokeWidth={.9} /></div>
      </section>

      <footer className="rodape-livraria">
        <div id="newsletter" className="newsletter-livraria"><div><span className="sobretitulo">Fique por dentro</span><h2>Receba novidades literárias</h2><p>Em breve: recomendações, lançamentos e novidades da comunidade diretamente no seu e-mail.</p></div><span className="newsletter-status">Newsletter em breve</span></div>
        <div className="rodape-colunas">
          <div className="rodape-marca"><Link to="/" className="marca-livraria"><span className="marca-icone"><BookOpen size={23} /></span><span>Livraria <strong>FESO</strong></span></Link><p>Uma livraria feita por leitores. Encontre novos mundos em cada página.</p><div className="redes-sociais"><SocialIcon url="https://www.instagram.com/" network="instagram" bgColor="#11182700" /><SocialIcon url="https://www.tiktok.com/" network="tiktok" bgColor="#11182700" /><SocialIcon url="https://x.com/" network="x" bgColor="#11182700" /><SocialIcon url="https://www.youtube.com/" network="youtube" bgColor="#11182700" /><SocialIcon url="https://github.com/JoaoSuriano17/Livraria_FESO" network="github" bgColor="#11182700" /></div></div>
          <div><h3>Explorar</h3><Link to="/catalogo">Catálogo</Link><Link to="/catalogo?ordenacao=lancamentos">Lançamentos</Link><Link to="/catalogo?ordenacao=populares">Mais populares</Link><Link to="/resenhas">Resenhas</Link><Link to="/generos">Categorias</Link></div>
          <div><h3>Comunidade</h3><Link to="/autores">Autores</Link><Link to="/editoras">Editoras</Link><Link to="/minha-estante">Minha estante</Link><Link to="/favoritos">Favoritos</Link><Link to="/solicitacoes">Solicitar um livro</Link></div>
          <div><h3>Ajuda e institucional</h3><Link to="/sobre">Sobre nós</Link><Link to="/contato">Contato</Link><Link to="/pedidos">Meus pedidos</Link><Link to="/privacidade">Privacidade</Link><Link to="/termos">Termos de uso</Link></div>
        </div>
        <div className="rodape-final"><span>© {new Date().getFullYear()} Livraria FESO. Todos os direitos reservados.</span><span>Feito para quem ama ler <Heart size={14} /></span></div>
      </footer>
    </div>
  )
}

export default Home
