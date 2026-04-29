export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  coverUrl: string;
}

export const tracks: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Gen-01',
    url: 'https://cdn.pixabay.com/audio/2022/03/15/audio_7314ef8529.mp3', // Synthwave
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'AI Gen-02',
    url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0ed2f5f65f.mp3', // Chillwave
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'AI Gen-03',
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_2473489b09.mp3', // Lo-fi
    coverUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400&h=400',
  },
];
