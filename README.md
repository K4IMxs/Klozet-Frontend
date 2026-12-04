# Klozet Frontend

Interface do marketplace Klozet, desenvolvida com React e Vite.

## Requisitos

- Node.js 20.19+ (ou 22.12+)
- npm

## Executar localmente

```powershell
npm install
npm run dev
```

O Vite exibirá o endereço local no terminal.

## Conexão com a API

Cadastro, login, dados da conta e recuperação de senha usam a API em
`http://localhost:8000` por padrão. Para outra URL, defina `VITE_API_URL` no
ambiente do Vite. O backend precisa estar em execução; contas criadas antes da
integração, apenas no armazenamento local do navegador, não existem no banco da API.
Produtos, pedidos e campanhas ainda usam dados locais de demonstração.

## Validar e gerar build

```powershell
npm run lint
npm run build
```

## Estrutura

- `src/components`: componentes reutilizaveis da interface
- `src/contexts`: contextos compartilhados da aplicacao
- `src/data`: dados usados nas telas
- `src/pages`: paginas do marketplace
- `src/routes`: definicao das rotas
