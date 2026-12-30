import { IBM_Plex_Mono, Sora } from 'next/font/google'

// The .os shell's two extra faces, shared by /mastery and /mastery/enrol.
export const display = Sora({ subsets: ['latin'], variable: '--f-display', display: 'swap', weight: ['600'] })
export const mono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap', weight: '400', preload: false })
