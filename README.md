# Sistema de Produtos para Pequeno E-commerce

## Descrição da aplicação

Este projeto foi desenvolvido para a disciplina de Cloud Computing, com o objetivo de criar uma aplicação multicontainer utilizando Docker e Docker Compose.

A aplicação consiste em um sistema simples de gerenciamento de produtos para um pequeno e-commerce. Por meio da interface web, é possível cadastrar produtos informando nome, descrição, preço e quantidade em estoque. Também é possível consultar os produtos cadastrados, que são armazenados em um banco de dados PostgreSQL.

## Funcionalidades

- Cadastro de produtos;
- Consulta/listagem de produtos cadastrados;
- Armazenamento das informações em banco PostgreSQL;
- Comunicação entre aplicação e banco de dados em containers separados;
- Persistência dos dados por meio de volume Docker.

## Tecnologias utilizadas

- Node.js;
- Express;
- HTML;
- CSS;
- JavaScript;
- PostgreSQL;
- Docker;
- Docker Compose.

## Arquitetura utilizada

A solução utiliza uma arquitetura multicontainer, composta por dois serviços principais:

| Serviço | Tecnologia | Função |
|---|---|---|
| app | Node.js + Express | Executa a aplicação web e disponibiliza as rotas de cadastro e consulta |
| db | PostgreSQL | Armazena os produtos cadastrados |

A aplicação e o banco de dados são executados em containers separados.

A comunicação entre os containers ocorre por meio de uma rede Docker criada automaticamente pelo Docker Compose.

O banco de dados utiliza um volume Docker para manter os dados persistidos. Dessa forma, os produtos cadastrados continuam salvos mesmo após parar e iniciar novamente os containers.

## Estrutura do projeto

```text
ecommerce-docker/
├── app/
│   ├── public/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── src/
│   │   ├── db.js
│   │   └── server.js
│   └── package.json
├── evidencias/
├── .env
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Portas utilizadas

| Serviço | Porta no host | Porta no container |
|---|---:|---:|
| Aplicação web | 3000 | 3000 |
| PostgreSQL | 5432 | 5432 |

A aplicação pode ser acessada pelo navegador em:

```text
http://localhost:3000
```

## Variáveis de ambiente

As variáveis de ambiente utilizadas pelo projeto estão no arquivo `.env`.

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=ecommerce_db

DB_HOST=db
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=ecommerce_db

APP_PORT=3000
```

Essas variáveis configuram o banco PostgreSQL e permitem que a aplicação se conecte ao container do banco de dados.

O valor `DB_HOST=db` é utilizado porque `db` é o nome do serviço do banco dentro do arquivo `docker-compose.yml`.

## Instruções de execução

### Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- Docker;
- Docker Compose.

### 1. Clonar o repositório

```bash
git clone https://github.com/viniciusminas/ecommerce-docker.git
```

```bash
cd ecommerce-docker
```

### 2. Iniciar a aplicação com Docker Compose

```bash
docker compose up --build
```

Esse comando irá:

- construir a imagem da aplicação;
- baixar a imagem do PostgreSQL, caso ainda não exista localmente;
- criar a rede Docker;
- criar o volume do banco de dados;
- iniciar o container da aplicação;
- iniciar o container do banco de dados;
- conectar a aplicação ao banco PostgreSQL.

### 3. Acessar a aplicação

Após a inicialização dos containers, acessar no navegador:

```text
http://localhost:3000
```

Na tela da aplicação, é possível cadastrar produtos e consultar os produtos cadastrados.

## Comandos necessários

### Subir os containers

```bash
docker compose up --build
```

### Verificar os containers em execução

```bash
docker compose ps
```

### Parar os containers

```bash
docker compose down
```

### Subir novamente os containers

```bash
docker compose up
```

### Listar imagens Docker

```bash
docker images
```

### Listar volumes Docker

```bash
docker volume ls
```

### Ver logs da aplicação

```bash
docker compose logs app
```

## Docker Compose

O arquivo `docker-compose.yml` é responsável por orquestrar os containers da aplicação e do banco de dados.

Ele realiza as seguintes configurações:

- inicia o container da aplicação;
- inicia o container do banco PostgreSQL;
- configura as variáveis de ambiente;
- cria a rede Docker utilizada pelos containers;
- configura o volume para persistência dos dados;
- expõe a aplicação na porta 3000;
- expõe o banco PostgreSQL na porta 5432.

## Persistência dos dados

O banco de dados utiliza o volume Docker `ecommerce_db_data`.

Esse volume permite que os dados cadastrados permaneçam salvos mesmo após a parada dos containers.

Para validar a persistência, pode-se executar:

```bash
docker compose down
```

Depois, iniciar novamente:

```bash
docker compose up
```

Ao acessar novamente a aplicação em `http://localhost:3000`, os produtos cadastrados anteriormente continuarão disponíveis.

Atenção: o comando abaixo remove também os volumes e apaga os dados persistidos:

```bash
docker compose down -v
```

## DockerHub

A imagem da aplicação foi publicada no DockerHub no repositório:

```text
vminas/ecommerce-docker-app
```

Para baixar a imagem publicada, pode ser utilizado o comando:

```bash
docker pull vminas/ecommerce-docker-app:latest
```

Também é possível verificar a imagem publicada no DockerHub pelo repositório público do usuário `vminas`.

## Evidências

A pasta `evidencias/` contém prints das etapas solicitadas no trabalho:

- aplicação funcionando localmente;
- execução do Docker Compose;
- containers em execução;
- imagens Docker criadas;
- volume Docker criado;
- persistência dos dados após reinicialização;
- comunicação entre aplicação e banco de dados;
- login no DockerHub;
- tag da imagem;
- push da imagem para o DockerHub;
- página pública da imagem no DockerHub.

## Observações finais

O projeto foi desenvolvido com foco em conteinerização, comunicação entre múltiplos containers, persistência de dados com volumes e reprodutibilidade da solução por meio do Docker Compose.

A execução principal do projeto deve ser realizada com:

```bash
docker compose up --build
```
