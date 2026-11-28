# Portfólio de Ricardo Junkes

Portfólio de Ricardo Junkes, estudante de Análise e Desenvolvimento de Sistemas na UNICESUSC e desenvolvedor Full Stack em formação, em Florianópolis, SC.

[Acesse o portfólio publicado](https://ricardojunkes.vercel.app)

![Captura da página inicial do portfólio](public/images/portfolio.jpg)

## Funcionalidades

- Apresentação, formação, localização e competências organizadas em um Bento Grid responsivo.
- Quatro projetos com descrições, tecnologias e diferenciais técnicos. As capturas do FinanTrack e do RiftLab abrem na resolução original.
- Download de currículo, contatos profissionais e cópia de e-mail com feedback.
- Animações discretas que respeitam a preferência por movimento reduzido.

## Tecnologias

React, TypeScript, Vite, Tailwind CSS, Motion e Lucide React. As fontes Geist e JetBrains Mono e os ícones de marca são servidos localmente.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `src/components/layout/` | Cabeçalho, conteúdo principal e rodapé |
| `src/components/sections/` | Apresentação, stack, projetos e contato |
| `src/components/ui/` | Componentes reutilizáveis |
| `src/data/portfolio.ts` | Dados do perfil, competências, projetos e contatos |
| `src/styles/` | Tema, grids responsivos e estados interativos |
| `public/` | Imagens, favicon, currículo e licenças dos ícones |
| `vite.config.ts` e `vercel.json` | Build, metadados de publicação e configuração de deploy |

## Desenvolvimento local

Use Node.js 24 e npm.

```bash
npm ci
npm run dev
```

```bash
npm run typecheck
npm run build
npm run preview
```

O build verifica os tipos e gera o site estático em `dist/`. As prévias dos projetos usam WebP com carregamento sob demanda. Os PNGs originais ficam disponíveis para ampliação.

## Deploy

O preset Vite da Vercel usa `npm ci`, `npm run build` e a saída `dist`. A branch de produção é `main`. O build usa `VERCEL_PROJECT_PRODUCTION_URL` para gerar a URL canônica, as URLs de compartilhamento, `robots.txt` e `sitemap.xml`. Em outro provedor, configure `SITE_URL` com a URL HTTPS pública.

## Autor

Ricardo Junkes · [GitHub](https://github.com/ricardopjunkes) · [LinkedIn](https://www.linkedin.com/in/ricardo-prazeres-2121223b8/) · [E-mail](mailto:ricardop.junkes@gmail.com)

Ícones de marca de [Devicon](https://github.com/devicons/devicon/tree/v2.17.0), [Simple Icons](https://github.com/simple-icons/simple-icons/tree/14.15.0), [Recharts](https://github.com/recharts/recharts) e [pgAdmin](https://github.com/pgadmin-org/pgadmin4). Os avisos de licença estão em `public/images/tech/`.
