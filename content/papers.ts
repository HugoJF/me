export interface Paper {
  title: string
  authors: string
  venue: string
  year: number
  url: string
}

export const papers: Paper[] = [
  {
    title: 'CacheLab: Enhancing Memory Hierarchy Learning Through Interactive Exploration',
    authors: 'Hugo Jeller Ferreira, Vinícius Shinohara, Gregório Koslinksi, Liana Duenha',
    venue: 'IEEE Frontiers in Education Conference (FIE)',
    year: 2025,
    url: 'https://doi.org/10.1109/FIE63693.2025.11328392',
  },
  {
    title: 'Histogramas de Palavras Visuais com Atributos de Cor, Forma e Textura para Contagem de Polens',
    authors: 'Hugo Jeller Ferreira, Hemerson Pistori',
    venue: 'Undergraduate research (PIBIC), UCDB',
    year: 2014,
    url: 'http://www.gpec.ucdb.br/pistori/orientacoes/planos/hugo2014.pdf',
  },
]
