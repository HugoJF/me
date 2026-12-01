export type MedalPlace = 'Gold' | 'Silver' | 'Bronze'

export interface Medal {
  place: MedalPlace
  beer: string
  category: string
  competition: string
  year: number
  url: string
}

export const medals: Medal[] = [
  {
    place: 'Gold',
    beer: 'Witbier',
    category: 'Belgian Ale',
    competition: 'Concurso Estadual AcervA MS',
    year: 2026,
    url: 'https://beerawardsplatform.com/concurso-estadual-acerva-ms-2026/results',
  },
  {
    place: 'Silver',
    beer: 'Munich Helles',
    category: 'Pale Malty European Lager',
    competition: 'Concurso Estadual AcervA MS',
    year: 2026,
    url: 'https://beerawardsplatform.com/concurso-estadual-acerva-ms-2026/results',
  },
  {
    place: 'Gold',
    beer: 'Vienna Lager',
    category: 'Amber Bitter European Beer',
    competition: 'XIX Concurso Nacional das ACervAs',
    year: 2026,
    url: 'https://beerawardsplatform.com/xix-concurso-nacional-das-acervas/results',
  },
  {
    place: 'Silver',
    beer: 'Munich Helles',
    category: 'Pale Malty European Lager',
    competition: '2º Copa Centro Oeste de Cervejeiros Caseiros',
    year: 2025,
    url: 'https://beerawardsplatform.com/2-copa-centro-oeste-de-cervejeiros-caseiros/results',
  },
]
