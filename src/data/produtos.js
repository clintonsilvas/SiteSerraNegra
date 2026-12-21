import loja from '../assets/img/frente.webp'
import patio from '../assets/img/hero.webp'
import fabrica from '../assets/img/fabrica.webp'
import producao from '../assets/img/fabric.webp'

const fotoLoja = { img: loja, alt: 'Fachada da loja Serra Negra Materiais para Construção em Alterosa' }
const fotoPatio = { img: patio, alt: 'Loja e pátio da Serra Negra com materiais empilhados' }
const fotoFabrica = { img: fabrica, alt: 'Blocos de cimento empilhados no pátio da fábrica da Serra Negra' }
const fotoProducao = { img: producao, alt: 'Produção de blocos de cimento dentro da fábrica da Serra Negra' }

// Cada item desta lista vira uma página em /produtos/<slug>.
export const produtos = [
  {
    slug: 'lajes-pre-moldadas',
    nome: 'Lajes pré-moldadas',
    resumo: 'Trilhos e lajotas para pisos e forros, com fabricação própria.',
    titulo: 'Laje pré-moldada em Alterosa e Sul de Minas',
    descricao:
      'Laje pré-moldada com trilhos e lajotas para piso e forro, de fabricação própria. Peça orçamento à Serra Negra, em Alterosa-MG, com entrega no Sul de Minas.',
    foto: fotoProducao,
    intro: [
      'A laje pré-moldada é montada na obra com trilhos de concreto e lajotas encaixadas entre eles. Depois da montagem, ela recebe a armadura e a capa de concreto que une todo o conjunto.',
      'Na Serra Negra, a laje é de fabricação própria. Você fala direto com quem produz, tira dúvidas sobre as medidas e combina a entrega com a mesma equipe.',
    ],
    itensTitulo: 'O que compõe a laje',
    itens: [
      { nome: 'Trilhos', texto: 'Também chamados de vigotas. São as peças de concreto armado que vencem o vão e recebem as lajotas.' },
      { nome: 'Lajotas', texto: 'Preenchem o espaço entre os trilhos e servem de forma para o concreto, o que reduz a madeira usada na obra.' },
      { nome: 'Capa de concreto', texto: 'Camada feita na obra, por cima das peças. É ela que trava a laje e distribui o peso.' },
    ],
    secoes: [
      {
        titulo: 'Laje de piso ou laje de forro?',
        paragrafos: [
          'A laje de forro cobre o último pavimento e recebe pouco peso. A laje de piso sustenta pessoas, móveis e paredes, por isso precisa de um dimensionamento mais forte.',
          'Se você pensa em construir um segundo andar no futuro, avise antes de fechar o pedido. Uma laje feita só para forro não deve ser usada como piso sem a avaliação de um engenheiro.',
        ],
      },
      {
        titulo: 'Cuidados na montagem',
        paragrafos: [
          'O escoramento deve estar pronto e nivelado antes de receber os trilhos. Ele só sai depois do prazo indicado pelo responsável da obra.',
          'As tubulações elétricas passam antes da concretagem. Nos primeiros dias, o concreto precisa ser molhado para curar bem e evitar trincas.',
        ],
      },
    ],
    orcamento: ['Medidas de cada cômodo, em metros', 'Se a laje é de piso ou de forro', 'Se haverá outro andar no futuro', 'Cidade e endereço da obra', 'Projeto estrutural, se você já tiver'],
    faq: [
      { p: 'Preciso de projeto para comprar a laje?', r: 'O projeto feito por um engenheiro é o caminho certo para definir a laje. Se você ainda não tem, fale com a gente pelo WhatsApp para saber por onde começar.' },
      { p: 'Como a laje é medida?', r: 'Em metros quadrados. Multiplique o comprimento pela largura de cada cômodo e some tudo. O apoio nas paredes também entra na conta, e a equipe confere isso com você.' },
      { p: 'A capa de concreto vem junto?', r: 'A capa é feita na obra, depois da montagem. Os materiais para ela, como cimento, areia e brita, você também encontra na loja.' },
    ],
    relacionados: ['material-bruto', 'artefatos-de-cimento'],
  },
  {
    slug: 'material-bruto',
    nome: 'Material bruto',
    resumo: 'Cimento, areia, brita, tijolos, telhas e vergalhões.',
    titulo: 'Cimento, areia, brita e tijolo em Alterosa',
    descricao:
      'Cimento, areia, brita, tijolos, telhas e vergalhões no atacado e varejo em Alterosa-MG. Peça orçamento pelo WhatsApp e receba na sua obra no Sul de Minas.',
    foto: fotoPatio,
    intro: [
      'O material bruto é a base de qualquer construção. É com ele que se faz a fundação, a estrutura, as paredes e o telhado.',
      'A Serra Negra vende no atacado e no varejo. Serve tanto para quem vai levantar uma casa inteira quanto para quem precisa de poucos sacos de cimento para uma reforma.',
    ],
    itensTitulo: 'O que você encontra',
    itens: [
      { nome: 'Cimento', texto: 'Para concreto, argamassa, contrapiso e reboco. Guarde os sacos em local seco e longe do chão.' },
      { nome: 'Areia', texto: 'A mais fina é usada em reboco. A média e a grossa vão melhor em concreto e assentamento.' },
      { nome: 'Brita', texto: 'Dá resistência ao concreto de fundações, pilares, vigas e lajes.' },
      { nome: 'Tijolos', texto: 'Para paredes de vedação e muros. A quantidade depende da medida do tijolo e da área da parede.' },
      { nome: 'Telhas', texto: 'Cada modelo pede uma inclinação mínima do telhado. Confirme isso antes de fazer a estrutura.' },
      { nome: 'Vergalhões', texto: 'O aço que arma o concreto. A bitola correta vem do projeto estrutural.' },
    ],
    secoes: [
      {
        titulo: 'Como calcular sem desperdício',
        paragrafos: [
          'Comece pela área. Para paredes, multiplique o comprimento pela altura e desconte portas e janelas. Para contrapiso e concreto, multiplique a área pela espessura para chegar aos metros cúbicos.',
          'É comum comprar um pouco a mais, por causa de quebras e recortes. Uma sobra perto de 10% costuma ser suficiente para tijolos e telhas.',
        ],
      },
      {
        titulo: 'Compre por etapa da obra',
        paragrafos: [
          'Nem tudo precisa chegar no primeiro dia. Cimento parado perde qualidade, e areia espalhada no terreno vira prejuízo na primeira chuva.',
          'O melhor é separar o pedido por fase: fundação, paredes, cobertura e reboco. Assim o material chega perto da hora de usar e ocupa menos espaço.',
        ],
      },
    ],
    orcamento: ['Lista de materiais ou etapa da obra', 'Quantidades, ou as medidas para calcular', 'Cidade e endereço da entrega', 'Se o caminhão consegue chegar até o local', 'Data em que você precisa do material'],
    faq: [
      { p: 'Vocês vendem em pequena quantidade?', r: 'Sim. A loja atende no varejo e no atacado.' },
      { p: 'Entregam areia e brita fora de Alterosa?', r: 'Fazemos entregas no Sul de Minas. Informe a cidade e a quantidade pelo WhatsApp para confirmar o prazo e o frete.' },
      { p: 'Podem me ajudar a calcular a quantidade?', r: 'Sim. Mande as medidas da obra e a equipe ajuda a montar a lista.' },
    ],
    relacionados: ['artefatos-de-cimento', 'tubos-e-conexoes'],
  },
  {
    slug: 'tubos-e-conexoes',
    nome: 'Tubos e conexões',
    resumo: 'Tubos, conexões e registros para água e esgoto.',
    titulo: 'Tubos e conexões em Alterosa, MG',
    descricao:
      'Tubos, conexões e registros para água e esgoto em Alterosa-MG. Monte a lista hidráulica da sua obra com a Serra Negra e peça orçamento pelo WhatsApp.',
    foto: fotoLoja,
    intro: [
      'A parte hidráulica fica escondida dentro da parede e debaixo do piso. Por isso vale escolher bem: trocar um cano depois custa muito mais do que comprar o certo antes.',
      'Na Serra Negra você monta a lista completa para água e esgoto, das principais marcas, e leva tudo de uma vez.',
    ],
    itensTitulo: 'O que você encontra',
    itens: [
      { nome: 'Tubos para água fria', texto: 'Levam a água da caixa até torneiras, chuveiros e descargas.' },
      { nome: 'Tubos para esgoto', texto: 'Têm diâmetro maior e trabalham com caimento, sem pressão.' },
      { nome: 'Conexões', texto: 'Joelhos, tês, luvas e reduções que mudam a direção ou a medida da tubulação.' },
      { nome: 'Registros', texto: 'Fecham a água de um ambiente sem desligar a casa toda.' },
    ],
    secoes: [
      {
        titulo: 'Água e esgoto usam peças diferentes',
        paragrafos: [
          'Os tubos de água fria aguentam pressão. Os de esgoto não foram feitos para isso, por isso um não substitui o outro.',
          'Para água quente também existe linha própria. Se a casa terá aquecedor, avise na hora do orçamento.',
        ],
      },
      {
        titulo: 'Antes de fechar a parede',
        paragrafos: [
          'Teste a tubulação com água antes do reboco. Um vazamento encontrado nessa hora se resolve em minutos.',
          'Tire fotos das paredes abertas com uma trena ao lado. Elas ajudam a não furar um cano quando você for instalar um armário.',
        ],
      },
    ],
    orcamento: ['Quantos banheiros, cozinhas e áreas de serviço', 'Se é obra nova ou reforma', 'Se haverá água quente', 'Lista do encanador, se você tiver', 'Foto da peça antiga, em caso de troca'],
    faq: [
      { p: 'Posso levar a peça antiga para comparar?', r: 'Pode, e ajuda bastante. Se preferir, mande uma foto com a medida pelo WhatsApp.' },
      { p: 'Vocês montam a lista de peças?', r: 'A equipe ajuda a montar a lista com base no projeto ou nas informações da obra. O encanador deve conferir antes da compra.' },
      { p: 'Vendem louças e torneiras também?', r: 'As louças estão na nossa linha de acabamento. Consulte os modelos disponíveis pelo WhatsApp.' },
    ],
    relacionados: ['acabamento', 'material-bruto'],
  },
  {
    slug: 'acabamento',
    nome: 'Acabamento',
    resumo: 'Tintas, revestimentos, iluminação, louças e acessórios.',
    titulo: 'Tintas, revestimentos e louças em Alterosa',
    descricao:
      'Tintas, revestimentos, iluminação, louças e acessórios para o acabamento da sua obra em Alterosa-MG. Visite a Serra Negra ou peça orçamento pelo WhatsApp.',
    foto: fotoLoja,
    intro: [
      'O acabamento é a parte da obra que todo mundo vê. É também onde o gasto costuma fugir do controle, porque são muitas escolhas pequenas.',
      'A Serra Negra reúne os itens de acabamento na mesma loja do material bruto. Fica mais fácil comparar, combinar e fechar tudo em um só pedido.',
    ],
    itensTitulo: 'O que você encontra',
    itens: [
      { nome: 'Tintas', texto: 'Para áreas internas e externas. O preparo da parede conta tanto quanto a tinta.' },
      { nome: 'Revestimentos', texto: 'Para pisos e paredes. Confira se a peça é indicada para o ambiente onde vai ser usada.' },
      { nome: 'Iluminação', texto: 'Itens para iluminar cada ambiente da casa.' },
      { nome: 'Louças', texto: 'Para banheiro, cozinha e área de serviço.' },
      { nome: 'Acessórios', texto: 'Os detalhes que completam o ambiente e facilitam o dia a dia.' },
    ],
    secoes: [
      {
        titulo: 'Quanto comprar de piso e de tinta',
        paragrafos: [
          'Para revestimento, calcule a área e some cerca de 10% para recortes. Em paginação diagonal, a sobra costuma ser maior. Compre tudo do mesmo lote, porque a cor pode variar de um para outro.',
          'Para tinta, some a área das paredes e multiplique pelo número de demãos. O rendimento aparece na embalagem e muda conforme a superfície.',
        ],
      },
      {
        titulo: 'A ordem certa evita retrabalho',
        paragrafos: [
          'Em geral, primeiro vem o revestimento, depois a primeira demão de tinta, as louças e a iluminação. A última demão fica para o final, quando ninguém mais vai encostar na parede.',
          'Espere o reboco secar bem antes de pintar. Parede úmida mancha e descasca.',
        ],
      },
    ],
    orcamento: ['Quais ambientes você vai acabar', 'Área de piso e de parede, em metros quadrados', 'Se o local é interno, externo ou molhado', 'Cores ou modelos que você já escolheu', 'Cidade da entrega'],
    faq: [
      { p: 'Posso ver os produtos na loja?', r: 'Sim. A loja fica na Avenida da Saudade, 49, em Alterosa. Abrimos de segunda a sexta das 6h30 às 17h30 e no sábado das 6h30 às 11h30.' },
      { p: 'Vale a pena guardar peças de sobra?', r: 'Vale. Guarde algumas peças do piso e do revestimento. Os modelos saem de linha e fica difícil achar igual para um conserto.' },
      { p: 'Quais são as formas de pagamento?', r: 'Aceitamos dinheiro, cartão e Pix.' },
    ],
    relacionados: ['tubos-e-conexoes', 'material-bruto'],
  },
  {
    slug: 'artefatos-de-cimento',
    nome: 'Artefatos de cimento',
    resumo: 'Blocos, canaletas, tubos, postes e moirões da nossa fábrica.',
    titulo: 'Blocos de cimento e artefatos em Alterosa',
    descricao:
      'Blocos de cimento, canaletas, tubos, postes e moirões direto da fábrica em Alterosa-MG. Atacado e varejo, com entrega no Sul de Minas. Peça orçamento.',
    foto: fotoFabrica,
    intro: [
      'Os artefatos de cimento da Serra Negra saem da nossa própria fábrica. São peças para paredes, muros, cercas e passagem de água.',
      'Comprar direto da fábrica facilita pedidos grandes: você combina a quantidade e a data com quem produz.',
    ],
    itensTitulo: 'O que fabricamos',
    itens: [
      { nome: 'Blocos', texto: 'Para paredes e muros. O bloco estrutural pode fazer parte da estrutura, quando o projeto prevê.' },
      { nome: 'Canaletas', texto: 'Blocos em forma de U. Recebem ferro e concreto para formar vergas e cintas de amarração.' },
      { nome: 'Tubos de cimento', texto: 'Usados em drenagem e passagem de água.' },
      { nome: 'Postes', texto: 'Peças de concreto armado para a sua obra ou propriedade.' },
      { nome: 'Moirões', texto: 'Para cercas em sítios, fazendas e lotes. Não apodrecem como a madeira.' },
    ],
    secoes: [
      {
        titulo: 'Quantos blocos por metro quadrado?',
        paragrafos: [
          'Um bloco com face de 39 × 19 cm, somado à junta de 1 cm, ocupa 40 × 20 cm na parede. Isso dá 12,5 blocos por metro quadrado.',
          'Exemplo: um muro de 10 metros de comprimento por 2 de altura tem 20 m². São 250 blocos, mais uma sobra para quebras e recortes.',
        ],
      },
      {
        titulo: 'Bloco estrutural ou de vedação',
        paragrafos: [
          'O bloco de vedação só fecha o espaço entre pilares e vigas. O bloco estrutural sustenta o peso da construção e exige projeto.',
          'Na dúvida, não troque um pelo outro. Fale com o engenheiro da obra ou com a nossa equipe antes de comprar.',
        ],
      },
    ],
    orcamento: ['Qual peça e qual medida', 'Quantidade, ou comprimento e altura da parede', 'Se o bloco é estrutural ou de vedação', 'Cidade e acesso para o caminhão', 'Data em que você precisa receber'],
    faq: [
      { p: 'Vocês vendem direto da fábrica?', r: 'Sim. Os artefatos de cimento são de fabricação própria, com venda no atacado e no varejo.' },
      { p: 'Quais medidas de bloco estão disponíveis?', r: 'As medidas variam conforme a produção. Peça a lista atual pelo WhatsApp (35) 3294-1140.' },
      { p: 'Fazem entrega em sítio e fazenda?', r: 'Entregamos no Sul de Minas. Conte como é o acesso ao local para a equipe planejar o caminhão.' },
    ],
    relacionados: ['muros-pre-moldados', 'lajes-pre-moldadas'],
  },
  {
    slug: 'muros-pre-moldados',
    nome: 'Muros pré-moldados',
    resumo: 'Fechamento de lotes e terrenos com montagem rápida.',
    titulo: 'Muro pré-moldado em Alterosa e Sul de Minas',
    descricao:
      'Muro pré-moldado para fechar lotes e terrenos com rapidez, limpeza e economia. Serra Negra, em Alterosa-MG, atende o Sul de Minas. Peça orçamento.',
    foto: fotoFabrica,
    intro: [
      'O muro pré-moldado chega à obra em peças prontas, que são encaixadas no terreno. A montagem é mais rápida do que a de um muro de tijolos e deixa menos entulho.',
      'É uma boa escolha para fechar lotes, dividir terrenos e proteger a obra desde o começo.',
    ],
    itensTitulo: 'Por que escolher o pré-moldado',
    itens: [
      { nome: 'Rapidez', texto: 'As peças chegam prontas. O tempo na obra fica quase todo na abertura dos furos e na montagem.' },
      { nome: 'Limpeza', texto: 'Usa pouca massa e gera pouco resto de material no terreno.' },
      { nome: 'Economia', texto: 'Menos etapas e menos desperdício ajudam a controlar o gasto total.' },
    ],
    secoes: [
      {
        titulo: 'Prepare o terreno',
        paragrafos: [
          'Confirme a divisa do lote antes de tudo, de preferência com a escritura e os marcos do terreno. Mudar um muro pronto custa caro e gera briga com vizinho.',
          'Retire mato e entulho da linha do muro. Se o terreno for inclinado, avise no orçamento, porque o muro precisa ser montado em degraus.',
        ],
      },
      {
        titulo: 'Muro de divisa não segura barranco',
        paragrafos: [
          'O muro pré-moldado comum serve para fechar e dividir. Ele não foi feito para conter terra.',
          'Se um dos lados é mais alto, o caso é de muro de arrimo e precisa do projeto de um engenheiro.',
        ],
      },
    ],
    orcamento: ['Comprimento total do muro, em metros', 'Altura desejada', 'Se o terreno é plano ou inclinado', 'Onde vão ficar portões e entradas', 'Cidade e endereço, com fotos se possível'],
    faq: [
      { p: 'Quanto custa um muro pré-moldado?', r: 'Depende do comprimento, da altura, do terreno e da distância. Mande essas informações pelo WhatsApp para receber o valor.' },
      { p: 'Vocês fazem a montagem?', r: 'O serviço é combinado no orçamento. Informe a cidade e as medidas para a equipe confirmar.' },
      { p: 'Dá para colocar portão?', r: 'Dá. Diga a largura e a posição do portão no orçamento, para as peças serem planejadas com esse espaço.' },
    ],
    relacionados: ['artefatos-de-cimento', 'material-bruto'],
  },
]
