import { Heart, Github, Twitter, Instagram } from 'lucide-react';

const MoodFooter = () => {
  const socials = [
    { icon: Twitter, label: 'Twitter' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Github, label: 'GitHub' },
  ];

  return (
    <footer className="pb-24 pt-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-xs text-foreground/30">
            <a href="#" className="hover:text-foreground/60 transition-colors">About</a>
            <a href="#" className="hover:text-foreground/60 transition-colors">Contact</a>
            <a href="#" className="hover:text-foreground/60 transition-colors">Privacy</a>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-foreground/20">
            Made with <Heart size={12} className="text-destructive" /> for music lovers
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-8 h-8 rounded-full glass flex items-center justify-center text-foreground/30 hover:text-foreground hover:glow-border transition-all"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MoodFooter;
