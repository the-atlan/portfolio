import './avara.css';
import { AvaraAudioProvider } from '@/components/projects/avara/AvaraAudio';

export default function AvaraLayout({ children }: { children: React.ReactNode }) {
  return (
    <AvaraAudioProvider>
      <div className="dark bg-background text-foreground [color-scheme:dark]">
        {children}
      </div>
    </AvaraAudioProvider>
  );
}