---
title: "Sistema de Controle de Compras"
tagline: "ERP desktop para o setor de compras de um varejo com várias filiais"
category: "Sistemas e automações"
type: "Sistema desktop"
summary: "Centraliza solicitações, cotações e pedidos de compra, com comparação de fornecedores, controle de entregas e histórico de preços."
cover: "/projetos/controle-de-compras/card.webp"
og: "/projetos/controle-de-compras/og.jpg"
stack: ["Python", "Tkinter", "Excel"]
highlights:
  - "Solicitações sem duplicidade: itens já em pedido saem da lista"
  - "Cotações comparadas com variação percentual e geração automática de pedido"
  - "Entrega parcial e encerramento por item"
  - "Dashboard com pendências, atrasos e validades"
order: 4
gallery:
  - { src: "/projetos/controle-de-compras/dashboard.webp", caption: "Dashboard: solicitações, pedidos em aberto, entregas pendentes e validades próximas." }
  - { src: "/projetos/controle-de-compras/solicitacoes.webp", caption: "Solicitações: itens abaixo do estoque mínimo e fluxo de cotação em 4 passos." }
  - { src: "/projetos/controle-de-compras/cotacoes.webp", caption: "Cotações: preços por fornecedor, variação percentual e escolha do melhor." }
  - { src: "/projetos/controle-de-compras/pedidos.webp", caption: "Pedidos: etapas de produção e entrega, com controle por item." }
---

## O desafio

Uma empresa de comércio varejista com várias filiais controlava as compras em planilhas soltas. Era difícil saber o que já tinha sido pedido, comparar fornecedores e acompanhar entregas.

## A solução

Um sistema desktop que automatiza e centraliza todo o processo de compras, da necessidade ao recebimento.

- **Solicitações:** registro centralizado das necessidades de compra por produto, com prioridade e status em tempo real. Itens que já estão em pedido são filtrados para evitar duplicidade.
- **Cotações:** comparação de preços entre fornecedores, com histórico de variação percentual, seleção do melhor preço e geração automática do pedido.
- **Pedidos:** emissão e acompanhamento dos pedidos de compra, com vínculo ao fornecedor escolhido, controle de entrega parcial e encerramento por item.
- **Validades:** alertas de vencimento de cotações e de condições comerciais negociadas.
- **Dashboard:** visão gerencial com pedidos em aberto, entregas pendentes e histórico de preços por produto.
- **Histórico de preços:** evolução do custo por produto e fornecedor ao longo do tempo.
