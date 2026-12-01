export type RouteId =
  | '/'
  | '/sunshine-and-sinkholes'
  | '/square-grouper'
  | '/intelligent-life'
  | '/hoa'
  | '/i-dream-of-jimmy'
  | '/the-waffle-hut'
  | '/hurricane-helga'
  | '/about'
  | '/playwright';

export interface ThemePalette {
  primary: string;
  secondary: string;
  name: string;
}

export interface SpeechBubble {
  id: string;
  text: string;
  speaker?: string;
  variant?: 'dark' | 'light' | 'thought';
  align: 'left' | 'right' | 'center';
}

export interface ChoiceOption {
  id: string;
  label: string;
  reflection: string;
}

export interface PlayScene {
  id: string;
  soundMood: 'curtain' | 'stage' | 'comedy' | 'spotlight' | 'encore';
  narrationTop?: string[];
  panelType: 'poster' | 'poster-detail' | 'stage-svg';
  imageSrc?: string;
  imageCrop?: 'full' | 'close-upper' | 'close-lower' | 'landscape' | 'wide' | 'square';
  svgMotif?: 'spotlight-curtain' | 'marquee-board' | 'beach-stage' | 'storm-radar' | 'diner-neon';
  caption?: string;
  bubbles?: SpeechBubble[];
  narrationBottom?: string[];
  interactiveChoice?: {
    prompt: string;
    options: ChoiceOption[];
  };
}

export interface PlayData {
  id: string;
  route: RouteId;
  playNumber: string;
  title: string;
  subtitle: string;
  company: string;
  credits: string;
  venue: string;
  showDates: string;
  tickets: string;
  summary: string;
  theme: ThemePalette;
  posterImage: string;
  backdropImage?: string;
  backdropMood?: 'sunshine-sinkholes' | 'coastal-teal' | 'alien-inlet' | 'swamp-hoa' | 'genie-beach' | 'waffle-diner' | 'storm-gale';
  heroAtmosphere?: 'rain-diner' | 'hurricane-swirl' | 'ufo-beam' | 'genie-mist' | 'ocean-tides' | 'hoa-radar' | 'stage-curtain';
  heroVisualImage?: string;
  featuredCast?: string[];
  ambientFreq: number;
  scenes: PlayScene[];
  closingReflection: string;
  productionNotes: string[];
  settingText?: string;
  characters?: {
    name: string;
    role: string;
    bio: string;
  }[];
  featuredGallery?: {
    imageSrc: string;
    alt: string;
  }[];
}
