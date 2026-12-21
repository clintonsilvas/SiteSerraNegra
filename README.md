# Serra Negra Materiais para Construção

Site da loja, em [serranegramc.com.br](https://serranegramc.com.br). Feito com [Astro](https://astro.build): cada página vira um HTML pronto, que abre rápido e que o Google consegue ler.

## Rodar no computador

Precisa do Node 22 (22.23.4 ou mais novo).

```
npm install
npm run dev      # abre em http://localhost:3000
npm run build    # gera o site na pasta dist
```

## Onde mudar cada coisa

| O que | Arquivo |
| --- | --- |
| Telefone, horário, endereço, números | `src/data/loja.js` |
| Produtos (cada item vira uma página) | `src/data/produtos.js` |
| Equipe | `src/data/equipe.js` |
| Textos das páginas | `src/pages/` |
| Cores e visual | `src/styles/site.css` |
| Formulário (envio de e-mail) | `functions/index.js` |

## Publicação

Ao juntar um pull request na `master`, o GitHub publica o site no Firebase Hosting.
As regras de URL, redirecionamento e cache ficam em `firebase.json`.
