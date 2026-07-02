/**
 * Curated YouTube video IDs shown as vertical "shorts" while the fake AI
 * pretends to think hard (High level only). Add more embeddable IDs here.
 */
export const BRAINROT_VIDEO_IDS: string[] = [
  'aH1dx3_UTBQ',
  '924zPhKxkjA',
  'nYx-2PbomEY',
  'RcxvIP63CEU',
  '-_P9Y8wSfpQ',
  '8KMq2B_bnzc',
  'Hh75MdyzzDQ',
  'nxI_xcOwnos',
  'a-88GJpHGho',
  'tyOy6i-jb_M',
  'tWr6VLM-f7I',
  'p-DdRiEQMKg',
  'dgqBXrAJxT0',
  'vV4bxO411tg',
  'eovtu6z42Cg',
  'SJPtnPVnVaA',
  'DEjqvNNutqI',
  'X0wRtQZSB-o',
  'rwRYw2eUxUs',
  'qFynNX1fHeE',
  'vh91OjgW7VQ',
  'tKJk6JEuH0A',
  'qN0Wp_70qj0',
  'wn9iRBfaHAY',
  'kmfS7221ctA',
  'kITe2o-j-x8',
  'zKPvtAEZd5k',
  '4agYKkuCx90',
  'pVYAn_EHCjA',
  'S-596HvEb8M',
  'OjoDDQngyRQ',
  'JIVDT0dh41c',
  'btAxs0raRos',
  'vqCFS589fG8',
  'DcRq5Z_Dt6g',
  'Mq6BHiYbq00',
  'FDjh_TYzTb0',
  'N21zeQ-SsFc',
]

/** Build a looping, chrome-free embed URL for a given video id. */
export function embedUrl(id: string, opts: { muted?: boolean } = {}): string {
  const { muted = true } = opts
  const params = new URLSearchParams({
    autoplay: '1',
    mute: muted ? '1' : '0',
    loop: '1',
    playlist: id, // required for `loop` to work on a single video
    controls: '0',
    playsinline: '1',
    modestbranding: '1',
    rel: '0',
  })
  return `https://www.youtube.com/embed/${id}?${params.toString()}`
}

/** Random video id, or null if the list is empty. */
export function randomBrainrotId(): string | null {
  if (BRAINROT_VIDEO_IDS.length === 0) return null
  return BRAINROT_VIDEO_IDS[
    Math.floor(Math.random() * BRAINROT_VIDEO_IDS.length)
  ]
}
