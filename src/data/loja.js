// Dados da loja usados em todas as páginas. Mudou o telefone ou o horário? Altere só aqui.
export const loja = {
  nome: 'Serra Negra Materiais para Construção',
  url: 'https://serranegramc.com.br',
  desde: 1990,
  telefone: '(35) 3294-1140',
  telefoneLink: '+553532941140',
  whatsapp: '553532941140',
  email: 'serranegramc@gmail.com',
  cnpj: '17.267.006/0001-22',
  rua: 'Avenida da Saudade, 49',
  bairro: 'Cruzeiro',
  cidade: 'Alterosa',
  estado: 'MG',
  latitude: -21.2583,
  longitude: -46.1436,
  horarios: [
    { dias: 'Segunda a sexta', horas: '6h30 às 17h30' },
    { dias: 'Sábado', horas: '6h30 às 11h30' },
    { dias: 'Domingo', horas: 'Fechado' },
  ],
  pagamento: ['Dinheiro', 'Cartão', 'Pix'],
  mapa: 'https://www.google.com/maps/place/Serra+Negra+Materiais+para+Constru%C3%A7%C3%A3o+LTDA/@-21.2582832,-46.1437887,19.5z',
  mapaEmbutido:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1105.4665672402161!2d-46.143608701214426!3d-21.258341918422826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b5e1fe9cafee17%3A0xf1ce0bf7ccc2b8b!2sSerra%20Negra%20Materiais%20para%20Constru%C3%A7%C3%A3o%20LTDA!5e0!3m2!1spt-BR!2sbr!4v1714507007999!5m2!1spt-BR!2sbr',
  redes: [
    { nome: 'Instagram', url: 'https://www.instagram.com/serranegra.mc/' },
    { nome: 'Facebook', url: 'https://www.facebook.com/Serra.negra.mc1990/' },
    {
      nome: 'LinkedIn',
      url: 'https://www.linkedin.com/company/serra-negra-materiais-para-constru%C3%A7%C3%A3o-ltda/about/',
    },
  ],
}

export const numeros = [
  { valor: '1990', texto: 'ano em que a loja abriu' },
  { valor: '+8.367', texto: 'clientes atendidos' },
  { valor: '+14.523', texto: 'produtos em estoque' },
  { valor: '29', texto: 'colaboradores' },
]

export const menu = [
  { nome: 'Produtos', url: '/produtos' },
  { nome: 'Sobre', url: '/sobre' },
  { nome: 'Time', url: '/time' },
  { nome: 'Dados', url: '/dados' },
  { nome: 'Contato', url: '/contato' },
]

export function linkWhatsapp(mensagem = 'Olá, gostaria de fazer um orçamento.', numero = loja.whatsapp) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
}
