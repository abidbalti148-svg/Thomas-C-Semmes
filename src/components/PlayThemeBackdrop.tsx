import React from 'react';
import { PlayData } from '../types/story';
import { Cinematic3DBackdrop } from './Cinematic3DBackdrop';

interface PlayThemeBackdropProps {
  play: PlayData;
}

export const PlayThemeBackdrop: React.FC<PlayThemeBackdropProps> = ({ play }) => {
  return (
    <Cinematic3DBackdrop
      imageSrc={play.backdropImage ?? play.posterImage}
      fallbackPoster={play.posterImage}
      primaryColor={play.theme.primary}
      secondaryColor={play.theme.secondary}
      atmosphere={play.heroAtmosphere ?? 'stage-curtain'}
      alt={`${play.title} 3D scenic stage backdrop`}
    />
  );
};
