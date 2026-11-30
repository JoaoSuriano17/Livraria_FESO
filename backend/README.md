# Livraria API (Express + PostgreSQL)

API de catálogo, perfil escritor, editoras, solicitações de publicação, avaliações, favoritos, carrinho e pedidos. A autenticação é baseada em sessão/cookie (sem JWT). Senhas são armazenadas usando bcrypt.

## Rodar com Docker
1. Copie `.env.example` para `.env` (valores locais de exemplo).
2. `docker compose up --build`
3. API: `http://localhost:3000` · documentação: `http://localhost:3000/` · Pgweb: `http://localhost:8081`

O `init.sql` é aplicado apenas na primeira inicialização do volume Postgres. Para reinicializar o banco de demonstração, use `docker compose down -v` (apaga os dados persistidos!) e depois `docker compose up --build`.

## Criar administrador inicial
Depois do serviço estar em execução: `docker compose exec node npm run criar-admin`. O script pede nome, login, e-mail e senha e grava bcrypt. Não existe endpoint público para criar administradores.

## Sessão
Login `POST /auth/login` com `{ "login":"...", "senha":"...", "tipo":"usuario|editora|administrador" }`. Usuários escritor entram usando tipo `usuario` e recebem o perfil `autor`. Sessão retorna `principal`. Requisições autenticadas devem enviar cookie: `fetch(url,{credentials:'include'})`. Logout: `POST /auth/logout`. `GET /auth/me` recupera a sessão.

> O armazenamento de sessão padrão do express-session (MemoryStore) é adequado apenas para apresentação/desenvolvimento, não para produção. Para publicar, use store persistente (Postgres/Redis), HTTPS e segredo forte via `SESSION_SECRET`.

## Perfis / regras
- `usuario`: cadastro, avaliações, favoritos, carrinho, compras, perfil.
- `autor`: cadastro de escritor, solicita livro para editora, acompanha solicitações. Escritor é uma extensão de usuário e pode usar as funcionalidades de usuário.
- `editora`: login por e-mail; avalia solicitações, administra seu catálogo e perfil.
- `administrador`: gerencia usuários, editoras, gêneros, livros, dashboard e status de pedidos.
- Catálogo, gênero, autor e editora são públicos. A avaliação só pode ser criada/alterada/excluída por usuário autenticado (administrador e editora não podem avaliar).

## Principais endpoints
A documentação completa, com payloads e permissões, é servida em `/`.
- Auth: `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`
- Usuários: `POST /usuarios`, `GET /usuarios/me`, `PATCH /usuarios/me`, `GET /usuarios/:id`, `GET/PATCH /usuarios` (admin)
- Escritores: `POST /autores`, `GET /autores`, `GET /autores/:id`, `PATCH /autores/me`
- Editoras: `GET /editoras`, `GET /editoras/:id`, `POST /editoras` (admin), `PATCH /editoras/me`, `GET /editoras/me/livros`
- Catálogo: `GET /livros`, `GET /livros/:id`, `POST/PATCH/DELETE /livros` (permissões detalhadas na documentação)
- Gêneros: `GET /generos`, `POST /generos`, `PATCH /generos/:id`
- Editorial: `POST/GET /solicitacoes`, `PATCH /solicitacoes/:id`, `PATCH /solicitacoes/:id/administrador`, `GET /admin/solicitacoes-aprovadas`
- Avaliações: `GET /avaliacoes/livro/:idLivro`, `POST /avaliacoes`, `PUT/DELETE /avaliacoes/:id`
- Favoritos: `GET /favoritos`, `POST/DELETE /favoritos/:idLivro`
- Carrinho: `GET /carrinho`, `POST/PUT/DELETE /carrinho/:idLivro`, `DELETE /carrinho`
- Pedidos: `POST /compras`, `GET /compras`, `GET /compras/:id`, `PATCH /admin/pedidos/:id/status`
- Imagens: `GET/POST /arquivo`, `GET /arquivo/:id`

Pagamento é simulado, sem gateway. Checkout cria pedido e pagamento pendente, controla estoque em transação, e esvazia carrinho.


## Base de dados de demonstração

O arquivo `seed.sql` adiciona dados fictícios de demonstração, sem alterar a entidade `genero`.

- 1 administrador
- 18 contas de usuário (8 escritores)
- 5 editoras
- 42 livros
- Gêneros adicionais (preservando os existentes)
- 30 avaliações
- Favoritos, carrinhos, solicitações editoriais e pedidos com itens e pagamentos

Em um banco novo, o `docker compose up --build` executa `01-init.sql` e depois `02-seed.sql` automaticamente.
Para carregar em um banco existente, execute `docker compose exec -T database psql -U usuario -d bancodados < seed.sql`.

**Credenciais de demonstração:** senha comum para as contas: `Livraria123!`.

Administrador: `admin_demo` / `admin@livraria.demo`

Contas de usuário: `isabela_freire`, `joao_pedro`, `larissa_costa`, `marcos_vieira`, `natalia_ribeiro`, `otavio_mendes`, `paula_ferreira`, `rafael_santos`, `sofia_almeida`, `thiago_oliveira` (e escritoras/escritores `ana_martins`, `bruno_carvalho`, `camila_rocha`, `daniel_nogueira`, `eduarda_lima`, `felipe_azevedo`, `gabriela_souza`, `henrique_melo`).

Editoras: Aurora Editorial (`contato@aurora.demo`), Horizonte Livros (`contato@horizonte.demo`), Papiro & Letras (`contato@papiro.demo`), Estação Literária (`contato@estacao.demo`), Norte Cultural (`contato@norte.demo`).

Todos os hashes de senha são gerados pelo PostgreSQL usando `pgcrypto` e `crypt(..., gen_salt('bf', 12))`, formato bcrypt. Os registros são inseridos com verificações para evitar duplicações na execução repetida.

## Resenhas públicas

`GET /avaliacoes?pagina=1&limite=12` lista avaliações recentes de livros ativos, com título, nota, comentário, data e nome público do leitor. `GET /avaliacoes/livro/:idLivro` permanece disponível para detalhes do livro.
