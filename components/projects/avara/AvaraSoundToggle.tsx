'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { useAvaraAudio } from './AvaraAudio';
import { Switch } from '@/components/ui/switch';

export function AvaraSoundToggle() {
  const { soundOn, toggle } = useAvaraAudio();

  return (
    <Switch
      checked={soundOn}
      onCheckedChange={toggle}
      checkedIcon={<Volume2 aria-hidden className="size-4" />}
      uncheckedIcon={<VolumeX aria-hidden className="size-4" />}
    />
  );
}