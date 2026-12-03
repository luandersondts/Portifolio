# luandersondantas.com.br — Portfólio

Site em [Astro](https://astro.build), estático, rápido e pronto para SEO.

## Rodar no computador

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, WhatsApp, e-mail, Instagram, cidade | `src/data/site.ts` |
| Serviços, etapas, perguntas frequentes, depoimentos | `src/data/site.ts` |
| Projetos (um arquivo por projeto) | `src/content/projetos/*.md` |
| Imagens dos projetos | `public/projetos/` (1200×750 recomendado) |
| Cores e fontes | `src/styles/global.css` (bloco `:root`) |
| Imagem de prévia no WhatsApp/redes | `public/og.png` (1200×630) |

### Adicionar um projeto
1. Copie um arquivo de `src/content/projetos/` e renomeie (ex.: `padaria-joao.md`). O nome do arquivo vira o endereço: `/projetos/padaria-joao/`.
2. Crie a pasta `public/projetos/padaria-joao/` com:
   - `card.webp` (960×600): imagem do card na página inicial
   - `og.jpg` (1200×630): prévia quando o link é enviado no WhatsApp
   - as imagens da galeria (até 1600 px de largura, em .webp)
3. Preencha os campos: `category` ("Sites" ou "Sistemas e automações"), `type`, `summary`, `gallery`, `highlights`. Use `url:` quando o site estiver no ar e `note:` para avisos como "contatos fictícios".
4. `featured: true` coloca o projeto em destaque, ocupando a largura toda. Deixe só um com essa opção. `order` define a posição.

### Depoimentos
A seção só aparece quando a lista `testimonials` em `src/data/site.ts` tiver itens.

## Publicar (grátis)
1. Suba esta pasta para um repositório no GitHub.
2. Em vercel.com (ou netlify.com) → "Add New Project" → escolha o repositório. Ele detecta Astro sozinho.
3. Registre o domínio `luandersondantas.com.br` no registro.br e adicione em *Settings → Domains* na Vercel.
4. Se usar outro domínio, troque `site` em `astro.config.mjs`, `url` em `src/data/site.ts` e a linha do `public/robots.txt`.
5. Cadastre o site no Google Search Console e envie `https://luandersondantas.com.br/sitemap-index.xml`.

## Selo de crédito para os sites dos clientes
Troque `nome-do-cliente` pelo nome do cliente em minúsculas, com hífens. Quem clicar vê no seu portfólio
a faixa "Você veio do site Nome Do Cliente. Quer um assim?" e a mensagem do formulário informa a origem.

```html
<a href="https://luandersondantas.com.br/?ref=nome-do-cliente&utm_source=credito&utm_medium=rodape"
   target="_blank" rel="noopener"
   style="font:500 13px/1 system-ui,sans-serif;color:inherit;opacity:.75;text-decoration:none">
  Desenvolvido por <strong>Luanderson</strong>
</a>
```
