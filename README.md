# API REST da ColinasCELL

API de ordens de serviço da assistência técnica, feita com Express, TypeScript e MongoDB.

## Rodar no computador

1. Execute `npm ci`.
2. Copie `.env.example` para `.env` e configure `MONGODB_URI` para seu banco.
3. Execute `npm start`. A listagem fica em `http://localhost:3000/ordens`.

O servidor usa a porta definida em `PORT`, com 3000 como padrão.

## Publicar no Render

Crie um serviço do tipo **Web Service** a partir deste repositório. Na configuração, use `npm install` como comando de build e `node --import tsx src/server.ts` como comando de start, conforme o slide. Defina `MONGODB_URI` nas variáveis do serviço com a conexão ao MongoDB. O Render fornece `PORT`.

Confirme que o endereço HTTPS do serviço responde em `/ordens`. O app usa esse endereço seguido de `/ordens` na constante `API_URL`.

## Rotas

| Método | Caminho | Operação | Sucesso |
|---|---|---|---|
| GET | `/` | Verificar o servidor | 200 |
| GET | `/ordens` | Listar ordens | 200 |
| GET | `/ordens/:id` | Consultar ordem | 200 |
| POST | `/ordens` | Cadastrar ordem | 201 |
| PUT | `/ordens/:id` | Atualizar ordem | 200 |
| DELETE | `/ordens/:id` | Excluir ordem | 204 |
