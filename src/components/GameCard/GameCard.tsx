import Image from 'next/image';
import type { Game } from '@/data/games';
import Link from 'next/link';
import React from "react";

type GameCardProps = {
  game: Game;
};

export default function GameCard({ game }: GameCardProps) {
  return (
    <div data-testid="game-card" className='flex flex-col group'>
      <Link
        href="#"
        className='relative block aspect-[4/3] rounded overflow-hidden shadow-sm transition-all duration-200 bg-card border border-border-theme shadow-border'
      >
        <Image
          src={game.thumbnail}
          alt={game.title}
          fill
          className='object-cover transition-transform duration-200 group-hover:scale-105'
        />
        <div className="absolute bottom-2 left-2">
            {game.price !== 'Free' ? (
                <div className=" px-1.5 py-0.5 text-xs font-bold rounded-sm shadow bg-brand-red text-surface">
                    {game.price}
                </div>
            ) : (
                <div className=" px-1.5 py-0.5 text-xs font-bold rounded-sm  shadow bg-brand-green text-surface">
                    Free
                </div>
            )}
        </div>
      </Link>
      <div className='pt-2'>
        <h3 className='text-[15px] font-bold leading-tight group-hover:text-brand-red transition-colors text-text-primary'>
          <Link href="#">{game.title}</Link>
        </h3>
        <p className='text-xs mt-1 truncate transition-colors text-text-muted'>
          {game.tags.join(', ')}
        </p>
        <p className='text-xs mt-0.5 truncate transition-colors text-text-muted'>
          by <Link href="#" className="hover:underline">{game.author}</Link>
        </p>
      </div>
    </div>
  );
}
