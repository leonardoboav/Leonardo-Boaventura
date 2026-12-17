---
name: designer
description: Design de interfaces com referências reais. Melhora telas existentes e cria novas, com ênfase em landing pages, consultando galerias curadas (land-book, saaspo, inspora, footer.design, boardui, affectUI, bencho, 60fps, horizonx) antes de desenhar. Use SEMPRE que o usuário pedir "melhore essa UI", "deixe mais bonito", "redesenhe", "está feio", "moderniza", ou pedir landing page, site, hero, seção, painel, componente ou app com qualidade visual, ou quando a página parecer genérica ou "feita por IA". Funciona em qualquer stack.
---

# designer

Skill do Leonardo para interfaces, forte em landing pages. O método dele (olhar referência real antes de desenhar) está em `references/regras-do-leonardo.md` e **vence** as outras fontes. Os padrões abaixo complementam:

| Fonte | O que ela dá | Arquivo |
|---|---|---|
| taste-skill (Leonxlnx) | Estrutura da página por tipo de negócio, regras de composição, anti-slop | `references/layout-e-composicao.md` |
| emilkowalski/skills | Animação, estados, detalhes de interação | `references/movimento-e-interacao.md` |
| Impeccable (pbakaus) | Verificações finais, lista do que recusar, modos de superfície | `references/piso-de-qualidade.md` |
| Regras e sites do Leonardo | Preferências pessoais e referências visuais | `references/regras-do-leonardo.md` |

As referências são **padrões extraídos**, não cópias. Para exemplos concretos, a skill aponta o repositório original (ver `references/fontes.md`).

## Fluxo

1. **Ler `regras-do-leonardo.md` primeiro**, depois entender a tela e as regras do projeto (`CLAUDE.md`, `DESIGN.md`, tokens). Regra do projeto vence. Se o pedido não diz o que a empresa vende e para quem, pergunte uma vez.
2. **Coletar referências reais** no mapa de galerias (4 a 8 exemplos, links guardados, princípios anotados). Se a rede ou o navegador não alcançar as galerias, diga isso; não invente o que viu.
3. **Classificar o negócio** (software, produto, serviço, lugar físico). Isso decide fotos vs. UI real, efeitos e densidade. Tabela em `layout-e-composicao.md`.
4. **Propor a direção** (tom, tipografia, paleta, disposição, a marca da tela) e montar o plano da página. Em mudança grande, espere o ok.
5. **Imagens.** Antes de construir, use a skill `imagens`: fotos do cliente primeiro, banco só para detalhe, e nenhum slot vazio. Sem imagem, a página perde credibilidade.
6. **Construir** respeitando layout, movimento e piso de qualidade.
7. **Verificar renderizado** em 1440, 1024, 768 e 390 de largura. Use o navegador do Playwright já instalado no ambiente, ou o `impeccable shot` se o Impeccable estiver instalado.
8. **Entregar** com antes/depois em screenshot, as referências usadas (com link), e o que ficou de fora e por quê.

## Regras que valem sempre

- **O briefing manda.** Fonte, paleta, estética ou época pedidas pelo usuário vencem qualquer regra desta skill.
- **Referência é para olhar, não copiar.** Princípios de várias fontes; nada de layout, texto ou imagem inteiros; item pago só pela prévia pública.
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
