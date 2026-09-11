"use client";
import React, { useState, useRef } from 'react';
import GameCard from '@/components/GameCard/GameCard';
import type { Game } from '@/data/games';
import Link from 'next/link';

type GameSectionProps = {
  title: string;
  games: Game[];
};

export default function GameSection({ title, games }: GameSectionProps) {
  // We keep a track of the starting index (0 to games.length - 1)
  const [startIndex, setStartIndex] = useState(0);
  const [slideOffset, setSlideOffset] = useState(0); // in percentage: 0 or -25
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isLocked = useRef(false);

  // When clicking the right arrow, animate the strip by 1 slot (-25%) smoothly (Amazon-style carousel)
  // then instantly reset the transform and update the startIndex:
  // [0, 1, 2, 3, 4] -> slides smoothly left by 1 card -> lands on [1, 2, 3, 4, 0] seamlessly!
  const handleNext = () => {
    if (!games || games.length === 0 || isLocked.current) return;
    isLocked.current = true;
    setIsTransitioning(true);
    // 1 card width + 1 gap is 25% of the 4-card viewport width
    setSlideOffset(-25);
  };

  const handleTransitionEnd = () => {
    if (!isTransitioning) return;
    // Turn off transition for instantaneous reset
    setIsTransitioning(false);
    setSlideOffset(0);
    // Advance startIndex by 1 in modulo loop
    setStartIndex((prev) => (prev + 1) % games.length);
    isLocked.current = false;
  };

  // We display 5 items in the track:
  // Slot 0, 1, 2, 3 (currently visible 4 cards) + Slot 4 (the incoming 5th card peeking / sliding in)
  const displayCount = Math.min(5, games.length);
  const displayedGames = Array.from({ length: displayCount }, (_, i) => {
    return games[(startIndex + i) % games.length];
  });

  return (
    <div className="mb-10">
      <div className="flex justify-between items-end mb-4 pb-2 transition-colors border-b border-border-theme">
        <h2 className="text-xl font-bold transition-colors text-text-primary">
          {title}
        </h2>
        <Link href="#" className="text-xs hover:!text-brand-red hover:underline uppercase font-bold tracking-wider">
          View all
        </Link>
      </div>

      <div className="relative group/section">
        {/* Right arrow button at the end */}
        {games.length > 4 && (
          <button
            onClick={handleNext}
            className="absolute -right-3 md:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-red hover:text-white hover:border-brand-red active:scale-95 transition-all duration-200 cursor-pointer shadow-lg bg-card text-text-primary border border-border-theme"
            aria-label="Next games"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Viewport: exactly 4 cards wide, overflow hidden */}
        <div className="overflow-hidden px-1 py-2 -mx-1 -my-2">
          <div
            onTransitionEnd={handleTransitionEnd}
            className="flex gap-4"
            style={{
              transform: `translateX(${slideOffset}%)`,
              transition: isTransitioning
                ? 'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)'
                : 'none',
              willChange: 'transform',
            }}
          >
            {displayedGames.map((game, idx) => (
              <div
                key={`${game.id}-${startIndex}-${idx}`}
                className="flex-shrink-0 flex-grow-0 w-[calc(25%-12px)]"
              >
                <div className="w-full transition-transform duration-200 hover:-translate-y-1">
                  <GameCard game={game} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
