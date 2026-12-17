---
name: designer
description: Cria, redesenha e revisa landing pages com bom gosto, evitando o visual genérico de IA. Use sempre que o pedido for landing page, site de empresa/produto/SaaS/loja/estúdio, hero, seção, ou quando a página parecer "genérica", "de template" ou "feita por IA". Funciona em qualquer stack (HTML/CSS, Next.js, React, Vue, Astro, Tailwind).
---

# designer

Skill do Leonardo para landing pages. Ela combina três referências e as regras pessoais dele:

| Fonte | O que ela dá | Arquivo |
|---|---|---|
| taste-skill (Leonxlnx) | Estrutura da página por tipo de negócio, regras de composição, anti-slop | `references/layout-e-composicao.md` |
| emilkowalski/skills | Animação, estados, detalhes de interação | `references/movimento-e-interacao.md` |
| Impeccable (pbakaus) | Verificações finais, lista do que recusar, modos de superfície | `references/piso-de-qualidade.md` |
| Regras e sites do Leonardo | Preferências pessoais e referências visuais | `references/regras-do-leonardo.md` |

As referências são **padrões extraídos**, não cópias. Para exemplos concretos, a skill aponta o repositório original (ver `references/fontes.md`).

## Fluxo

1. **Entender o pedido.** Leia o projeto antes: stack, tokens, fontes, textos existentes. Se o pedido não diz o que a empresa vende e para quem, pergunte uma vez.
2. **Classificar o negócio** (software, produto, serviço, lugar físico). Isso decide fotos vs. UI real, efeitos e densidade. Tabela em `layout-e-composicao.md`.
3. **Ler `regras-do-leonardo.md`.** As regras dele vencem as das outras fontes quando houver conflito.
4. **Montar o plano da página** (seções em ordem, uma ideia por tela) antes de escrever código.
5. **Construir** respeitando layout, movimento e piso de qualidade.
6. **Verificar renderizado** em 1440, 1024, 768 e 390 de largura. Use o navegador do Playwright já instalado no ambiente, ou o `impeccable shot` se o Impeccable estiver instalado.
7. **Entregar** dizendo o que foi feito, o que depende de assets do cliente e o que ficou de fora.

## Regras que valem sempre

- **O briefing manda.** Fonte, paleta, estética ou época pedidas pelo usuário vencem qualquer regra desta skill.
- **Nada genérico.** Hero com título + subtítulo + botão ao lado de uma imagem, seguido de uma fileira de cards iguais, é o template que a skill existe para evitar.
- **Copy simples e específica.** Diga o que se vende, sem frase de efeito vazia. Não invente métricas, depoimentos, logos de clientes, endereços ou telefones.
- **Uma seção por tela** no desktop (1440x900); o hero sozinho na primeira.
- **Bordas esquerda e direita iguais** em todas as seções.
- **Sem legenda ou descrição embaixo de imagens.**
- **Sem emoji ou glifo no lugar de ícone.** Use biblioteca real de ícones ou SVG autoral, num traço só.
- **Movimento com propósito:** uma entrada no hero e um ou dois momentos marcantes por página; o resto é micro-interação discreta.
- **Respeitar `prefers-reduced-motion`.**

## Quando o Impeccable estiver instalado

Se existir `.claude/skills/impeccable`, use os comandos dele como etapas finais: `critique` para avaliar, `polish` para o acabamento, `adapt` para telas pequenas, `audit` para acessibilidade e desempenho. A `designer` decide a direção; o Impeccable verifica.
