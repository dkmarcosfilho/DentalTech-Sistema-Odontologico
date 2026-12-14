
# Instalação e Configuração — DentalTech

## 1. Introdução

Este documento apresenta o procedimento para instalar e executar o DentalTech utilizando Docker ou um ambiente local de desenvolvimento.

## 2. Obtendo o projeto

Clone o repositório:

```bash
git clone https://github.com/dkmarcosfilho/DentalTech-Sistema-Odontologico.git
```

Entre no diretório:

```bash
cd DentalTech-Sistema-Odontologico
```

## 3. Instalação utilizando Docker

### 3.1. Pré-requisitos

Antes de iniciar, instale:

- Docker;
- Docker Compose.

Verifique as instalações:

```bash
docker --version
docker compose version
```

### 3.2. Configuração das variáveis de ambiente

Na raiz do projeto, copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Abra o arquivo `.env` e configure as variáveis necessárias.

Exemplo de configuração para execução local:

```env
DEBUG=False
SECRET_KEY=COLOQUE_SUA_CHAVE_SECRETA
ALLOWED_HOSTS=localhost,127.0.0.1

DB_ENGINE=postgresql
DB_NAME=dentaltech
DB_USER=dentaltech
DB_PASSWORD=DEFINA_UMA_SENHA_FORTE

USE_HTTPS=False
```

Gere uma chave secreta aleatória utilizando:

```bash
python -c "import secrets; print(secrets.token_urlsafe(50))"
```

Copie o resultado para a variável `SECRET_KEY`.

**Importante:** não publique o arquivo `.env` no GitHub. Utilize credenciais próprias e não mantenha os valores ilustrativos em um servidor público.

### 3.3. Verificação da configuração

Antes de iniciar os containers, execute:

```bash
docker compose config
```

Esse comando permite verificar a configuração consolidada do Docker Compose.

### 3.4. Construção e inicialização

Execute:

```bash
docker compose up --build -d
```

Esse comando constrói a imagem da aplicação e inicia os serviços definidos no arquivo `docker-compose.yml`.

### 3.5. Verificação dos containers

Execute:

```bash
docker compose ps
```

Os serviços esperados são:

- db;
- web;
- nginx.

Consulte os logs:

```bash
docker compose logs --tail=100
```

### 3.6. Criação do administrador

Para criar o primeiro usuário administrativo:

```bash
docker compose exec web python manage.py createsuperuser
```

Preencha as informações solicitadas pelo terminal.

### 3.7. Acesso ao sistema

Após a inicialização dos serviços, acesse:

```text
http://localhost/
```

O sistema deverá apresentar a tela de acesso.

## 4. Execução local sem Docker

Também é possível executar o projeto diretamente em um ambiente Python.

### 4.1. Criar ambiente virtual

```bash
python -m venv .venv
```

### 4.2. Ativar ambiente virtual

Linux ou macOS:

```bash
source .venv/bin/activate
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 4.3. Instalar dependências

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 4.4. Aplicar migrações

```bash
python manage.py migrate
```

### 4.5. Criar administrador

```bash
python manage.py createsuperuser
```

### 4.6. Executar aplicação

```bash
python manage.py runserver
```

Acesse:

```text
http://127.0.0.1:8000/
```

**Observação:** o servidor `runserver` é destinado ao desenvolvimento, não à publicação em produção.

## 5. Banco de dados

No ambiente Docker, o banco utilizado é PostgreSQL.

No ambiente local, a configuração do Django permite utilizar SQLite quando o mecanismo PostgreSQL não está selecionado.

As migrações podem ser aplicadas utilizando:

```bash
python manage.py migrate
```

## 6. Arquivos estáticos e mídia

A aplicação utiliza o comando:

```bash
python manage.py collectstatic
```

Esse procedimento reúne os arquivos estáticos da aplicação para disponibilização pelo servidor web.

No ambiente Docker, os arquivos são armazenados em volumes utilizados pelo Nginx.

## 7. Comandos de gerenciamento Docker

Iniciar os serviços:

```bash
docker compose up -d
```

Reconstruir e iniciar:

```bash
docker compose up --build -d
```

Verificar containers:

```bash
docker compose ps
```

Consultar logs:

```bash
docker compose logs -f
```

Parar os serviços:

```bash
docker compose down
```

**Atenção:** não utilize `docker compose down -v` sem necessidade. Essa opção pode remover os volumes persistentes e causar perda dos dados armazenados.

## 8. Problemas comuns

| Problema | Possível solução |
|---|---|
| Docker não inicia | Verificar se o serviço Docker está ativo |
| Erro de conexão com o banco | Verificar as variáveis do banco no `.env` |
| Erro de host não permitido | Conferir `ALLOWED_HOSTS` |
| Porta ocupada | Verificar se outro serviço está utilizando a porta 80 |
| Aplicação não inicia | Consultar os logs do container web |
| Arquivos CSS não aparecem | Verificar `collectstatic` e a configuração do Nginx |
| Erro de dependências | Conferir o `requirements.txt` e reconstruir a imagem |

## 9. Persistência dos dados

O PostgreSQL utiliza um volume Docker para armazenar os dados do banco.

Os arquivos de mídia e os arquivos estáticos também utilizam volumes configurados no Docker Compose.

Isso permite preservar os dados durante a parada e reinicialização dos containers.

## 10. Verificação final

Após a instalação, verifique:

- [ ] Containers iniciados corretamente;
- [ ] Banco de dados disponível;
- [ ] Migrações executadas;
- [ ] Usuário administrador criado;
- [ ] Tela inicial acessível;
- [ ] Login funcionando;
- [ ] Arquivos estáticos carregados.

## 11. Observação sobre validação

Os procedimentos descritos devem ser executados em uma instalação limpa para confirmar que a documentação permite reproduzir o ambiente sem depender de configurações anteriores.
