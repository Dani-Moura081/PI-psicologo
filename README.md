# Landing Page — Lucas Andrade, Psicólogo

Landing page profissional para o psicólogo Lucas Andrade, com foco em apresentar o atendimento, transmitir confiança e facilitar o primeiro contato para agendar uma consulta.

O layout foi desenhado no Figma (versões Desktop e Mobile) e implementado em React + TypeScript, com estilos em SCSS escritos manualmente, sem bibliotecas de UI.

## Tecnologias

- React
- TypeScript
- Vite
- SCSS (Sass)
- Lucide React (ícones)

## O que a página oferece

- Header fixo com navegação por âncoras e botão de agendamento
- Menu mobile em tela cheia (fecha com Esc, com o botão X ou ao escolher um link)
- Seções: Hero, Sobre, Serviços, Abordagem, Depoimentos, FAQ e Contato
- FAQ com accordion acessível por teclado
- Botão flutuante de WhatsApp e link de contato por e-mail
- Rolagem suave entre as seções
- Responsivo em mobile, tablet e desktop, sem rolagem horizontal

## Como executar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # verifica os tipos e gera a pasta dist/
npm run preview  # serve o build localmente
```

## Estrutura do projeto

```
src/
├── components/   Header, Footer, Button, SectionTitle, WhatsAppButton, PhotoPlaceholder
├── sections/     Hero, About, Services, Approach, Testimonials, FAQ, Contact
├── data/         conteúdo da página (serviços, etapas, formação, depoimentos, FAQ, navegação, contato)
├── hooks/        reservada para hooks customizados, quando forem necessários
├── types/        interfaces TypeScript compartilhadas
├── styles/       variables.scss (tokens), mixins.scss (breakpoints e estilos de texto), global.scss
├── App.tsx       composição da página
├── main.tsx      inicialização do React
└── index.scss    ponto de entrada dos estilos
```

Cada componente e cada seção tem o seu próprio arquivo `.scss` ao lado do `.tsx`.

## Design e estilos

- Os tokens (cores, fontes, raios, breakpoints) ficam em `src/styles/variables.scss` e vêm do Figma.
- Paleta: creme, areia e bege, com verde oliva nos detalhes e marrom escuro nos textos.
- Tipografia: Fraunces nos títulos e DM Sans nos textos e na interface, carregadas pelo Google Fonts em `index.html`.
- Classes seguem a nomenclatura BEM (`.hero__title`, `.button--primary`).
- Breakpoints: tablet a partir de 768px e desktop a partir de 1024px.

## Personalização

Todo o conteúdo editável fica em `src/data/`:

| O quê | Arquivo |
| --- | --- |
| Nome, horários, número e mensagem do WhatsApp | `contact.ts` |
| Links do menu | `navigation.ts` |
| Serviços | `services.ts` |
| Etapas do acompanhamento | `approach.ts` |
| Formação e experiência | `credentials.ts` |
| Depoimentos | `testimonials.ts` |
| Perguntas frequentes | `faq.ts` |

Textos que estão direto nos componentes, como as chamadas do Hero e do Sobre, ficam em `src/sections/`.

### Foto do profissional

O Hero e o Sobre usam o componente `PhotoPlaceholder`. Para colocar uma foto, troque-o por uma tag `<img>` com o `alt` adequado. Para não usar foto, remova os blocos `hero__photo` e `about__photo` e ajuste as colunas no SCSS de cada seção.

## Acessibilidade

- HTML semântico e hierarquia de títulos (um `h1`, seções com `h2`)
- Link "Pular para o conteúdo"
- Foco visível e navegação completa por teclado
- Atributos ARIA no menu mobile e no accordion do FAQ
- Respeito à preferência de movimento reduzido do sistema
