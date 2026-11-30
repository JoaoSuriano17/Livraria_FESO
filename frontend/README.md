# Livraria FESO — Frontend

Frontend React + Vite integrado ao backend Livraria FESO (Express/PostgreSQL), mantendo o tema escuro/violeta da interface original.

## Executar

1. Certifique-se de que o backend está em execução em `http://localhost:3000`.
2. Instale as dependências (o comando também sincroniza `package-lock.json` com Sonner):

   ```bash
   npm install
   ```
3. Inicie o Vite:

   ```bash
   npm run dev
   ```
4. Abra o endereço indicado pelo Vite, normalmente `http://localhost:5173`.

A URL da API pode ser alterada pelo arquivo `.env`:

```env
VITE_API_URL=http://localhost:3000
```

## Toasts

As notificações são feitas com **Sonner**, com o `Toaster` no canto inferior direito. Erros da API, sucesso de ações e avisos de autenticação aparecem como toast; não são usados `alert()`.

## Login

Na página Entrar, selecione o tipo de conta:

- Leitor/Escritor — `tipo: usuario` (escritores são reconhecidos automaticamente pelo backend)
- Editora — `tipo: editora`, autenticação pelo e-mail
- Administrador — `tipo: administrador`

## Fluxos implementados

- Cadastro de leitor e escritor, login por sessão/cookie e logout.
- Catálogo público com busca, filtros por gênero e ordenação.
- Detalhe do livro, avaliações e envio de avaliação (leitor/escritor).
- Favoritos e carrinho (leitor/escritor), ajuste de quantidades e checkout.
- Lista e detalhe de pedidos.
- Perfil e atualização de dados do leitor/escritor.
- Solicitação de publicação por escritores.
- Painel da editora para aprovação/recusa de solicitações, encaminhamento ao administrador e catálogo da editora.
- Painel administrador com métricas e cadastro de livro a partir de solicitação aprovada.
- Listagem pública de escritores, editoras e gêneros.


## Observação de instalação

A instalação de Sonner não pôde ser concluída no ambiente de edição devido ao timeout de rede. O pacote foi incluído em `package.json`; ao executar `npm install` localmente, o npm instalará Sonner e atualizará o lockfile. Se a instalação não conseguir acessar o registry, rode novamente quando a rede estiver disponível.

## Configuração corrigida

O padrão agora é `VITE_API_URL=/api`, com proxy do Vite para `API_PROXY_TARGET=http://localhost:3000`. Use essa configuração também ao executar o preview local. Consulte `../CORRECOES.md` para diagnóstico e checklist. Testes unitários do cliente HTTP: `node --test tests/api.test.mjs`.
