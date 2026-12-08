import React from 'react';
import { DEFAULT_PROFILE } from '../data/curriculum';
import { RouteKey } from '../types';
import SuggestionsPage from './SuggestionsPage';

interface QuestionsPageProps {
  onNavigate: (route: RouteKey) => void;
}

export default function QuestionsPage({ onNavigate }: QuestionsPageProps) {
  return (
    <SuggestionsPage
      profile={DEFAULT_PROFILE}
      onNavigate={onNavigate}
      initialTab="bank"
    />
  );
}
