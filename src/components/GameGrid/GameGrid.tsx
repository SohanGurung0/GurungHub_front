import React from 'react';
import GameSection from '@/components/GameSection/GameSection';
import { latestGames, games2D, horrorGames, freshGames } from '@/data/games';

export default function GameGrid() {
  const sections = [
    { title: 'Latest Featured Games', data: latestGames },
    { title: '2D Games',              data: games2D },
    { title: 'Horror Games',          data: horrorGames },
    { title: 'Fresh Games',           data: freshGames },
  ];

  return (
    <div className="flex flex-col">
      {sections.map((section, idx) => (
        <GameSection key={idx} title={section.title} games={section.data} />
      ))}
    </div>
  );
}
