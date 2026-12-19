export const navigation = [
  { path: '/work', label: 'Work' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
]

export const projects = [
  {
    title: 'FetchN7',
    path: '/work/fetchn7',
    type: 'Windows Download Manager',
    description: 'FetchN7 captures downloads from Chrome and Edge. For supported files, it splits the transfer across two network connections and shows how much each one downloaded.',
    href: 'https://github.com/Nawanshu07/FetchN7-Download-Manager',
  },
  {
    title: 'Notch UnseenN7',
    path: '/work/notch-unseenn7',
    type: 'Windows Desktop',
    description: 'A floating notch that keeps media controls within reach while you work. Adjust its size and switch between frosted glass and pure black.',
    href: 'https://github.com/Nawanshu07/Notch-UnseenN7',
  },
  {
    title: 'Xwhispers',
    path: '/work/xwhispers',
    type: 'Web Application',
    description: 'A real-time chat app for private conversations. Socket.IO delivers new messages as they arrive, and Prisma stores the conversation history.',
    href: 'https://github.com/Nawanshu07/Chat-system',
    liveHref: 'https://xwhispers.vercel.app/',
  },
  {
    title: 'Virtual Voice Assistant',
    path: '/work/virtual-voice-assistant',
    type: 'Interaction & Automation',
    description: 'Desktop voice automation CLI with speech recognition, web search, and local command dispatch.',
    href: 'https://github.com/Nawanshu07/Voice-Assistant',
  },
  {
    title: 'Shake Sound',
    path: '/work/shake-sound',
    type: 'Android Application',
    description: 'Shake your phone to play a sound. Import audio, preview it, and adjust how much movement triggers playback.',
  },
  {
    title: 'YouTube Video Downloader',
    path: '/work/youtube-video-downloader',
    type: 'Python Utility',
    description: 'Paste a YouTube link, choose a video quality, and download the video with Python.',
    href: 'https://github.com/Nawanshu07/Youtube_Video_Downloader',
  },
  {
    title: 'Python Music Player',
    path: '/work/python-music-player',
    type: 'Software & Application',
    description: 'Terminal audio player with queue management and playback.',
    href: 'https://github.com/Nawanshu07/Music-Player',
  },
  {
    title: 'Netflix Clone',
    path: '/work/netflix-clone',
    type: 'Design & Development',
    description: 'Responsive dark-theme interface built with semantic HTML and modern CSS.',
    href: 'https://github.com/Nawanshu07/Netflix-UI-clone',
    liveHref: 'https://netflix-clone.nawanshu.dpdns.org/',
  },
]

export const pages = [
  { path: '/', label: 'Home' },
  ...navigation,
  ...projects.map(({ path, title }) => ({ path, label: title })),
]

export function findPage(pathname: string) {
  const path = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'
  return pages.find(page => page.path === path)
}

export function pageTitle(label: string) {
  return label === 'Home' ? 'Nawanshu — Student Developer' : `${label} — Nawanshu`
}
