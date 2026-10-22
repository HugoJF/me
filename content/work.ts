export interface WorkHighlight {
  repo: string
  blurb: string
}

export interface Work {
  title: string
  org: string
  from: number
  to?: number
  summary: string
  highlights?: WorkHighlight[]
}

export const work: Work[] = [
  {
    title: 'Software Engineer',
    org: 'at CESAR',
    from: 2022,
    summary: 'Fullstack development on client projects, with Ember.js and Ruby on Rails, and React and Java.',
  },
  {
    title: 'Fullstack Developer',
    org: 'at Tokenlab · started as intern',
    from: 2021,
    to: 2022,
    summary: 'Frontend in Angular and React, backend in NestJS and Serverless, and the AWS infrastructure for internal projects.',
  },
  {
    title: 'Fullstack & Infrastructure Engineer',
    org: 'Independent',
    from: 2017,
    to: 2021,
    summary:
      'Ran a network of public Counter-Strike: Global Offensive servers end to end: three bare-metal machines, the software around them, payments, player support and finances.',
    highlights: [
      { repo: 'payment-system', blurb: 'MercadoPago, PayPal and in-game items' },
      { repo: 'vip-admin-2', blurb: 'Subscriptions synced to every server' },
      { repo: 'calladmin-middleware', blurb: 'Reports with automatic demo recording' },
      { repo: 'csgo-pipeline', blurb: 'Event ingestion over UDP and Redis' },
      { repo: 'csgo-sessions', blurb: 'Player session statistics' },
      { repo: 'csgo-ansible-playbooks', blurb: 'Server provisioning and deploys' },
    ],
  },
]
