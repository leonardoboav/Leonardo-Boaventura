# Layout e composição (padrões do taste-skill)

Origem: github.com/Leonxlnx/taste-skill. Resumo dos padrões, em palavras próprias.

## O tipo de negócio decide tudo

| Negócio | Tipo | O que lidera a página |
|---|---|---|
| App, SaaS, IA, ferramenta de dev, fintech | software | A própria interface do produto, em HTML real, mostrando o que ele faz |
| Jogo ou estúdio de jogo | gaming | Arte-chave do mundo do jogo; nome no h1; linha de lançamento |
| Hardware, dispositivo | tech | Fotos do produto e do uso; peças em detalhe |
| Produto físico (cadeira, bike, café online) | produto | O produto grande, inteiro, num fundo que contrasta |
| Clínica, escritório, agência, estúdio criativo | serviço | Pessoas, ambiente, trabalho feito |
| Café, padaria, loja, hotel pequeno, academia | lugar | Fotografias; bloco de visita (endereço, horário) na segunda tela |

Um negócio que também abre a porta ou ensina (ateliê, padaria com loja online) é **lugar**.

## Efeitos só onde o assunto é técnico

Shaders, cenas 3D, fundos animados e loops: **apenas** para software, IA, ferramentas de dev, jogos, fintech e hardware. Café, padaria, clínica e loja local ganham fotografia, cor chapada e tipografia. Esse é o ponto que mais separa uma página "de gente" de uma "de IA".

## Plano por tipo

- **Lugar:** fotos lideram (12 a 20 na página completa). Hero com foto. Oferta e lugar usam composições diferentes, nunca duas seções em volta da mesma imagem. Um momento tipográfico (nome ou endereço em tamanho grande). Um botão principal por tela. Texto de lista em 16px.
- **Produto e serviço:** fotos lideram, duas ou mais por tela numa página de produto. Fundo chapado e uma faixa de marca. Sem gradiente, grão ou cena. O produto aparece **grande** (maior parte do quadro), nunca pequeno num painel cinza arredondado.
- **Todo produto:** uma imagem **diferente** por seção; cada promessa do título aparece em imagem (uma bike familiar mostra o assento infantil); a cor escolhida troca a imagem; nenhum fato dito duas vezes.
- **Software/tech:** a UI real do produto num único quadro de app (um revisor de código mostra um diff vermelho e verde com o botão de aceitar), nunca um dashboard genérico. Cards com fragmentos de UI e diagramas pequenos. 60 a 80 palavras por tela fora das telas de UI.
- **Um objeto nunca carrega a página.** O objeto do hero aparece no hero e em no máximo mais duas seções; o resto usa outros tipos de visual.

## Ritmo e estrutura

- Hero sozinho na primeira tela; cada seção ocupa uma ou duas telas.
- Cada seção usa uma composição diferente (nada de repetir a mesma estrutura).
- Um fundo de contraste por página, não vários.
- Ícones reais e coloridos para ferramentas conhecidas (o ícone verdadeiro do produto, nunca um desenho aproximado).
- Pequenos diagramas em cards (hub com ramos; uma entrada, um processador e três faixas paralelas).

## Conteúdo e privacidade nos exemplos

- Endereço só rua e bairro, sem número, CEP ou coordenadas.
- Sem CNPJ ou registros; telefone em formato fictício; contatos em domínio `.example`.
- Créditos de licença de fotos numa linha só no rodapé.
- Faltando fotos do cliente: use fotos de banco licenciadas do mesmo tipo de coisa e **liste** cada uma no relatório final, para o cliente substituir.
