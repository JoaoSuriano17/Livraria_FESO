-- Livraria: banco PostgreSQL (execute em banco limpo)
CREATE TABLE arquivo_imagem (
 id SERIAL PRIMARY KEY, nome_original VARCHAR(255) NOT NULL, tipo_mime VARCHAR(100) NOT NULL,
 tamanho_bytes BIGINT NOT NULL CHECK(tamanho_bytes >= 0), conteudo BYTEA NOT NULL
);
CREATE TABLE usuario (
 id SERIAL PRIMARY KEY, nome VARCHAR(180) NOT NULL, login VARCHAR(100) UNIQUE NOT NULL,
 email VARCHAR(255) UNIQUE, senha VARCHAR(60) NOT NULL,
 ativo BOOLEAN NOT NULL DEFAULT TRUE, img INT REFERENCES arquivo_imagem(id) ON DELETE SET NULL,
 criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);
CREATE TABLE administrador (
 id SERIAL PRIMARY KEY, idUsuario INT UNIQUE NOT NULL REFERENCES usuario(id) ON DELETE CASCADE
);
CREATE TABLE autor (
 id SERIAL PRIMARY KEY, idUsuario INT UNIQUE NOT NULL REFERENCES usuario(id) ON DELETE CASCADE,
 biografia TEXT NOT NULL DEFAULT '', data_nascimento DATE, nacionalidade VARCHAR(100)
);
CREATE TABLE editora (
 id SERIAL PRIMARY KEY, cnpj VARCHAR(18) UNIQUE NOT NULL, nome VARCHAR(150) UNIQUE NOT NULL,
 senha VARCHAR(60) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, img INT REFERENCES arquivo_imagem(id) ON DELETE SET NULL,
 ativo BOOLEAN NOT NULL DEFAULT TRUE, descricao TEXT, criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);
-- Entidade genero preservada como entidade independente.
CREATE TABLE genero (
 id SERIAL PRIMARY KEY, nome VARCHAR(100) NOT NULL UNIQUE, descricao VARCHAR(255), ativo BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE solicitacao_livro (
 id SERIAL PRIMARY KEY, idAutor INT NOT NULL REFERENCES autor(id) ON DELETE CASCADE,
 idEditora INT NOT NULL REFERENCES editora(id), titulo VARCHAR(180) NOT NULL,
 classificacao VARCHAR(10), volume INT NOT NULL DEFAULT 1 CHECK(volume > 0),
 data_publicacao INT NOT NULL, qtde_paginas INT NOT NULL CHECK(qtde_paginas > 0),
 preco NUMERIC(10,2) NOT NULL CHECK(preco >= 0), sinopse TEXT, tamanho VARCHAR(20),
 status VARCHAR(20) NOT NULL DEFAULT 'PENDENTE' CHECK(status IN ('PENDENTE','APROVADA','RECUSADA')),
 observacao TEXT, criado_em TIMESTAMP NOT NULL DEFAULT NOW(), atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
);
CREATE TABLE livro (
 id SERIAL PRIMARY KEY, idSolicitacao INT UNIQUE REFERENCES solicitacao_livro(id),
 idAutor INT NOT NULL REFERENCES autor(id), idEditora INT NOT NULL REFERENCES editora(id),
 titulo VARCHAR(180) NOT NULL, classificacao VARCHAR(10), volume INT NOT NULL DEFAULT 1 CHECK(volume > 0),
 data_publicacao INT NOT NULL, qtde_paginas INT NOT NULL CHECK(qtde_paginas > 0),
 estoque INT NOT NULL DEFAULT 0 CHECK(estoque >= 0), preco NUMERIC(10,2) NOT NULL CHECK(preco >= 0),
 sinopse TEXT, tamanho VARCHAR(20), capa INT REFERENCES arquivo_imagem(id) ON DELETE SET NULL,
 ativo BOOLEAN NOT NULL DEFAULT TRUE, criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);
CREATE TABLE livro_genero (
 idLivro INT NOT NULL REFERENCES livro(id) ON DELETE CASCADE,
 idGenero INT NOT NULL REFERENCES genero(id), PRIMARY KEY(idLivro,idGenero)
);
CREATE TABLE avaliacao (
 id SERIAL PRIMARY KEY, idUsuario INT NOT NULL REFERENCES usuario(id) ON DELETE CASCADE,
 idLivro INT NOT NULL REFERENCES livro(id) ON DELETE CASCADE,
 nota INT NOT NULL CHECK(nota BETWEEN 1 AND 5), comentario VARCHAR(1000),
 data_avaliacao TIMESTAMP NOT NULL DEFAULT NOW(), UNIQUE(idUsuario,idLivro)
);
CREATE TABLE favorito (
 idUsuario INT NOT NULL REFERENCES usuario(id) ON DELETE CASCADE,
 idLivro INT NOT NULL REFERENCES livro(id) ON DELETE CASCADE,
 criado_em TIMESTAMP NOT NULL DEFAULT NOW(), PRIMARY KEY(idUsuario,idLivro)
);
CREATE TABLE carrinho_item (
 idUsuario INT NOT NULL REFERENCES usuario(id) ON DELETE CASCADE,
 idLivro INT NOT NULL REFERENCES livro(id) ON DELETE CASCADE,
 quantidade INT NOT NULL DEFAULT 1 CHECK(quantidade > 0),
 atualizado_em TIMESTAMP NOT NULL DEFAULT NOW(), PRIMARY KEY(idUsuario,idLivro)
);
CREATE TABLE pedido (
 id SERIAL PRIMARY KEY, idUsuario INT NOT NULL REFERENCES usuario(id),
 logradouro VARCHAR(200) NOT NULL, cidade VARCHAR(120) NOT NULL, estado VARCHAR(100) NOT NULL, cep VARCHAR(20) NOT NULL,
 data_pedido TIMESTAMP NOT NULL DEFAULT NOW(), status VARCHAR(25) NOT NULL DEFAULT 'PENDENTE'
 CHECK(status IN ('PENDENTE','PAGO','ENVIADO','ENTREGUE','CANCELADO')),
 valor_total NUMERIC(10,2) NOT NULL CHECK(valor_total >= 0), frete NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK(frete >= 0)
);
CREATE TABLE item_pedido (
 id SERIAL PRIMARY KEY, idPedido INT NOT NULL REFERENCES pedido(id) ON DELETE CASCADE,
 idLivro INT NOT NULL REFERENCES livro(id), quantidade INT NOT NULL CHECK(quantidade > 0),
 preco_unitario NUMERIC(10,2) NOT NULL CHECK(preco_unitario >= 0)
);
CREATE TABLE pagamento (
 id SERIAL PRIMARY KEY, idPedido INT NOT NULL REFERENCES pedido(id) ON DELETE CASCADE,
 metodo VARCHAR(30) NOT NULL, status VARCHAR(30) NOT NULL DEFAULT 'PENDENTE',
 valor NUMERIC(10,2) NOT NULL CHECK(valor >= 0), data_pagamento TIMESTAMP
);
-- Gêneros iniciais
INSERT INTO genero(nome,descricao) VALUES
 ('Romance','Narrativas centradas em relações humanas e afetivas.'),('Fantasia','Elementos mágicos ou sobrenaturais.'),
 ('Suspense','Mistério, tensão e expectativa.'),('Ficção Científica','Ciência, tecnologia e futuros possíveis.'),
 ('Desenvolvimento Pessoal','Conteúdo voltado a reflexão e crescimento pessoal.')
ON CONFLICT(nome) DO NOTHING;
