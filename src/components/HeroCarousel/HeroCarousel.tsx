"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { featuredGames } from '@/data/games';

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredGames.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const game = featuredGames[currentIndex];

  if (!game) return null;

  return (
    <div className="relative w-full aspect-[21/9] md:aspect-[3/1] bg-bg-dark rounded overflow-hidden mb-8 group shadow-sm">
      <Link href="#" className="absolute inset-0 z-10">
        <Image
          src={game.thumbnail}
          alt={game.title}
          fill
          className="object-cover opacity-80 transition-opacity duration-500"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        {/* Free or paid banner */}
        <div className="absolute top-6 right-6 text-surface ">
          {game.price !== 'Free' ? (
              <div className="bg-brand-red px-3 py-1 font-bold rounded-sm shadow-lg text-lg">
                {game.price}
              </div>
          ) : (
              <div className="bg-brand-green px-3 py-1 font-bold rounded-sm shadow-lg text-lg">
                Free
              </div>
          )}
        </div>
        {/* Content bottom left author and other details*/}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-md">{game.title}</h2>
            <div className="flex items-center space-x-2 text-gray-200 text-sm drop-shadow">
              <span>by <span className="font-semibold text-white">{game.author}</span></span>
              <span>•</span>
              <span>{game.tags.join(', ')}</span>
            </div>
          </div>  {/*
          {game.price !== 'Free' ? (
            <div className="bg-text-primary text-surface px-3 py-1 font-bold rounded shadow-lg text-lg">
              {game.price}
            </div>
          ) : (
            <div className="bg-brand-green text-white px-3 py-1 font-bold rounded shadow-lg text-lg">
              Free
            </div>
          )} */}
        </div>

      </Link>
      
      {/* Dots Indicator */}
      <div className="absolute bottom-4 right-6 flex space-x-2 z-20 ">
        {featuredGames.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/80'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
