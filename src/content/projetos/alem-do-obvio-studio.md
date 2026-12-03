---
title: "Além do Óbvio Studio"
tagline: "Editor automático de vídeos curtos verticais"
category: "Sistemas e automações"
type: "Software"
summary: "Transforma roteiro, narração e ilustrações em um vídeo vertical legendado, pronto para Shorts, Reels e TikTok, em um clique e sem nuvem."
cover: "/projetos/alem-do-obvio-studio/card.webp"
og: "/projetos/alem-do-obvio-studio/og.jpg"
stack: ["React 19", "TypeScript", "Vite", "Node.js", "Express", "Remotion", "Python", "Faster-Whisper", "FFmpeg"]
highlights:
  - "Legendas sincronizadas palavra por palavra, com erro máximo de 0,02 s nos testes"
  - "Câmera automática que nunca corta personagens nem invade as legendas"
  - "MP4 Full HD conferido automaticamente com FFprobe"
  - "120 testes automatizados e 5 suítes de ponta a ponta"
note: "As imagens usam um projeto de demonstração com roteiro, narração e ilustrações fictícios. As telas são capturas reais do programa."
order: 2
gallery:
  - { src: "/projetos/alem-do-obvio-studio/capa.webp", caption: "Editor com prévia 9:16, ajustes por cena e linha do tempo." }
  - { src: "/projetos/alem-do-obvio-studio/fluxo.webp", caption: "Assistente de 5 etapas: o botão “Gerar vídeo automaticamente” faz o trabalho pesado." }
  - { src: "/projetos/alem-do-obvio-studio/interface.webp", caption: "Interface em português, pensada para quem não programa." }
  - { src: "/projetos/alem-do-obvio-studio/sincronizacao.webp", caption: "Legendas no tempo da fala, com a palavra falada destacada em laranja." }
  - { src: "/projetos/alem-do-obvio-studio/camera.webp", caption: "Direção de câmera automática que respeita a ilustração." }
  - { src: "/projetos/alem-do-obvio-studio/exportacao.webp", caption: "Validação antes de renderizar e conferência do MP4 depois." }
  - { src: "/projetos/alem-do-obvio-studio/resultado.webp", caption: "Quadros reais exportados pelo Studio." }
  - { src: "/projetos/alem-do-obvio-studio/arquitetura.webp", caption: "Arquitetura 100% local, testada de ponta a ponta." }
---

## O desafio

Produzir vídeos curtos de divulgação científica toma tempo em tarefas repetitivas: cortar a narração por cena, posicionar imagens, escrever e sincronizar legendas palavra por palavra, animar ilustrações paradas e exportar no formato certo para cada rede. Para quem não domina programas de edição, cada vídeo leva horas.

## A solução

Um editor feito sob medida para esse fluxo, que automatiza o trabalho mecânico e deixa para a pessoa só as decisões criativas.

1. **Adicionar arquivos.** Roteiro, narração, imagens e animações. Arquivos numerados (`cena01.png`, `cena02.mp4`…) se organizam sozinhos nas cenas.
2. **Transcrever.** A narração é transcrita localmente com Faster-Whisper, com o tempo de cada palavra.
3. **Sincronizar.** Um algoritmo de alinhamento casa o roteiro com a fala. Os cortes seguem a voz, e não uma divisão igual do tempo.
4. **Revisar.** Trechos de baixa confiança aparecem sinalizados, com o motivo, até a pessoa aprovar.
5. **Exportar.** O MP4 Full HD passa por uma validação antes da renderização e é medido com FFprobe depois.

## Destaques

- **Legendas palavra por palavra:** blocos curtos, quebrados em vírgulas e pausas. Todas as palavras do roteiro aparecem, mesmo as que o reconhecimento de fala errou.
- **Câmera que respeita a arte:** cada ilustração é analisada pixel a pixel. Zoom suave de 100% a 108%, deslocamentos e aproximações nos momentos de revelação, sem cortar personagens nem alterar cores.
- **Animações encaixadas:** clipes de 5 ou 8 segundos são recortados, desacelerados, congelados ou repetidos para caber no tempo da narração.
- **Prévia igual ao resultado:** prévia, linha do tempo e vídeo final saem da mesma lógica.
- **Áudio cuidadoso:** a voz nunca muda de tom ou velocidade, e a música de fundo abaixa sozinha durante a fala.
- **Exportação verificada:** H.264, 1080×1920, 30 fps, BT.709, áudio AAC 48 kHz e duração igual à da narração. Saem também as legendas `.srt`, a transcrição e a linha do tempo em JSON.

## Qualidade e segurança

120 testes automatizados em TypeScript e Python e 5 suítes de ponta a ponta, que controlam o navegador, exportam um MP4 real e conferem o resultado quadro a quadro. O servidor aceita conexões só do próprio computador, os projetos são gravados de forma atômica com cópia de segurança, e um inicializador de duplo clique instala e abre tudo no Windows, no Mac e no Linux.
