# Guia Docker para MySQL 🐳

Este guia é para quem usa MySQL via Docker no projeto.

## Setup Rápido

### 1. Verificar container MySQL

```bash
# Listar containers rodando
docker ps

# Deve aparecer algo como:
# CONTAINER ID   IMAGE       PORTS                    NAMES
# abc123def456   mysql:8.0   0.0.0.0:3306->3306/tcp   mysql_container
```

Anote o **NOME** do container (última coluna).

### 2. Criar banco de dados

```bash
# Substitua mysql_container pelo nome do seu container
docker exec -it mysql_container mysql -u root -p
```

Vai pedir a senha. Depois, execute:

```sql
CREATE DATABASE plano_despesas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit
```

### 3. Executar migrations

```bash
# Da raiz do projeto plano_despesas, execute:

docker exec -i mysql_container mysql -u root -p plano_despesas < database/migrations/001_create_users.sql

docker exec -i mysql_container mysql -u root -p plano_despesas < database/migrations/002_create_categories.sql

docker exec -i mysql_container mysql -u root -p plano_despesas < database/migrations/003_create_transactions.sql

docker exec -i mysql_container mysql -u root -p plano_despesas < database/migrations/004_create_recurring_templates.sql
```

Vai pedir senha em cada comando.

### 4. Configurar backend

No arquivo `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_do_mysql
DB_NAME=plano_despesas
```

**Importante**: Como o backend roda localmente (não em Docker), use `localhost` como host.

## Verificações

### Verificar tabelas criadas

```bash
docker exec -it mysql_container mysql -u root -p plano_despesas -e "SHOW TABLES;"
```

Deve mostrar:
- categories
- recurring_templates
- transactions
- users

### Verificar estrutura de uma tabela

```bash
docker exec -it mysql_container mysql -u root -p plano_despesas -e "DESCRIBE users;"
```

### Acessar MySQL interativo

```bash
docker exec -it mysql_container mysql -u root -p plano_despesas
```

Comandos úteis:
```sql
SHOW TABLES;
SELECT * FROM users;
DESCRIBE transactions;
exit
```

## Troubleshooting

### Erro: "Can't connect to MySQL server"

**Verificar se container está rodando:**
```bash
docker ps | grep mysql
```

Se não aparecer nada:
```bash
# Listar todos os containers (incluindo parados)
docker ps -a | grep mysql

# Iniciar o container
docker start mysql_container
```

### Erro: "Unknown database 'plano_despesas'"

O banco não foi criado. Execute:
```bash
docker exec -it mysql_container mysql -u root -p -e "CREATE DATABASE plano_despesas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

### Erro: "Access denied for user 'root'"

Senha incorreta. Verifique:
1. A senha no `.env` está correta?
2. Você está usando a senha correta do MySQL Docker?

Para resetar senha do MySQL no Docker (se necessário):
```bash
docker exec -it mysql_container mysql -u root -p
```
```sql
ALTER USER 'root'@'%' IDENTIFIED BY 'nova_senha';
FLUSH PRIVILEGES;
```

### Porta 3306 já em uso

Outro serviço está usando a porta:
```bash
# Ver o que está usando a porta
lsof -i :3306

# Ou
netstat -tuln | grep 3306
```

Se for outro MySQL local, você pode:
1. Parar o MySQL local: `sudo systemctl stop mysql`
2. Ou mudar a porta do Docker: mapeie para outra porta (ex: 3307)

### Ver logs do MySQL Docker

```bash
docker logs mysql_container

# Logs em tempo real
docker logs -f mysql_container
```

## Dicas

### Backup do banco

```bash
# Criar backup
docker exec mysql_container mysqldump -u root -p plano_despesas > backup_$(date +%Y%m%d).sql

# Restaurar backup
docker exec -i mysql_container mysql -u root -p plano_despesas < backup_20260131.sql
```

### Executar queries diretas

```bash
# Query única
docker exec -i mysql_container mysql -u root -p plano_despesas -e "SELECT COUNT(*) FROM transactions;"

# Query de um arquivo
docker exec -i mysql_container mysql -u root -p plano_despesas < queries.sql
```

### Resetar banco (CUIDADO!)

```bash
docker exec -it mysql_container mysql -u root -p -e "DROP DATABASE IF EXISTS plano_despesas;"

# Depois, recrie
docker exec -it mysql_container mysql -u root -p -e "CREATE DATABASE plano_despesas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Execute migrations novamente
```

## Docker Compose (Opcional)

Se quiser rodar tudo (MySQL + Backend + Frontend) no Docker, crie um `docker-compose.yml`:

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: plano_despesas
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:
```

## Comandos Úteis

```bash
# Iniciar container
docker start mysql_container

# Parar container
docker stop mysql_container

# Reiniciar container
docker restart mysql_container

# Ver uso de recursos
docker stats mysql_container

# Inspecionar container
docker inspect mysql_container

# Entrar no container
docker exec -it mysql_container bash
```

## Conexão do Backend

No `backend/.env`, as configurações corretas são:

```env
# Backend rodando LOCALMENTE, MySQL no Docker
DB_HOST=localhost
DB_PORT=3306

# Backend rodando NO DOCKER, MySQL no Docker
# (use o nome do serviço do docker-compose)
# DB_HOST=mysql
# DB_PORT=3306
```

---

**Pronto!** Agora seu projeto está configurado para usar MySQL via Docker! 🚀

Se tiver dúvidas, consulte a [documentação oficial do MySQL no Docker](https://hub.docker.com/_/mysql).
