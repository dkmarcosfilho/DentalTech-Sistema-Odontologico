
# Manual Técnico — DentalTech

## 1. Introdução

Este documento apresenta as informações técnicas necessárias para compreender, instalar, configurar e executar o sistema DentalTech.

O manual é destinado aos desenvolvedores e responsáveis pela instalação e manutenção da aplicação.

## 2. Visão geral do sistema

O DentalTech é uma aplicação web desenvolvida utilizando o framework Django, com o objetivo de auxiliar no gerenciamento das atividades de um consultório odontológico.

O sistema reúne funcionalidades administrativas e clínicas, permitindo o gerenciamento de pacientes, dentistas, agendamentos, atendimentos e informações relacionadas ao histórico dos pacientes.

## 3. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Python | Linguagem de programação |
| Django | Framework de desenvolvimento web |
| HTML | Estrutura das páginas |
| CSS | Estilização da interface |
| JavaScript | Interatividade no navegador |
| PostgreSQL | Banco de dados no ambiente Docker |
| SQLite | Alternativa de banco no desenvolvimento |
| Docker | Conteinerização da aplicação |
| Nginx | Proxy reverso e servidor de arquivos estáticos |
| Gunicorn | Servidor WSGI da aplicação |
| Git e GitHub | Controle de versão e hospedagem do código |

## 4. Requisitos para execução

### 4.1. Execução com Docker

Para executar a aplicação utilizando Docker, são necessários:

- Docker Engine ou Docker Desktop;
- Docker Compose;
- Git;
- Conexão com a internet para baixar imagens e dependências;
- Porta 80 disponível no computador, salvo alteração da configuração.

### 4.2. Execução local

Para execução sem Docker, são necessários:

- Python compatível com as dependências do projeto;
- Pip;
- Ambiente virtual Python;
- Git.

Consulte o arquivo `requirements.txt` para verificar as dependências da aplicação.

## 5. Estrutura do projeto

A estrutura principal do projeto está organizada da seguinte maneira:

```text
DentalTech-Sistema-Odontologico/
│
├── DentalTech/
│   ├── migrations/
│   ├── static/
│   ├── models.py
│   ├── forms.py
│   ├── permissoes.py
│   ├── views.py
│   ├── views_clinico.py
│   └── views_gestao.py
│
├── config/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── templates/
│
├── nginx/
│   └── nginx.conf
│
├── Dockerfile
├── docker-compose.yml
├── entrypoint.sh
├── requirements.txt
├── requirements-prod.txt
├── .env.example
├── manage.py
└── README.md
```

### 5.1. Diretório DentalTech

Contém os principais componentes da aplicação, incluindo modelos, formulários, regras de permissão, visualizações e migrações.

### 5.2. Diretório config

Armazena as configurações gerais do projeto Django, incluindo configurações da aplicação, rotas e integração WSGI.

### 5.3. Diretório templates

Contém os arquivos HTML utilizados para renderizar as páginas do sistema.

### 5.4. Diretório nginx

Armazena a configuração do Nginx, responsável pelo encaminhamento das requisições e disponibilização de arquivos estáticos e de mídia.

## 6. Arquitetura da aplicação

No ambiente Docker, a aplicação utiliza três serviços principais:

- **db:** responsável pelo armazenamento dos dados utilizando PostgreSQL.
- **web:** responsável pela execução da aplicação Django através do Gunicorn.
- **nginx:** responsável por receber as requisições HTTP e encaminhá-las para a aplicação.

Os serviços são conectados por uma rede interna do Docker.

Os dados são armazenados em volumes persistentes, permitindo que permaneçam disponíveis mesmo após a parada dos containers.

Consulte [Arquitetura do Sistema](arquitetura.md) para obter mais detalhes.

## 7. Banco de dados

O sistema utiliza PostgreSQL no ambiente Docker.

A configuração é realizada por meio das variáveis de ambiente definidas no arquivo `.env`.

No ambiente local, quando a configuração seleciona o mecanismo SQLite, os dados são armazenados no arquivo `db.sqlite3`.

As alterações na estrutura do banco são controladas por migrações Django.

Para aplicar as migrações:

```bash
python manage.py migrate
```

## 8. Perfis e permissões

O sistema possui controle de acesso conforme o perfil do usuário.

### Administrador

Possui permissões administrativas para gerenciar usuários, profissionais, pacientes, configurações e demais recursos autorizados.

### Dentista

Possui acesso restrito às informações relacionadas à sua atuação profissional, respeitando as regras de autorização implementadas no sistema.

As permissões devem ser verificadas nas regras de acesso da aplicação antes de qualquer alteração.

## 9. Inicialização do sistema

Para iniciar a aplicação utilizando Docker:

```bash
docker compose up -d
```

Para verificar os serviços:

```bash
docker compose ps
```

Para consultar os registros de execução:

```bash
docker compose logs -f
```

Para encerrar os serviços:

```bash
docker compose down
```

## 10. Segurança

Algumas medidas importantes para a execução do sistema:

- Manter as credenciais fora do repositório;
- Utilizar variáveis de ambiente;
- Manter `DEBUG=False` em ambientes publicados;
- Configurar corretamente `ALLOWED_HOSTS`;
- Utilizar senhas fortes;
- Restringir o acesso ao banco de dados;
- Realizar backups periódicos;
- Não utilizar dados reais de pacientes em ambientes de demonstração.

## 11. Documentação complementar

- [Instalação e configuração](instalacao.md)
- [Arquitetura da aplicação](arquitetura.md)

## 12. Considerações finais

Este manual reúne as principais informações técnicas do DentalTech, servindo como referência para instalação, execução, manutenção e compreensão da arquitetura da aplicação.

Os procedimentos devem ser validados em uma instalação limpa antes da entrega definitiva.
