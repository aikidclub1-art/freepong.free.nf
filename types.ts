
import React from 'react';

export interface Tool {
  id: string;
  name: string;
  path: string;
  title: string;
  metaDescription: string;
  h1: string;
  rankingDescription: string;
  icon: string;
  category: 'convert' | 'edit' | 'seo' | 'doc';
  component: React.ComponentType;
}

export interface ImageState {
  file: File | null;
  previewUrl: string | null;
  isProcessing: boolean;
  resultUrl: string | null;
  error: string | null;
}
