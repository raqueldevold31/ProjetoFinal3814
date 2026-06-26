# Meu Mundo Visual Séries e Filmes

Aplicação para web simples com a função de gerir uma lista de séries e filmes. O utilizador pode criar, listar, editar, marcar como visto/não visto e apagar títulos.

## Tecnologias usadas

- HTML
- CSS
- JavaScript
- Node.js
- Express
- MySQL
- mysql2
- dotenv
- cors
- nodemon

## Estrutura do projeto

```txt
meu-mundo-visual-series-filmes/
  frontend/
    index.html
    styles.css
    app.js
  server.js
  package.json
  package-lock.json
  .env.example
  .gitignore
  README.md
  database.sql
```

## Como criar/importar a base de dados

1. Abrir o MySQL Workbench.
2. Ir a `Server > Data Import`.
3. Escolher `Import from Self-Contained File`.
4. Selecionar o ficheiro `database.sql`.
5. Clicar em `Start Import`.

Também é possível importar pelo terminal:

```bash
mysql -u root -p < database.sql
```

A base de dados criada chama-se:

```txt
series_filmes_db
```

A tabela principal chama-se:

```txt
titulos
```

## Como configurar o ambiente

Criar uma cópia do ficheiro `.env.example` com o nome `.env`:

```bash
cp .env.example .env
```

Depois editar o `.env` com os dados do MySQL do computador:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=a_sua_password
DB_NAME=series_filmes_db
```

## Como instalar dependências

```bash
npm install
```

## Como correr o projeto

Em modo desenvolvimento:

```bash
npm run dev
```

Ou em modo normal:

```bash
npm start
```

Depois abrir no navegador:

```txt
http://localhost:3000
```

## Rotas da API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/estado` | Verifica se a API e a base de dados estão funcionando |
| GET | `/api/titulos` | Lista todos os títulos |
| GET | `/api/titulos/:id` | Procura um título pelo id |
| POST | `/api/titulos` | Cria um novo título |
| PUT | `/api/titulos/:id` | Atualiza um título existente |
| PATCH | `/api/titulos/:id/visto` | Altera o estado visto/não visto |
| DELETE | `/api/titulos/:id` | Apaga um título |

## Exemplo de JSON para criar um título

```json
{
  "nome": "Breaking Bad",
  "tipo": "Série",
  "genero": "Drama",
  "ano": 2008,
  "nota": 9.8,
  "visto": true
}
```

## Validações usadas

O backend valida:

- nome obrigatório;
- tipo obrigatório, aceitando apenas `Filme` ou `Série`;
- género obrigatório;
- ano válido;
- nota entre 0 e 10.

Quando os dados são inválidos, a API responde com código HTTP `400`.



## Dados de exemplo

O ficheiro `database.sql` já vem com vários títulos cadastrados, incluindo Marvel/Vingadores, Harry Potter, Senhor dos Anéis, Star Wars e algumas séries conhecidas como Friends, How I Met Your Mother, Gilmore Girls, The O.C., Gossip Girl, iZombie e Veronica Mars.
