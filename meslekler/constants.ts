import { Profession } from './types';
import React from 'react';
import { 
  Stethoscope, 
  Rocket, 
  ChefHat, 
  Gavel, 
  Code, 
  Palette, 
  Construction, 
  Zap 
} from 'lucide-react';

export const PROFESSIONS: Profession[] = [
  {
    id: 'doctor',
    title: 'Doktor',
    description: 'Beyaz önlük ve stetoskop ile modern bir hastanede.',
    prompt: 'Transform the person into a professional medical doctor wearing a white lab coat and a stethoscope around their neck. Background should be a clean, modern hospital or clinic environment. Photorealistic, cinematic lighting, 8k resolution. Keep facial features identical to the source image.',
    icon: 'Stethoscope',
    color: 'bg-blue-500'
  },
  {
    id: 'astronaut',
    title: 'Astronot',
    description: 'Uzay kıyafeti içinde, yıldızların arasında.',
    prompt: 'Transform the person into an astronaut wearing a high-tech NASA space suit. Background should be outer space with stars and a view of Earth or the Moon. Photorealistic, highly detailed, sci-fi atmosphere. Keep facial features identical to the source image.',
    icon: 'Rocket',
    color: 'bg-indigo-600'
  },
  {
    id: 'chef',
    title: 'Şef Aşçı',
    description: 'Profesyonel bir mutfakta şef kıyafetiyle.',
    prompt: 'Transform the person into a head chef wearing a professional white chef uniform and hat. Background should be a bustling high-end restaurant kitchen with copper pots and ingredients. Photorealistic, warm lighting. Keep facial features identical to the source image.',
    icon: 'ChefHat',
    color: 'bg-orange-500'
  },
  {
    id: 'lawyer',
    title: 'Avukat / Hakim',
    description: 'Şık bir takım elbise ile mahkeme salonunda.',
    prompt: 'Transform the person into a successful lawyer wearing a sharp, expensive business suit. Background should be a classic law library or courtroom with wood paneling. Photorealistic, professional portrait style. Keep facial features identical to the source image.',
    icon: 'Gavel',
    color: 'bg-slate-600'
  },
  {
    id: 'developer',
    title: 'Yazılımcı',
    description: 'Monitörlerin önünde, fütüristik bir ofiste.',
    prompt: 'Transform the person into a senior software engineer in a cool tech office with multiple monitors displaying code. Casual but smart tech hoodie or t-shirt. Neon accents in background (cyberpunk vibes). Photorealistic. Keep facial features identical to the source image.',
    icon: 'Code',
    color: 'bg-emerald-500'
  },
  {
    id: 'artist',
    title: 'Ressam',
    description: 'Sanat atölyesinde, boyalı önlükle.',
    prompt: 'Transform the person into a creative artist in a sunlit art studio filled with paintings and canvas. Wearing clothes with some paint splatters. Bohemian style. Photorealistic, soft natural lighting. Keep facial features identical to the source image.',
    icon: 'Palette',
    color: 'bg-pink-500'
  },
  {
    id: 'engineer',
    title: 'İnşaat Mühendisi',
    description: 'Şantiyede baret ve yelek ile.',
    prompt: 'Transform the person into a civil engineer wearing a safety vest and a hard hat. Background should be a massive construction site or architectural marvel. Photorealistic, daylight. Keep facial features identical to the source image.',
    icon: 'Construction',
    color: 'bg-yellow-500'
  },
  {
    id: 'cyberpunk',
    title: 'Cyberpunk',
    description: 'Neon ışıklı bir gelecekte, fütüristik modayla.',
    prompt: 'Transform the person into a futuristic cyberpunk character. Neon city background, high-tech clothing with glowing elements. Cinematic blue and pink lighting. Detailed, 8k resolution. Keep facial features identical to the source image.',
    icon: 'Zap',
    color: 'bg-purple-600'
  }
];