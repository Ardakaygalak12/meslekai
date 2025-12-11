export interface Profession {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: string;
  color: string;
}

export interface GeneratedImage {
  original: string;
  result: string;
  professionId: string;
}

export enum AppStep {
  UPLOAD = 'UPLOAD',
  SELECT_PROFESSION = 'SELECT_PROFESSION',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT'
}