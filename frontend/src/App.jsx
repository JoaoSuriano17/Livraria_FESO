import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Cadastro from './Cadastro'
import CadastroAutor from './CadastroAutor'
import Login from './Login'
import Home from './Home'
import Usuario from './Usuario'
import { User } from "lucide-react";
import CadastroEditora from "./CadastroEditora";
import LoginEditora from "./LoginEditora";
import Editora from "./Editora";
import ListaLivros from "./listaLivros";
import Livro from "./Livro";
import AreaEmPreparacao from "./AreaEmPreparacao";
import { useState } from "react";

function App() {
  let a = <Link to={"/cadastro"}>Crie uma</Link>
  let b = <Link to={"/login"}>Faça login</Link>
  let c = <Link to={"/login"}><User /></Link>
  let d = <Link to={"/cadastro"}>Crie uma</Link>
  let e = <Link to={"/cadastroAutor"}>Autores</Link>
  let f = <Link to={"/loginEditora"}>Editoras</Link>
  let g = <Link to={"/loginEditora"}>Faça login</Link>
  let h = <Link to={"/cadastroEditora"}>Crie uma</Link>

  const navigate = useNavigate();

  const [login, setLogin] = useState(() => {
    const valorSalvo = localStorage.getItem('id');
    return valorSalvo ? JSON.parse(valorSalvo) : '';
  });
  const [conta, setConta] = useState({});

  async function PegarUsuario(id){
    try {
      const r = await fetch(`http://localhost:3000/usuarios/${id}`)
      const r2 = await r.json();

      if (!r.ok) {
        alert("Erro:", r2);
        return false;
      }

      return r2

    }catch (error) {
      console.error("Erro ao conectar com o servidor:", error);
      return false;
    }
  }

  async function loginUsuario(login, senha) {
    try {
      const r = await fetch("http://localhost:3000/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login: login,
          senha: senha,
        }),
      });

      const r2 = await r.json();

      if (!r.ok) {
        console.log("Erro:", r2);
        return false;
      }

      console.log("Usuário logado:", r2);

      // Guarda o usuário
      localStorage.setItem("id", r2.id);

      navigate("/usuario");

      return true

    } catch (error) {
      console.error("Erro ao conectar com o servidor:", error);
      return false;
    }
  }

  async function cadastrar(nome, login, senha, img, nacionalidade) {
    try {
      const r = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          login,
          senha,
          img,
          nacionalidade
        })
      });

      const data = await r.json();

      if (!r.ok) {
        console.error("Erro:", data.msg);
        return false;
      }

      console.log(data.msg);
      console.log("Usuário:", data.usuario);

      navigate("/usuario");

      setLogin(data.usuario.id)
      localStorage.setItem("id", data.usuario.id)
    
      return true;

    } catch (error) {
      console.error("Erro ao conectar com o servidor:", error);
      return false;
    }
  }


  async function alterarSenha(senha_atual, senha_nova, id){
    try{
      const r = await fetch(`http://localhost:3000/usuarios/${id}`)
      const j=await r.json()

      if (j.usuario.senha!=senha_atual){
        return console.log("Senha incorreta")
      }
      
      const r2 = await fetch(`http://localhost:3000/usuarios/${id}/senha`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha_antiga:senha_atual,
          senha_nova:senha_nova
        }),
      });
      
      const r3 = await r2.json();

      if (!r2.ok) {
        console.log("Erro:", r3);
        return false;
      }

      console.log("Senha alterada:", r3);
      localStorage.setItem("usuario", JSON.stringify(r3));

      return true

    }catch(error){
      console.log("Erro ao conectar com o servidor: "+error)
    }
  }

  async function alterarImg(senha, img, id){
    try{
      const r = await fetch(`http://localhost:3000/usuarios/${id}`)
      const j=await r.json()

      if (j.usuario.senha!=senha){
        return console.log("Senha incorreta")
      }
      
      const r2 = await fetch(`http://localhost:3000/usuarios/${id}/img`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha:senha,
          img:img
        }),
      });
      
      const r3 = await r2.json();

      if (!r2.ok) {
        console.log("Erro:", r3);
        return false;
      }

      console.log("Imagem alterada:", r3);
      localStorage.setItem("usuario", JSON.stringify(r3));

      return true

    }catch(error){
      console.log("Erro ao conectar com o servidor: "+error)
    }
  }


  async function deletarUsuario(senha, id){
    try{
      const r = await fetch(`http://localhost:3000/usuarios/${id}`)
      const j=await r.json()

      if (j.usuario.senha!=senha){
        return console.log("Senha incorreta")
      }
      
      const r2 = await fetch(`http://localhost:3000/usuarios/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha:senha,
        }),
      });
      
      const r3 = await r2.json();

      if (!r2.ok) {
        console.log("Erro:", r2);
        return false;
      }

      console.log("Usuário deletado com sucesso", r3);
      localStorage.setItem("usuario", JSON.stringify(r3));

      return true

    }catch(error){
      console.log("Erro ao conectar com o servidor: "+error)
    }
  }

  async function cadastrarAutor(nome, login, senha, img, nacionalidade, biografia, dataNascimento) {
    try {
      const r = await fetch("http://localhost:3000/autores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          login,
          senha,
          img,
          nacionalidade,
          biografia,
          data_nascimento: dataNascimento
        })
      });

      const data = await r.json();

      if (!r.ok) {
        console.error("Erro:", data.msg);
        return false;
      }

      console.log(data.msg);
      console.log("Autor criado:", data.autor);


      navigate("/usuario", {
        state: {
          "id":data.autor.id,
          "nome":data.autor.nome,
          "login":data.autor.login,  
          "senha":data.autor.senha,
          "img":data.autor.img, 
          "nacionalidade":data.autor.nacionalidade,
          "biografia":data.autor.biografia,
          "data_nascimento":data.autor.data_nascimento
        }
      });

      return true;

    } catch (error) {
      console.error("Erro ao conectar com o servidor:", error);
      return false;
    }
  }

  async function verificarAutor(id){
    try{
      const r = await fetch(`http://localhost:3000/autores/${localStorage.getItem("id")}`)

      const r2=await r.json()

      if (!r.ok){
        console.log("Erro: "+r2)
        return false
      }

      return r2.autor
    }catch(erro){
      console.log("Erro: "+erro)
      return false
    }
  }

  async function alterarBiografia(senha, id, login, biografia){
    try{
      const r = await fetch(`http://localhost:3000/autores/${id}/biografia`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha:senha,
          login:login,
          biografia:biografia
        })
      })

      const r2=await r.json()
      
      if (!r.ok){
        console.log("Erro: "+r2.msg)
        return false
      }

      console.log("Biografia alterada com sucesso")

      return true;

    }catch(erro){
      console.log("Bixou aqui ó: "+erro)
    }
  }



  async function cadastrarEditora(nome, cnpj, senha, telefone, email, site){
    try {
      const r = await fetch("http://localhost:3000/editoras", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          cnpj,
          senha,
          telefone,
          email,
          site,
        })
      });

      const data = await r.json();

      if (!r.ok) {
        console.error("Erro:", data.msg);
        return false;
      }

      console.log(data.msg);
      console.log("Editora criada:", data.editora);

      navigate("/editora",{
        state:{
          "nome": data.editora.nome,
          "cnpj":data.editora.cnpj,
          "email":data.editora.email,
          "id":data.editora.id,
          "site":  data.editora.site,
          "telefone": data.editora.telefone,
          "sehna":data.editora.senha
        }
      })

      return true;

    } catch (error) {
      console.error("Erro ao conectar com o servidor:", error);
      return false;
    }
  }


  async function loginEditora(cnpj, senha) {
    try {
      const r = await fetch("http://localhost:3000/editoras/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cnpj,
          senha
        }),
      });

      const r2 = await r.json();

      if (!r.ok) {
        console.log("Erro:", r2);
        return false;
      }

      console.log("Editora logada:", r2);

      navigate("/editora")

      return true

    } catch (error) {
      console.error("Erro ao conectar com o servidor:", error);
      return false;
    }
  }

  async function alterarTelefone(id, cnpj, senha, telefone){
    try{
      const t=await fetch(`http://localhost:3000/editoras/${id}/`)
      const t2=await t.json()

      if (t2.editora.senha!=senha){
        console.log("Senha incorreta")
        return false
      }else if (t2.editora.cnpj!=cnpj){
        console.log("CNPJ incorreto")
        return false
      }

      const r = await fetch(`http://localhost:3000/editoras/${id}/telefone`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha,
          cnpj,
          telefone
        })
      })

      const r2=await r.json()
      
      if (!r.ok){
        console.log("Erro: "+r2.msg)
        return false
      }

      console.log(r2.msg)

      return true;

    }catch(erro){
      console.log("Bixou aqui ó: "+erro)
    }
  }

  async function alterarSite(id, cnpj, senha, site){
    try{
      const t=await fetch(`http://localhost:3000/editoras/${id}/`)
      const t2=await t.json()

      if (t2.editora.senha!=senha){
        console.log("Senha incorreta")
        return false
      }else if (t2.editora.cnpj!=cnpj){
        console.log("CNPJ incorreto")
        return false
      }

      const r = await fetch(`http://localhost:3000/editoras/${id}/site`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha,
          cnpj,
          site
        })
      })

      const r2=await r.json()
      
      if (!r.ok){
        console.log("Erro: "+r2.msg)
        return false
      }

      console.log(r2.msg)

      return true;

    }catch(erro){
      console.log("Bixou aqui ó: "+erro)
    }
  }

  async function deletarEditora(id, cnpj, senha){
    try{
      const r = await fetch(`http://localhost:3000/editoras/${id}`)
      const j=await r.json()

      if (j.editora.senha!=senha){
        return console.log("Senha incorreta")
      }else if (j.editora.cnpj!=cnpj){
        return console.log("CNPJ incorreta")
      }
      
      const r2 = await fetch(`http://localhost:3000/editoras/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senha,
          cnpj
        }),
      });
      
      const r3 = await r2.json();

      if (!r2.ok) {
        console.log("Erro:", r2);
        return false;
      }

      console.log("Editora deletada com sucesso", r3);
      localStorage.setItem("editora", JSON.stringify(r3));

      return true

    }catch(error){
      console.log("Erro ao conectar com o servidor: "+error)
    }
  }

  return (
    <>
      <Routes>
        <Route element={<Cadastro encaminhar={b} cadastrar={cadastrar}></Cadastro>} path="/cadastro"></Route>
        <Route element={<Login encaminhar={a} login={loginUsuario}></Login>} path="/login"></Route>
        <Route element={<CadastroAutor encaminhar={d} cadastrar={cadastrarAutor}></CadastroAutor>} path="/cadastroAutor"></Route>
        <Route element={<Usuario senha={alterarSenha} img={alterarImg} delete={deletarUsuario} autor={verificarAutor} biografia={alterarBiografia} usuario={PegarUsuario}></Usuario>} path="/usuario"></Route>
        <Route element={<CadastroEditora encaminhar={g} cadastrar={cadastrarEditora}></CadastroEditora>} path="/cadastroEditora"></Route>
        <Route element={<LoginEditora encaminhar={h} login={loginEditora}></LoginEditora>} path={"/loginEditora"}></Route>
        <Route element={<Editora telefone={alterarTelefone} site={alterarSite} deletar={deletarEditora}></Editora>} path={"/editora"}></Route>
        <Route element={<ListaLivros />} path="/catalogo"></Route>
        <Route element={<Livro />} path="/livro/:id"></Route>
        <Route element={<AreaEmPreparacao titulo="Minha lista de favoritos" descricao="Aqui ficarão os livros que você salvar. A integração depende da rota de favoritos da API." />} path="/favoritos"></Route>
        <Route element={<AreaEmPreparacao titulo="Meu carrinho" descricao="Confira os livros escolhidos, quantidades e valores antes de finalizar sua compra. A integração depende das rotas de pedidos e itens do pedido." />} path="/carrinho"></Route>
        <Route element={<AreaEmPreparacao titulo="Hall de resenhas" descricao="Um espaço para consultar avaliações, notas e comentários publicados pelos leitores. A integração depende da rota de avaliações." />} path="/resenhas"></Route>
        <Route element={<AreaEmPreparacao titulo="Minha estante" descricao="Sua coleção pessoal de livros favoritos, adquiridos e que deseja ler. A integração depende das rotas de livros e favoritos." />} path="/minha-estante"></Route>
        <Route element={<AreaEmPreparacao titulo="Meus pedidos" descricao="Acompanhe seus pedidos, itens, pagamentos e andamento das compras. A integração depende das rotas de pedidos e pagamentos." />} path="/pedidos"></Route>
        <Route element={<AreaEmPreparacao titulo="Detalhes do pedido" descricao="Consulte os itens, valores, status e informações de pagamento de um pedido. A integração depende da rota de consulta de pedido por ID." />} path="/pedido/:id"></Route>
        <Route element={<AreaEmPreparacao titulo="Finalizar compra" descricao="Revise os itens do carrinho, informe os dados necessários e escolha a forma de pagamento. A integração depende das rotas de pedidos e pagamentos." />} path="/checkout"></Route>
        <Route element={<AreaEmPreparacao titulo="Pagamento" descricao="Esta etapa permitirá selecionar e acompanhar o pagamento de um pedido. A integração depende da rota de pagamentos." />} path="/pagamento/:id"></Route>
        <Route element={<AreaEmPreparacao titulo="Solicitar publicação de livro" descricao="Autores poderão enviar uma solicitação de publicação para análise de uma editora. A integração depende da rota de solicitações." />} path="/solicitacoes"></Route>
        <Route element={<AreaEmPreparacao titulo="Área do autor" descricao="Gerencie seu perfil de autor, biografia e solicitações de publicação. Algumas ações já possuem rotas no backend; outras aguardam implementação." />} path="/painel-autor"></Route>
        <Route element={<AreaEmPreparacao titulo="Área da editora" descricao="Gerencie os dados da editora, acompanhe solicitações e organize seu catálogo. As funcionalidades de catálogo e solicitações aguardam integração." />} path="/painel-editora"></Route>
        <Route element={<AreaEmPreparacao titulo="Autores" descricao="Conheça os autores cadastrados na Livraria FESO. A listagem pública será conectada quando houver uma rota de consulta apropriada." />} path="/autores"></Route>
        <Route element={<AreaEmPreparacao titulo="Perfil do autor" descricao="Consulte biografia, publicações e informações do autor selecionado. A integração depende de uma rota pública de consulta por ID." />} path="/autor/:id"></Route>
        <Route element={<AreaEmPreparacao titulo="Editoras" descricao="Consulte as editoras participantes e conheça seus catálogos. A listagem já poderá aproveitar a rota GET /editoras/ existente." />} path="/editoras"></Route>
        <Route element={<AreaEmPreparacao titulo="Perfil da editora" descricao="Consulte os dados e o catálogo da editora selecionada. A integração depende da associação entre editora e livros." />} path="/editora/:id"></Route>
        <Route element={<AreaEmPreparacao titulo="Avaliações do livro" descricao="Consulte as notas e comentários publicados para este livro. A integração depende das rotas de avaliações." />} path="/livro/:id/resenhas"></Route>
        <Route element={<AreaEmPreparacao titulo="Escrever uma resenha" descricao="Avalie o livro e compartilhe sua opinião com a comunidade. A integração depende da rota de criação de avaliações e da autenticação." />} path="/livro/:id/avaliar"></Route>
        <Route element={<AreaEmPreparacao titulo="Gêneros literários" descricao="Explore o catálogo por gênero e encontre leituras que combinam com você." />} path="/generos"></Route>
        <Route element={<AreaEmPreparacao titulo="Sobre a Livraria FESO" descricao="Um espaço dedicado a aproximar leitores, autores e editoras." />} path="/sobre"></Route>
        <Route element={<AreaEmPreparacao titulo="Contato e ajuda" descricao="Em breve, você encontrará aqui os canais de atendimento e respostas às dúvidas mais comuns." />} path="/contato"></Route>
        <Route element={<AreaEmPreparacao titulo="Política de privacidade" descricao="Esta página apresentará como os dados da conta serão tratados pela plataforma." />} path="/privacidade"></Route>
        <Route element={<AreaEmPreparacao titulo="Termos de uso" descricao="Esta página apresentará as condições de utilização da Livraria FESO." />} path="/termos"></Route>

        <Route path="*" element={<Home encaminhar={c} encaminhar2={e} encaminhar3={f}></Home>}></Route>
      </Routes>
    </>
  )
}

export default App
