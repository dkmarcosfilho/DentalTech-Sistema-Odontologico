
<p align="center">
  <img src="harmonie-logo.png" width="200" alt="Logo Harmonie">
</p>

#### 1. Sobre
O Sistema DentalTech é uma Plataforma Web criada para tornar a gestão da clínica odontológica mais prática, organizada e eficiente. A solução permite o gerenciamento de pacientes, agendamentos, consultas e demais informações essenciais para o funcionamento da clínica, além de oferecer uma experiência mais ágil e acessível tanto para os profissionais quanto para os pacientes.

O desenvolvimento do sistema faz parte de um projeto acadêmico do curso Técnico Integrado ao Ensino Médio em Informática para Internet do IFRN – Campus São Paulo do Potengi. Seu principal objetivo é aplicar os conhecimentos adquiridos durante o curso na construção de uma ferramenta que auxilie na digitalização dos processos da clínica, promovendo maior organização, produtividade e qualidade nos serviços prestados.

### 2. Integrantes
- [Marcos Filho](https://github.com/dkmarcosfilho) 
- [José Luís](https://github.com/luicorreia09) 
- [Bruno Rafael](https://github.com/br781642-cell) 

### 3. Tecnologias Utilizadas
- Python
- Django
- HTML
- CSS
- JavaScript
- PostgreSQL
- SQLite (alternativa no ambiente de desenvolvimento)
- Docker
- Nginx
- Gunicorn
- Git e GitHub

### 4. Funcionalidades

O sistema possui módulos relacionados a:

- Autenticação de usuários;
- Dashboard;
- Cadastro e gerenciamento de pacientes;
- Cadastro e gerenciamento de dentistas;
- Agenda e agendamentos;
- Registro de atendimentos;
- Prontuários;
- Anamnese;
- Odontograma;
- Gerenciamento de tratamentos;
- Cadastro de procedimentos;
- Relatórios;
- Configurações;
- Gerenciamento de usuários e permissões.

As funcionalidades disponíveis dependem do perfil e das permissões da conta autenticada.

### 5. Execução com Docker

Para executar o sistema, é necessário ter Docker e Docker Compose instalados.

Na pasta principal do projeto, configure o arquivo `.env` utilizando `.env.example` como referência.

Depois, execute:

```bash
docker compose up --build -d
```

Para verificar os containers:

```bash
docker compose ps
```

Para criar um usuário administrador:

```bash
docker compose exec web python manage.py createsuperuser
```

A aplicação poderá ser acessada em:

```text
http://localhost/
```

Consulte o [Manual Técnico](docs/tecnico/README.md) para obter as instruções completas de instalação e configuração.

### 6. Documentação

- [Manual Técnico](docs/tecnico/README.md)
- [Instalação e Configuração](docs/tecnico/instalacao.md)
- [Arquitetura do Sistema](docs/tecnico/arquitetura.md)
- [Manual do Usuário](docs/usuario/index.md)

### 7. Instituição

Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte — IFRN.

Campus São Paulo do Potengi.

Curso Técnico Integrado em Informática para Internet.

