# Movimento e interação (padrões do emilkowalski/skills)

Origem: github.com/emilkowalski/skills (skill `emil-design-eng` e relacionadas).

## Animar ou não?

| Frequência de uso | Decisão |
|---|---|
| Centenas de vezes por dia (atalhos, paleta de comandos) | Sem animação |
| Dezenas (hover, navegação em lista) | Remover ou reduzir muito |
| Ocasional (modal, drawer, toast) | Animação padrão |
| Rara (onboarding, celebração) | Pode ter encanto |

Toda animação responde "por que isso se move?": consistência espacial, indicar estado, explicar, dar feedback ou evitar mudança brusca. "Fica bonito" não basta para algo visto com frequência. Em landing page, o hero e os momentos marcantes são a exceção a favor da animação.

## Curva e duração

- Entrada e saída: **ease-out**. Movimento na tela: **ease-in-out**. Hover/cor: **ease**. Movimento constante: **linear**.
- **Nunca ease-in em UI**: começa devagar e a interface parece lenta.
- Use curvas próprias, mais fortes que as nativas:
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Duração: botão 100-160ms; tooltip 125-200ms; dropdown 150-250ms; modal/drawer 200-500ms. UI fica abaixo de 300ms. Conteúdo de marketing pode ser mais longo.

## Detalhes que se acumulam

- Botão afunda ao clicar (`scale` por volta de 0.97), com transição curta.
- Nunca anime a partir de `scale(0)`: comece em 0.95 com opacidade 0.
- Popover nasce da origem do gatilho (`transform-origin` no ponto de abertura).
- Tooltips: depois do primeiro, os seguintes aparecem sem atraso.
- Prefira **transições CSS** a keyframes quando o elemento pode ser interrompido.
- Entradas com `@starting-style`; blur leve para disfarçar transições imperfeitas.
- Escalonamento (stagger): atrasos curtos e crescentes, nunca longos.
- Sombras semitransparentes em vez de borda sólida.

## Desempenho e acessibilidade

- Anime só `transform` e `opacity` quando possível.
- Animações CSS aguentam melhor carga que JS; para controle por código, use WAAPI.
- `prefers-reduced-motion`: troque movimento por fade ou remova.
- Hover só em dispositivo que tem hover (`@media (hover: hover)`).
- Teste em câmera lenta para achar saltos.

## Bibliotecas recomendadas (lista curada do autor)

Primitivos acessíveis: base-ui. Animação geral: motion. Números animados: NumberFlow. Toasts: Sonner. Paleta de comandos: cmdk. Drawers: Base UI Drawer. Só adicione se o projeto ainda não tiver equivalente; não troque dependência existente sem pedido.
