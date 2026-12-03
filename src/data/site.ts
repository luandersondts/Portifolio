// Edite aqui seus dados. Tudo no site lê deste arquivo.

export const site = {
  name: "Luanderson",
  fullTitle: "Luanderson Dantas — Criação de sites, cardápios digitais e landing pages",
  description:
    "Desenvolvedor web em Salvador-BA. Crio sites, cardápios digitais e landing pages que levam o cliente do Instagram para o WhatsApp, com o pedido pronto. Também desenvolvo sistemas e automações sob medida.",
  url: "https://luandersondantas.com.br",
  city: "Salvador",
  region: "BA",
  whatsapp: "5571993418736", // formato internacional, só números
  whatsappDisplay: "(71) 99341-8736",
  email: "luanderson.tech@gmail.com",
  instagram: "luandersondts",
};

export const waLink = (text = "Olá, Luanderson! Vim pelo seu site e quero um orçamento.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const instagramLink = `https://instagram.com/${site.instagram}`;

export const services = [
  {
    id: "cardapio",
    title: "Cardápio digital",
    summary: "Seu cardápio ou catálogo no link da bio. O cliente escolhe, monta o pedido e envia pronto para o seu WhatsApp.",
    items: ["Produtos com sabores, tamanhos e preços", "Pedido completo no WhatsApp, sem o cliente digitar", "Pix do sinal com QR code", "Preços e produtos fáceis de atualizar"],
    cta: "Quero um cardápio digital",
    featured: true,
  },
  {
    id: "landing",
    title: "Landing page",
    summary: "Uma página focada em uma oferta, feita para transformar visitas em mensagens e vendas.",
    items: ["Texto e layout pensados para conversão", "Botão de WhatsApp e formulário", "Pixel do Meta e Google Analytics", "Pronta para anúncios"],
    cta: "Quero uma landing page",
  },
  {
    id: "institucional",
    title: "Site institucional",
    summary: "O endereço oficial do seu negócio no Google, com serviços, fotos, localização e contato.",
    items: ["Uma página ou várias", "SEO para aparecer na sua cidade", "Integração com Google Maps", "Domínio e e-mail profissional"],
    cta: "Quero um site institucional",
  },
  {
    id: "sistemas",
    title: "Sistemas e automações",
    summary: "Programas sob medida que tiram o trabalho repetitivo do dia a dia da sua empresa.",
    items: ["Sistemas desktop em Python", "Leitura de XML de nota fiscal", "Planilhas Excel geradas sozinhas", "Fluxos automáticos no WhatsApp"],
    cta: "Quero automatizar um processo",
  },
];

export const process = [
  { title: "Conversa", text: "Você me conta sobre o negócio e o objetivo. Entendo o público, a oferta e o que precisa ficar pronto." },
  { title: "Proposta", text: "Envio escopo, prazo e valor por escrito. Sem surpresa no meio do caminho." },
  { title: "Layout", text: "Desenho o visual e você aprova antes de qualquer linha de código." },
  { title: "Desenvolvimento", text: "Construo o site rápido, responsivo e otimizado para o Google." },
  { title: "No ar", text: "Publico no seu domínio, configuro Analytics e te ensino a usar. Suporte incluso no primeiro mês." },
];

export const faq = [
  { q: "Quanto custa um site?", a: "Depende do tipo de projeto, da quantidade de páginas e das integrações. Me chame no WhatsApp com uma breve descrição e envio um orçamento sem compromisso." },
  { q: "Qual o prazo de entrega?", a: "Uma landing page costuma ficar pronta em 5 a 10 dias úteis. Sites institucionais e lojas levam de 2 a 4 semanas, conforme o escopo." },
  { q: "Preciso ter domínio e hospedagem?", a: "Não. Eu te ajudo a registrar o domínio (.com.br ou .com) e cuido da hospedagem. Tudo fica no seu nome." },
  { q: "O cliente precisa baixar algum aplicativo?", a: "Não. O cardápio é um site: abre no navegador pelo link da bio do Instagram ou por um QR code, e o pedido vai direto para o seu WhatsApp." },
  { q: "Vou conseguir atualizar o site depois?", a: "Sim. Conforme o projeto, você edita textos e produtos por um painel simples, ou eu faço as alterações dentro de um plano de manutenção." },
  { q: "O site aparece no Google?", a: "Todo site sai com SEO técnico: velocidade, títulos, descrições, sitemap e dados estruturados. Também ajudo a configurar o Google Meu Negócio." },
  { q: "Atende fora de Salvador?", a: "Atendo todo o Brasil. Reuniões por videochamada ou WhatsApp." },
  { q: "Quais as formas de pagamento?", a: "Pix ou cartão, normalmente com uma entrada no início e o restante na entrega." },
];

// Depoimentos: a seção só aparece quando houver itens aqui.
// Exemplo: { name: "Maria Souza", business: "Ateliê Flor", text: "O site ficou lindo e as vendas aumentaram." }
export const testimonials: { name: string; business: string; text: string }[] = [];
