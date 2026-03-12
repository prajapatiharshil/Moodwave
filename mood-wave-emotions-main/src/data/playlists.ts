import { MoodType } from '@/contexts/MoodContext';

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  mood: MoodType;
  cover: string;
}

const COVERS = [
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1571974599782-87624638275e?w=200&h=200&fit=crop',
];

const trackNames: Record<MoodType, string[][]> = {
  happy: [['Golden Hour', 'JVKE'], ['Walking on Sunshine', 'Katrina'], ['Happy', 'Pharrell'], ['Good as Hell', 'Lizzo'], ['Best Day', 'Taylor'], ['On Top of the World', 'Imagine Dragons']],
  sad: [['Someone Like You', 'Adele'], ['Fix You', 'Coldplay'], ['Hurt', 'Johnny Cash'], ['All Too Well', 'Taylor'], ['Let Her Go', 'Passenger'], ['The Night We Met', 'Lord Huron']],
  chill: [['Weightless', 'Marconi Union'], ['Sunset Lover', 'Petit Biscuit'], ['Breathe', 'Télépopmusik'], ['Intro', 'The xx'], ['Dreamland', 'Glass Animals'], ['Ocean Eyes', 'Billie Eilish']],
  focus: [['Experience', 'Ludovico'], ['Time', 'Hans Zimmer'], ['Clair de Lune', 'Debussy'], ['Gymnopédie', 'Erik Satie'], ['Interstellar', 'Hans Zimmer'], ['Arrival', 'Max Richter']],
  romantic: [['All of Me', 'John Legend'], ['Perfect', 'Ed Sheeran'], ['Thinking Out Loud', 'Ed Sheeran'], ['At Last', 'Etta James'], ['Love Story', 'Taylor'], ['Make You Feel', 'Alina Baraz']],
  angry: [['In the End', 'Linkin Park'], ['Killing in the Name', 'RATM'], ['Break Stuff', 'Limp Bizkit'], ['Bulls on Parade', 'RATM'], ['Chop Suey!', 'SOAD'], ['Given Up', 'Linkin Park']],
  energetic: [['Levels', 'Avicii'], ['Titanium', 'David Guetta'], ['Stronger', 'Kanye'], ['Eye of the Tiger', 'Survivor'], ['Can\'t Hold Us', 'Macklemore'], ['Lose Yourself', 'Eminem']],
  relaxed: [['Banana Pancakes', 'Jack Johnson'], ['Better Together', 'Jack Johnson'], ['Here Comes the Sun', 'Beatles'], ['Somewhere Over', 'Israel K'], ['Three Little Birds', 'Bob Marley'], ['Lazy Song', 'Bruno Mars']],
};

export function getTracksForMood(mood: MoodType): Track[] {
  return trackNames[mood].map(([title, artist], i) => ({
    id: `${mood}-${i}`,
    title,
    artist,
    duration: `${3 + Math.floor(Math.random() * 2)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    mood,
    cover: COVERS[i % COVERS.length],
  }));
}
