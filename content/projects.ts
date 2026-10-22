import type { StaticImageData } from 'next/image'
import gameHostingPanel from '@/public/projects/game-hosting-panel.png'
import cacheSimulator from '@/public/projects/cache-simulator.png'
import callAdminMiddleware from '@/public/projects/calladmin-middleware.png'

export const projectTags = [
  'Counter-Strike',
  'Brewing',
  'Computer vision',
  'Minecraft',
  'Game servers',
  'Cloud',
  'Low-level',
  'Twitch',
  'Home',
] as const

export type ProjectTag = (typeof projectTags)[number]

export interface Project {
  repo: string
  blurb: string
  tags: ProjectTag[]
  private?: boolean
  homepage?: string
  featured?: FeaturedDetails
}

export interface FeaturedDetails {
  description: string
  image: StaticImageData
}

export type FeaturedProject = Project & { featured: FeaturedDetails }

export function isFeatured(project: Project): project is FeaturedProject {
  return Boolean(project.featured)
}

export const projects: Project[] = [
  {
    repo: 'game-hosting-panel',
    blurb: 'Rent game servers in seconds, on top of Pterodactyl.',
    tags: ['Game servers'],
    featured: {
      description:
        'A reselling platform for game servers. Local HTTP caching cuts install times, deduplicating filesystems pack more servers per node, and servers migrate between nodes with minimal downtime.',
      image: gameHostingPanel,
    },
  },
  {
    repo: 'cache-simulator',
    blurb: 'Teaching tool for caches, fed by traces of real programs.',
    tags: ['Low-level'],
    featured: {
      description:
        'A browser-based cache simulator for computer architecture classes, with Valgrind-based tooling to trace real programs as input. Published as CacheLab at IEEE Frontiers in Education 2025.',
      image: cacheSimulator,
    },
  },
  {
    repo: 'calladmin-middleware',
    blurb: 'Player reports with automatic demo recording.',
    tags: ['Counter-Strike'],
    featured: {
      description:
        'Report handling for Counter-Strike servers. When a player is reported, the match demo is downloaded, rendered to video and attached to the report, so admins review footage instead of guessing.',
      image: callAdminMiddleware,
    },
  },
  { repo: 'cs2-radar-matching', blurb: 'Aligns CS2 radar images using homography.', tags: ['Counter-Strike', 'Computer vision'] },
  { repo: 'csgo-pipeline', blurb: 'Event ingestion for CS:GO servers over UDP and Redis.', tags: ['Counter-Strike'] },
  { repo: 'vip-admin-2', blurb: 'Subscriptions synced to every server.', tags: ['Counter-Strike'] },
  { repo: 'payment-system', blurb: 'One billing API for MercadoPago, PayPal and in-game items.', tags: ['Counter-Strike'] },
  { repo: 'csgo-sessions', blurb: 'Player session statistics for CS:GO servers.', tags: ['Counter-Strike'] },
  { repo: 'fps-booster', blurb: 'SourceMod plugin that mutes distant gunfire for higher FPS.', tags: ['Counter-Strike'] },
  { repo: 'aws-gaming', blurb: 'Self-hosted game server control plane on ECS.', tags: ['Game servers', 'Cloud'] },
  { repo: 'aws-spot-gaming', blurb: 'Game servers on EC2 spot instances with AWS CDK.', tags: ['Game servers', 'Cloud'] },
  { repo: 'minecraft-aws-server-control-panel-frontend', blurb: 'On-demand Minecraft servers with a small control panel.', tags: ['Minecraft', 'Cloud'] },
  { repo: 'minecraft-autoreplanter', blurb: 'Spigot plugin that replants crops as you harvest.', tags: ['Minecraft'] },
  { repo: 'minecraft-itemsorter', blurb: 'Sorts chests using item frames and signs.', tags: ['Minecraft'] },
  { repo: 'twitch-clip-downloader', blurb: 'Backs up every clip of a channel, with metadata.', tags: ['Twitch'] },
  { repo: 'twitch-game-predictor', blurb: 'Guesses the game on stream from video frames.', tags: ['Twitch', 'Computer vision'] },
  { repo: 'surfExtractor', blurb: 'SURF features from microscope images, for WEKA.', tags: ['Computer vision'] },
  { repo: 'polenDetector', blurb: 'Segments pollen grains in raw microscope images.', tags: ['Computer vision'] },
  { repo: 'tomasulo-simulator', blurb: 'Step-by-step Tomasulo algorithm in the browser.', tags: ['Low-level'] },
  { repo: 'chip-8', blurb: 'Tiny CHIP-8 emulator that decodes with regular expressions.', tags: ['Low-level'] },
  { repo: 'firefly-cli', blurb: 'gh-style command line for Firefly III finances.', tags: ['Home'] },
  { repo: 'drawer-planner', blurb: 'Plans Gridfinity bins for a drawer.', tags: ['Home'] },
  { repo: 'cloudex-usage', blurb: 'Claude Code and Codex limits in the GNOME panel.', tags: ['Home'] },
  { repo: 'brejas', private: true, homepage: 'https://brejas.hugo.dev.br', blurb: 'Tap list for friends, read from Brewfather.', tags: ['Brewing'] },
  { repo: 'openbrew-playground', private: true, blurb: 'Recipe editor that solves malt, hop and water targets.', tags: ['Brewing'] },
  { repo: 'brewfather-mcp', private: true, blurb: 'Lets an AI assistant read my batches.', tags: ['Brewing'] },
  { repo: 'refractometer-reader', blurb: 'Reads a refractometer scale from a photo.', tags: ['Brewing', 'Computer vision'] },
  { repo: 'ibt-exporter', blurb: 'Thermometer readings into Prometheus.', tags: ['Brewing'] },
  { repo: 'brewfather-fermentation-notification', blurb: 'Brewfather fermentation notifications via ntfy.', tags: ['Brewing'] },
  { repo: 'tubing-oxygen-permeability-calculator', blurb: 'Estimates oxygen ingress through beer lines.', tags: ['Brewing'] },
]

export function projectHref(project: Project) {
  return project.private ? project.homepage : `https://github.com/HugoJF/${project.repo}`
}
