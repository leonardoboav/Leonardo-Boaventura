---
name: imagens
description: Escolhe, baixa, otimiza e registra as imagens de uma landing page de negócio local (advocacia, barbearia, lava-rápido e outros). Use sempre que a página precisar de fotos, quando o site estiver "sem imagem", ou quando a skill designer chegar na etapa de imagens. Prioriza as fotos do próprio negócio, completa com banco de imagens por nicho e nunca deixa slot vazio.
---

# imagens

Contexto: o Leonardo prospecta negócios sem site (Google Maps, às vezes Instagram) e monta um **protótipo** para vender o site. Página sem imagem perde credibilidade. Esta skill resolve isso sem enganar ninguém.

## Ordem de prioridade (sempre)

1. **Fotos do próprio negócio.** O Leonardo salva de 5 a 15 fotos (aba "Do proprietário" do Maps, feed do Instagram) numa pasta, por exemplo `negocios/<nome>/fotos/`. Você **não** raspa Maps nem Instagram. Se a pasta não existir ou estiver vazia, peça as fotos antes de ir ao banco.
2. **Banco de imagens por nicho**, só para **detalhe e atmosfera**: mãos, ferramentas, materiais, texturas, arquitetura, cidade.
3. **Textura ou composição tipográfica** quando nada serve. Um slot nunca fica vazio nem com caixa cinza.

## Regras de honestidade

- Foto de banco **nunca** aparece como a equipe, os sócios, os clientes ou o prédio do negócio.
- Nada de rosto de banco para um negócio de pessoas reais (advogados, clínica). Prefira arquitetura, objetos e luz.
- Evite os clichês do nicho (lista `evitar` em `nichos/<nicho>.json`).
- Todo item de banco entra no manifesto com `substituir: true`. No fim, entregue a lista do que o cliente deve trocar.
- Protótipo com nome e dados reais do negócio: publicar só em link privado ou com `noindex` até o dono aprovar.

## Fluxo

Os comandos usam `node .claude/skills/imagens/scripts/imagens.mjs` (Node 18+; chamado abaixo de `imagens`). Rode na raiz do projeto da landing.

1. **Plano.** `imagens plan --nicho advocacia` mostra os slots, as buscas sugeridas e o que evitar. Se o nicho não existir em `nichos/`, copie `generico.json` para um arquivo novo e adapte.
2. **Fotos do cliente.** `imagens local --dir negocios/<nome>/fotos --out public/img`. Olhe cada foto (Read) e preencha o `alt` no manifesto. Descarte foto borrada, escura ou com pessoas que não devem aparecer.
3. **Completar com banco.** Para cada slot sem foto do cliente:
   - `imagens search --q "<busca em inglês>" --thumbs .imagens-tmp/thumbs --orientation landscape`
   - **Abra as miniaturas** (Read em cada `thumbFile`) e escolha. Descarte as com cara de banco, marca ou placa legível, rosto reconhecível, ou clichê do nicho.
   - `imagens fetch --candidate '<JSON do candidato>' --slot hero --out public/img/hero --alt "descrição em português"`
4. **Inserir na página** com `<picture>` (AVIF, WebP e fallback), `width`/`height`, `alt` real, `loading="lazy"` abaixo da primeira dobra e `fetchpriority="high"` na imagem do hero.
5. **Fechar.** `imagens manifest` lista o que substituir e os créditos. Coloque uma linha de crédito no rodapé quando a licença exigir (Wikimedia exige).

## Chaves e dependências

- `PEXELS_API_KEY` e `UNSPLASH_ACCESS_KEY` em variáveis de ambiente (nunca no código nem no Git). Sem elas, o script usa só o Wikimedia Commons. Confira os termos de cada API antes de usar em produção; o Unsplash pede que a página aponte o autor.
- Para gerar AVIF/WebP em vários tamanhos: `npm i -D sharp` no projeto. Sem o `sharp`, o script copia o arquivo original.
- Em ambientes com rede restrita, as buscas podem falhar; avise o usuário em vez de inventar imagens.

## Anti-slop

- Uma imagem **diferente** por slot; nada repetido.
- Mesma temperatura de cor e contraste entre as fotos; se destoarem, descarte ou aplique o mesmo tratamento.
- Sem legenda embaixo da imagem.
- Texto dentro de imagem gerada por IA: nunca.
