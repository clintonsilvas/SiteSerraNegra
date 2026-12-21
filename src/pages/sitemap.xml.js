import { loja, menu } from '../data/loja.js'
import { produtos } from '../data/produtos.js'

// Lista de páginas para o Google. Produto novo em produtos.js entra aqui sozinho.
export function GET() {
  const caminhos = ['/', ...menu.map((m) => m.url), '/email', ...produtos.map((p) => `/produtos/${p.slug}`)]
  const urls = caminhos.map((c) => `  <url><loc>${loja.url}${c}</loc></url>`).join('\n')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
