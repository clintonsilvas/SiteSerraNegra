import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://serranegramc.com.br',
  trailingSlash: 'never',
  compressHTML: true,
  // Gera sobre.html, produtos.html, produtos/muros-pre-moldados.html...
  // O Firebase mostra essas páginas sem o ".html" na URL (cleanUrls).
  build: { format: 'file', inlineStylesheets: 'always' },
})
