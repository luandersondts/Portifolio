---
title: "Precificador NF-e"
tagline: "Preço de venda calculado direto do XML da nota fiscal"
category: "Sistemas e automações"
type: "Automação fiscal"
summary: "Lê o XML da nota de compra, calcula custo real, impostos e créditos no Lucro Real e gera um Excel com o preço de venda sugerido."
cover: "/projetos/precificador-nfe/card.webp"
og: "/projetos/precificador-nfe/og.jpg"
stack: ["Python", "Desktop", "XML NF-e", "Excel"]
highlights:
  - "Do XML da nota ao preço final em três passos"
  - "Custo real com IPI, frete, ICMS, antecipação e créditos"
  - "Excel com fórmulas vivas e alerta de preço abaixo do piso"
  - "Roda no computador, sem mensalidade"
note: "Nota fiscal, fornecedor e valores das imagens são de exemplo."
order: 3
gallery:
  - { src: "/projetos/precificador-nfe/capa.webp", caption: "Interface: nota fiscal, regime tributário e valores em uma tela." }
  - { src: "/projetos/precificador-nfe/planilha.webp", caption: "Planilha gerada automaticamente, com preço sugerido e lucro líquido item a item." }
  - { src: "/projetos/precificador-nfe/como-funciona.webp", caption: "Importa o XML, confere os parâmetros e gera o Excel." }
---

## O desafio

Precificar cada nota de compra era um trabalho manual, item por item, em planilha. Com impostos, créditos e antecipação do ICMS no Lucro Real, qualquer erro de conta vira prejuízo na venda.

## A solução

Basta selecionar o XML da nota de compra. O sistema extrai todos os produtos, quantidades e tributos e calcula o custo real de cada item, considerando IPI, frete, ICMS, antecipação do ICMS e os créditos de ICMS e PIS/COFINS aproveitáveis no Lucro Real.

Em seguida, aplica o método do divisor (markup) e entrega um Excel pronto, com o preço de venda sugerido para atingir a margem líquida definida. A planilha sai com fórmulas vivas: o usuário digita outro preço e vê na hora o lucro recalculado, com alerta visual quando o valor cai abaixo do piso.

## Funcionalidades

- Leitura automática do XML da NF-e: produtos, impostos, créditos, CFOP e NCM
- Cálculo do custo real com impostos e créditos (Lucro Real)
- Tratamento de ICMS antecipação, substituição tributária e redução de base
- Preço de venda sugerido pelo método do divisor, com margem configurável
- Excel editável, com fórmulas vivas e alerta de preço abaixo do piso
- Interface enxuta, com os parâmetros da última utilização salvos
