# Lista.ai UI

Frontend oficial do **Lista.ai**, construído para transformar listas de compras manuais e inteligentes em uma experiência rápida, visual e orientada a fluxo.

O projeto consome o `list-service` do ecossistema Lista.ai e oferece:

- criação de listas manuais
- criação de listas inteligentes a partir de receitas
- gerenciamento de itens e participantes
- marcação de itens comprados
- feedback visual de carregamento e transições de operação

## Visão Geral

Este frontend foi desenvolvido com foco em:

- **experiência fluida** entre operações de criação, edição e exclusão
- **integração fiel ao backend**, respeitando endpoints e DTOs reais
- **interface responsiva**, com motion e feedback de estado
- **código organizado por domínio**, facilitando manutenção e evolução

## Stack

- `React 19`
- `TypeScript`
- `Vite`
- `React Router`
- `TanStack Query`
- `React Hook Form`
- `Zod`
- `Tailwind CSS`
- `Framer Motion`
- `Lucide React`

## Requisitos

- `Node.js 20+` recomendado
- `npm 10+`
- backend `list-service` disponível e acessível

## Como Rodar

1. Instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente:

```bash
cp .env.example .env
```

3. Ajuste a URL da API no `.env`:

```env
VITE_API_URL=http://localhost:8080
```

4. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

5. Acesse a aplicação no endereço exibido pelo Vite, normalmente:

```text
http://localhost:5173
```

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção com checagem de tipos
- `npm run preview`: serve localmente o build gerado

## Integração com Backend

O frontend espera o backend exposto em `VITE_API_URL` e se comunica principalmente com os endpoints do `list-service`, incluindo fluxos como:

- `GET /lists`
- `GET /lists/{id}`
- `POST /lists`
- `POST /lists/smart`
- `PATCH /lists/{id}`
- `DELETE /lists/{id}`
- `POST /lists/{id}/share`
- `POST /lists/{id}/items`
- `PATCH /lists/{id}/items/{itemId}`
- `PATCH /lists/{id}/items/{itemId}/purchase`
- `DELETE /lists/{id}/items/{itemId}`
- `POST /lists/{id}/participants`
- `PATCH /lists/{id}/participants/{participantId}`
- `DELETE /lists/{id}/participants/{participantId}`

Os contratos do frontend foram alinhados com os DTOs atuais do backend, incluindo:

- paginação em `GET /lists`
- `recipeMessage` para listas inteligentes
- `quantity` numérica e `unit` para itens
- `phoneNumber` para participantes

## Estrutura do Projeto

```text
src/
  components/
    brand/        # identidade visual da marca
    forms/        # formulários principais
    home/         # blocos da home
    layout/       # shell da aplicação
    lists/        # componentes de itens, participantes e cards
    ui/           # primitives reutilizáveis
  config/         # configuração de ambiente
  hooks/          # hooks de dados e mutações
  lib/            # utilitários e query client
  pages/          # páginas principais
  services/api/   # client HTTP e integração com API
  styles/         # estilos globais
  types/          # contratos e tipos compartilhados
```

## Arquitetura de Dados

O projeto usa `TanStack Query` para:

- cache de listas e detalhe
- invalidação controlada após mutações
- sincronização otimista em interações críticas
- melhor percepção de responsividade na UI

Além do refresh por query, a interface aplica feedback explícito em operações sensíveis, como:

- criação de lista
- geração de lista inteligente
- exclusão de lista

## UX e Estado

Alguns princípios implementados no frontend:

- carregamentos visíveis em operações bloqueantes
- navegação fluida após mutações
- ordenação clara entre itens pendentes e comprados
- feedback visual em compartilhamento, criação e exclusão
- consistência entre estado local e estado remoto

## Build de Produção

Para gerar a versão de produção:

```bash
npm run build
```

O output será gerado em:

```text
dist/
```

Para validar localmente o build:

```bash
npm run preview
```

## Convenções do Projeto

- aliases de import via `@/`
- componentes pequenos e reutilizáveis
- tipagem explícita para requests/responses
- separação entre UI, hooks e camada de API
- uso de `apply_patch` e alterações incrementais no fluxo de desenvolvimento

## Possíveis Próximos Passos

- adicionar testes automatizados de interface
- incluir estados de erro mais específicos por operação
- evoluir acessibilidade dos fluxos interativos
- adicionar observabilidade de falhas em integração com backend

## Licença

Uso interno do projeto **Lista.ai**.
