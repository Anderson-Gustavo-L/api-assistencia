# API REST da ColinasCELL

API de ordens de serviço da assistência técnica, feita com Express, TypeScript e MongoDB.

## API publicada

[Consultar ordens no Render](https://api-assistencia-5gq2.onrender.com/ordens)

## Rotas

| Método | Caminho | Para que serve | Resposta de sucesso |
|---|---|---|---|
| GET | `/` | Verificar se a API está no ar | `200` — mensagem em texto |
| GET | `/ordens` | Listar as ordens | `200` — lista em JSON |
| GET | `/ordens/:id` | Consultar uma ordem | `200` — ordem em JSON |
| POST | `/ordens` | Cadastrar uma ordem | `201` — ordem criada |
| PUT | `/ordens/:id` | Alterar dados ou mudar o status de uma ordem | `200` — ordem atualizada |
| DELETE | `/ordens/:id` | Excluir uma ordem | `204` — sem corpo |

Use o `_id` retornado pela API no lugar de `:id`. Nas requisições POST e PUT, envie o corpo em JSON com o cabeçalho `Content-Type: application/json`.

## Rodar no computador

1. Execute `npm ci`.
2. Copie `.env.example` para `.env` e configure `MONGODB_URI` com a conexão do seu banco.
3. Execute `npm start` e abra `http://localhost:3000/ordens`.

O servidor usa a variável `PORT`, com 3000 como porta padrão.

## Configuração no Render

O serviço publicado usa `npm ci` no build e `npm run start` na inicialização. A variável `MONGODB_URI` fica na configuração do serviço. O Render fornece a variável `PORT`.
