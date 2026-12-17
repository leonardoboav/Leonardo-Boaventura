# Regras do Leonardo (têm prioridade sobre os outros arquivos)

Vêm da skill `/designer` original dele, baseada na `frontend-design` da Anthropic e reescrita com o método de referências.

## Princípio

Telas com cara de produto feito por gente, não "cara de IA": **olhar referência real antes de desenhar**, escolher uma direção e executá-la com cuidado em cada detalhe.

## Quando usar as referências

- Pedido de aparência: "melhore essa UI", "deixe mais bonito", "mude a visualização", "redesenhe", "moderniza", "está feio", "dá uma cara melhor".
- Tela nova de um tipo que esteja no mapa abaixo.
- **Não** use para correção pontual (botão desalinhado, texto cortado): corrija direto. A skill `ui-ux` cobre esse tipo, se existir no ambiente.

## Regra do projeto vence

Leia `CLAUDE.md`, `DESIGN.md` ou os tokens existentes e veja se há telas marcadas como intocáveis. Num produto com identidade própria, "mais bonito" quer dizer evoluir dentro da marca, não trocar a marca.

## Mapa de referências

| Tipo de tela | Onde olhar |
|---|---|
| Landing page, site institucional, hero, seções de venda | **land-book.com**, **saaspo.com** (SaaS: preço, recursos, depoimentos), **inspora.design** (`/?category=Web`, `/websites`) |
| Rodapé | **footer.design**: por estilo em `/styles/<estilo>` (dark, typographic, grid, cards, animated, large-type…) ou tudo em `/browse` |
| Painel, dashboard, tabela, gráfico, formulário, configurações, calendário, finanças | **boardui.com** (`/pt-br/templates/<slug>`, `/pt-br/components/<slug>`) |
| Interface de IA: chat, agente, chamada de ferramenta, aprovação | **affectui.com** (`/components`, `/screens`, `/blocks`), **boardui.com** (template de chat), **bencho.dev** |
| Microinteração: hover, pressionar, arrastar, carregamento, digitação | **bencho.dev** (`/blocks/<slug>`, organizado por gesto) |
| App de celular: gesto, transição, onboarding, estado vazio, loading, paywall | **60fps.design** (`/shots/filter/<filtro>`, `/apps/category/<categoria>`) |
| Textura, shader, cursor, mockup, ícone, kit de UI | **horizonx.so** (`/explore`, `/textures/<slug>`, `/tools/<slug>`) |
| Marca, logo, ilustração, 3D, motion | **inspora.design** (`/?category=Branding`, `Motion`, `Illustration`, `3D`; `/logos`) |

## Como coletar

1. Escolha 2 a 3 sites do mapa conforme o tipo de tela.
2. Abra pelo Chrome (skill `chrome-direto`, se existir) e olhe **4 a 8 exemplos** parecidos com o caso, pagos e gratuitos. Land-book e saaspo recusaram leitura automática (testado em 11/12/2026): use o navegador, não o WebFetch.
3. Anote o que tirar de cada um: estrutura, hierarquia, tipografia, ritmo dos espaços, cor, movimento. **Guarde o link.** O objetivo é extrair princípios, não imitar um site.
4. Proponha a direção em poucas linhas, citando as referências com link: tom, tipografia, paleta, disposição e a ideia que marca a tela.
   - Mudança grande (tela inteira, nova identidade): espere o ok do usuário antes de construir.
   - Mudança pequena: siga e mostre o resultado.

Neste container, sem o Chrome conectado, os sites do mapa podem estar bloqueados pela rede. Diga isso ao usuário em vez de inventar o que viu.

## Itens pagos também são referência

As prévias pagas aparecem sem login (catálogo do horizonx, componentes e telas Pro do affectUI, componentes e templates Pro do boardui). Use-as como referência, junto com as gratuitas.

- **Só a prévia pública.** Não baixe, não contorne paywall nem login, não copie código, `.fig` ou asset. Leve o princípio e construa do zero na stack do projeto.
- Se o usuário quiser o item em si, diga qual é e quanto custa. A compra é decisão dele.

## Licença: olhar não é copiar

- Não copie layout inteiro, texto, imagem ou ilustração de um site; combine princípios de várias fontes.
- Código ou asset de terceiros só entra se for gratuito e open source (por exemplo, itens do affectUI com licença MIT), **com acordo do usuário**, respeitando a licença e sem dependência nova que o projeto não queira.

## Direção visual (decida e diga antes de codar)

- **Propósito:** que problema a tela resolve e quem a usa.
- **Tom:** um só, levado até o fim (editorial, refinado e luxuoso, minimalista rigoroso, brutalista, orgânico, retrô, lúdico, industrial). Minimalismo e maximalismo funcionam; ficar no meio do caminho, não.
- **A marca da tela:** o detalhe de que a pessoa vai lembrar.

Depois, cada camada:

- **Tipografia:** fonte de título com personalidade e uma de texto legível. Evite Inter, Roboto, Arial e a do sistema, e não repita a mesma escolha (como Space Grotesk) entre projetos.
- **Cor:** paleta coesa em variáveis CSS, uma cor dominante e acentos fortes. Confira contraste WCAG AA.
- **Espaço e composição:** ritmo de espaçamento consistente, hierarquia legível de relance. Quando couber: assimetria, sobreposição, quebra de grade, respiro generoso. Em telas de trabalho, densidade controlada.
- **Movimento:** poucos momentos bem orquestrados (entrada em sequência na carga, hover que surpreende). HTML: CSS. React: Motion, se o projeto já tiver. Respeite `prefers-reduced-motion`.
- **Fundo e detalhe:** profundidade e atmosfera no lugar da cor chapada, quando o tom pedir (gradiente de malha, ruído, padrão geométrico, camadas translúcidas, sombras marcadas, grão).

A complexidade acompanha a direção: tela maximalista pede código elaborado e mais animação; minimalista pede contenção e precisão.

## Evitar a cara de IA

- Degradê roxo sobre fundo branco.
- Fonte genérica e grade de cards toda igual.
- Ícone em círculo colorido em cima de cada card.
- Sombra e arredondamento iguais em tudo.
- Layout previsível que serviria a qualquer produto.
- Duas telas do mesmo pedido saindo iguais: varie entre claro e escuro, fontes e estéticas, conforme o contexto.

## Verificação e entrega

- Compare **antes e depois com screenshot**, no celular e no desktop.
- Performance (regras da `/aplicar-performance`, se existir): fontes só com os pesos usados, imagens em AVIF/WebP, animação barata, nada pesado na primeira dobra.
- Entregue: código funcionando na stack do projeto; screenshots antes/depois; referências usadas, com link e o que veio de cada uma; o que ficou de fora e por quê (licença, performance, regra do projeto).
