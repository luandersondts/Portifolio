import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projetos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projetos" }),
  schema: z.object({
    title: z.string(),                 // nome do projeto
    tagline: z.string(),               // frase curta abaixo do nome
    client: z.string().optional(),     // cliente, se houver
    category: z.enum(["Sites", "Sistemas e automações"]), // usado no filtro
    type: z.string(),                  // selo: "Cardápio digital", "Sistema desktop"...
    summary: z.string(),               // texto do card
    cover: z.string(),                 // imagem do card (960×600)
    og: z.string().optional(),         // imagem de prévia no WhatsApp (1200×630)
    gallery: z.array(z.object({ src: z.string(), caption: z.string() })).default([]),
    url: z.string().url().optional(),  // site no ar
    stack: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    note: z.string().optional(),       // aviso, ex.: "contatos fictícios"
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { projetos };
