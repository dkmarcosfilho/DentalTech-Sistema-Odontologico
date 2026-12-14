
# Arquitetura do Sistema — DentalTech

## 1. Introdução

Este documento apresenta a arquitetura da infraestrutura utilizada pelo DentalTech, descrevendo os principais serviços, suas responsabilidades e a comunicação entre eles.

## 2. Arquitetura geral

No ambiente conteinerizado, o DentalTech utiliza uma arquitetura composta por três serviços principais:

1. Nginx;
2. Aplicação Django com Gunicorn;
3. PostgreSQL.

## 3. Representação da arquitetura

```text
             USUÁRIO
                |
                v
          NAVEGADOR WEB
                |
                | HTTP - Porta 80
                v
          +-----------+
          |   NGINX   |
          +-----------+
                |
                | Encaminhamento
                v
          +-----------+
          |  DJANGO   |
          | GUNICORN  |
          +-----------+
                |
                | Conexão com banco
                v
          +-----------+
          | POSTGRESQL|
          +-----------+
                |
                v
          VOLUME PERSISTENTE
```

## 4. Serviços utilizados

### 4.1. PostgreSQL

O PostgreSQL é responsável pelo armazenamento das informações da aplicação.

No Docker Compose, o serviço é identificado como `db` e utiliza a imagem PostgreSQL 18.

O serviço disponibiliza a porta interna 5432 para comunicação com a aplicação.

### 4.2. Django e Gunicorn

O serviço `web` executa a aplicação Django.

O Gunicorn é utilizado como servidor WSGI para atender às requisições encaminhadas pelo Nginx.

Durante a inicialização, o script `entrypoint.sh` executa as migrações, coleta os arquivos estáticos e inicia o Gunicorn.

### 4.3. Nginx

O Nginx atua como proxy reverso.

Suas responsabilidades incluem:

- Receber requisições HTTP;
- Encaminhar requisições dinâmicas ao Django;
- Disponibilizar arquivos estáticos;
- Disponibilizar arquivos de mídia.

## 5. Comunicação entre os serviços

Os serviços são conectados por uma rede interna do Docker denominada `django_network`.

O Nginx encaminha as requisições ao serviço `web` pela porta 8000.

A aplicação Django realiza a comunicação com o banco PostgreSQL através do serviço `db`, utilizando a porta interna 5432.

## 6. Volumes e persistência

O Docker Compose utiliza volumes para armazenar informações importantes.

| Volume | Finalidade |
|---|---|
| postgres_data | Persistência dos dados do PostgreSQL |
| static_volume | Armazenamento dos arquivos estáticos coletados |
| media_volume | Armazenamento dos arquivos enviados à aplicação |

Os volumes permitem manter os dados mesmo quando os containers são interrompidos ou recriados.

## 7. Processo de inicialização

O processo de inicialização ocorre da seguinte maneira:

1. O Docker inicia o serviço do banco de dados.
2. O PostgreSQL realiza sua inicialização e verificação de disponibilidade.
3. O serviço Django é iniciado.
4. O script de entrada executa as migrações.
5. Os arquivos estáticos são coletados.
6. O Gunicorn inicia a aplicação.
7. O Nginx recebe as requisições e as encaminha ao Django.

## 8. Tecnologias não identificadas no Compose

Na configuração Docker analisada:

- Nginx está integrado à infraestrutura;
- PostgreSQL está integrado à infraestrutura;
- Gunicorn está integrado à execução da aplicação;
- Apache não está declarado como serviço;
- MySQL e MariaDB não são os bancos configurados no Compose;
- SSH e máquinas virtuais não são configurados diretamente pelos serviços do Compose.

Essas últimas tecnologias podem ser documentadas como conteúdos estudados em ICS, mas não devem ser apresentadas como componentes do deploy atual sem evidências adicionais.

## 9. Considerações finais

A arquitetura do DentalTech utiliza Docker para organizar os serviços e facilitar a reprodução do ambiente de execução.

A separação entre aplicação, banco de dados e servidor web permite organizar melhor as responsabilidades de cada componente.
