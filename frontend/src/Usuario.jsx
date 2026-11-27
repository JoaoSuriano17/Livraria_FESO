import { useNavigate } from "react-router";
import "./Usuario.css"
import { useState, useEffect } from "react";

function Usuario(props){
     const [senha_atual, setSenha_atual]=useState("")
     const [senha_nova, setSenha_nova]=useState("")

     const [senha, setSenha]=useState("")
     const [img, setImg]=useState("")

     const [senha2, setSenha2]=useState("")

     const [senha3, setSenha3]=useState("")
     const [login, setLogin]=useState("")
     const [biografia, setBiografia]=useState("")

     const navigate=useNavigate()


     async function alterarSenha(e){
        e.preventDefault()
        const r=await props.senha(senha_atual, senha_nova, location.state.id)
        console.log(r)
     }

     async function alterarImg(e){
        e.preventDefault()
        const r=await props.img(senha, img, location.state.id)
        console.log(r)

        if(r==true){
            navigate("/usuario")
        }
     }

     async function deletar(e){
        e.preventDefault()
        const r=await props.delete(senha2, location.state.id)
        console.log(r)

        if(r==true){
            navigate("/cadastro")
        }
     }

     async function alterarBiografia(e){
        e.preventDefault()
        const r=await props.biografia(senha3, location.state.id, login, biografia)
        console.log(r)

        if(r==true){
            navigate("/usuario")
        }
     }


     const [usuario, setUsuario]=useState(false)
     const [autor, setAutor]=useState(false)
     useEffect(() => {
         async function criar(){
            setUsuario(await props.usuario(localStorage.getItem('id')))
            setAutor(await props.autor())
        }

        criar()
    }, []);
        

    return(
        <>
            <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEccpDE59tHHXH7jTm9J6KqozYxI1RpDiiREd00cC7mA&s=10"} className="imagemUsuario" />
            <p>Olá {usuario.nome} {autor && "grande autor"}</p>
            {autor ? <>
                <p>Biografia: {autor && location.state.biografia}</p>
                <h2>Alterar biografia</h2>
                <form onSubmit={alterarBiografia}>
                    <input id="senha" type="text" name="senha" placeholder="Senha" value={senha3} onChange={(e) => setSenha3(e.target.value)} required autoComplete="password"/><br></br><br></br>
                    <input id="login" type="text" name="login" value={login} placeholder="Login" onChange={(e) => setLogin(e.target.value)} required autoComplete="login"/><br></br><br></br>
                    <textarea id="biografia" type="text" name="biografia" value={biografia} placeholder="Biografia" onChange={(e) => setBiografia(e.target.value)} required autoComplete="biografia"/><br></br><br></br>
                    <button>Enviar</button>
                </form>
            </> : ""}

            <hr></hr>
            <h2>Alterar senha</h2>
            <form onSubmit={alterarSenha}>
                <input id="senha_atual" type="text" name="senha_atual" placeholder="Senha atual" value={senha_atual} onChange={(e) => setSenha_atual(e.target.value)} required autoComplete="password"/><br></br><br></br>
                <input id="senha_nova" type="text" name="senha_nova" value={senha_nova} placeholder="Senha antiga" onChange={(e) => setSenha_nova(e.target.value)} required autoComplete="new_password"/><br></br><br></br>
                <button>Enviar</button>
            </form>

            <hr></hr>
            <h2>Alterar imagem</h2>
            <form onSubmit={alterarImg}>
                <input id="senha" type="text" name="senha" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required autoComplete="password"/><br></br><br></br>
                <input id="img" type="url" name="img" value={img} placeholder="URL da nova imagem" onChange={(e) => setImg(e.target.value)} required autoComplete="img"/><br></br><br></br>
                <button>Enviar</button>
            </form>

            <hr></hr>
            <h2>Desativar usuário</h2>
            <form onSubmit={deletar}>
                <input id="senha" type="text" name="senha" placeholder="Senha" value={senha2} onChange={(e) => setSenha2(e.target.value)} required autoComplete="password"/><br></br><br></br>
                <button>Enviar</button>
            </form>
        </>
    )
}

export default Usuario