import MoodNavbar from '@/components/MoodNavbar';
import MoodBackground from '@/components/MoodBackground';
import MoodSelector from '@/components/MoodSelector';
import PlaylistSection from '@/components/PlaylistSection';
import MusicPlayer from '@/components/MusicPlayer';
import MoodHistory from '@/components/MoodHistory';
import MoodFooter from '@/components/MoodFooter';
import { useMood } from '@/contexts/MoodContext';

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <MoodBackground />
      <MoodNavbar />
      <MoodSelector />
      <PlaylistSection />
      <MoodHistory />
      <MoodFooter />
      <MusicPlayer />
    </div>
  );
};

export default Index;
