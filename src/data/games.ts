// src/data/games.ts
export interface Game {
  id: number;
  title: string;
  thumbnail: string;
  price: string;
  tags: string[];
  author: string;
}

// 5 placeholder games per section (20 total, all distinct)
export const latestGames: Game[] = [
  { id: 1,  title: 'Hollow Depths',     thumbnail: 'https://placehold.co/300x200/1a1a2e/e94560?text=Hollow+Depths',    price: 'Free',  tags: ['Adventure', 'Indie'], author: 'PixelForge' },
  { id: 2,  title: 'Starfall Odyssey',  thumbnail: 'https://placehold.co/300x200/16213e/0f3460?text=Starfall+Odyssey', price: '$4.99', tags: ['RPG', 'Sci-Fi'],       author: 'NebulaDev' },
  { id: 3,  title: 'Crimson Corridor',  thumbnail: 'https://placehold.co/300x200/2d1b1b/c0392b?text=Crimson+Corridor', price: '$2.00', tags: ['Horror', 'Puzzle'],    author: 'DarkByte' },
  { id: 4,  title: 'Neon Runner',       thumbnail: 'https://placehold.co/300x200/0f0f1a/7b2fbe?text=Neon+Runner',      price: 'Free',  tags: ['Action', '2D'],        author: 'SynthWave' },
  { id: 5,  title: 'Forgotten Isles',   thumbnail: 'https://placehold.co/300x200/1a2e1a/27ae60?text=Forgotten+Isles',  price: '$6.99', tags: ['Adventure', 'Pixel'],  author: 'IsleWorks' },
];

export const games2D: Game[] = [
  { id: 6,  title: 'Pixel Knight',      thumbnail: 'https://placehold.co/300x200/1a1a1a/f39c12?text=Pixel+Knight',     price: 'Free',  tags: ['2D', 'Action'],        author: 'BitBlade' },
  { id: 7,  title: 'Dungeon Dots',      thumbnail: 'https://placehold.co/300x200/12121a/3498db?text=Dungeon+Dots',      price: '$1.99', tags: ['2D', 'Puzzle'],        author: 'SquareMind' },
  { id: 8,  title: 'Flat Worlds',       thumbnail: 'https://placehold.co/300x200/1a1206/e67e22?text=Flat+Worlds',       price: 'Free',  tags: ['2D', 'Simulation'],    author: 'PaperPlane' },
  { id: 9,  title: 'Chibi Quest',       thumbnail: 'https://placehold.co/300x200/1a0a1a/9b59b6?text=Chibi+Quest',       price: '$3.00', tags: ['2D', 'RPG'],           author: 'TinyTales' },
  { id: 10, title: 'Side Scroll Hero',  thumbnail: 'https://placehold.co/300x200/0a1a1a/1abc9c?text=Side+Scroll+Hero', price: 'Free',  tags: ['2D', 'Platformer'],    author: 'ScrollBros' },
];

export const horrorGames: Game[] = [
  { id: 11, title: 'Shadow Parlor',     thumbnail: 'https://placehold.co/300x200/0d0d0d/e74c3c?text=Shadow+Parlor',     price: 'Free',  tags: ['Horror', 'Mystery'],   author: 'DreadWorks' },
  { id: 12, title: 'The Last Signal',   thumbnail: 'https://placehold.co/300x200/0a0a12/c0392b?text=The+Last+Signal',   price: '$2.99', tags: ['Horror', 'Sci-Fi'],    author: 'VoidCraft' },
  { id: 13, title: 'Bone Hollow',       thumbnail: 'https://placehold.co/300x200/100808/922b21?text=Bone+Hollow',        price: '$1.00', tags: ['Horror', 'Action'],    author: 'GrimPixel' },
  { id: 14, title: 'Whispers Below',    thumbnail: 'https://placehold.co/300x200/0d0d12/7d6608?text=Whispers+Below',    price: 'Free',  tags: ['Horror', 'Puzzle'],    author: 'AbyssLab' },
  { id: 15, title: 'Cursed Mansion',    thumbnail: 'https://placehold.co/300x200/100d0d/884ea0?text=Cursed+Mansion',    price: '$4.00', tags: ['Horror', 'RPG'],       author: 'HauntByte' },
];

export const freshGames: Game[] = [
  { id: 16, title: 'Sprout Garden',     thumbnail: 'https://placehold.co/300x200/0a1a0a/58d68d?text=Sprout+Garden',     price: 'Free',  tags: ['Casual', 'Simulation'],author: 'GreenBit' },
  { id: 17, title: 'Cloud Drift',       thumbnail: 'https://placehold.co/300x200/0a0d1a/5dade2?text=Cloud+Drift',       price: '$2.49', tags: ['Indie', 'Relaxing'],   author: 'SkyFrame' },
  { id: 18, title: 'Marble Run',        thumbnail: 'https://placehold.co/300x200/1a1a0a/f0b27a?text=Marble+Run',        price: 'Free',  tags: ['Puzzle', 'Physics'],   author: 'BallDev' },
  { id: 19, title: 'Echo Chamber',      thumbnail: 'https://placehold.co/300x200/0d0a1a/a9cce3?text=Echo+Chamber',      price: '$3.49', tags: ['Indie', 'Narrative'],  author: 'SoundForge' },
  { id: 20, title: 'Tiny Tactics',      thumbnail: 'https://placehold.co/300x200/1a0d0a/e59866?text=Tiny+Tactics',      price: '$5.00', tags: ['Strategy', 'Indie'],   author: 'MicroBase' },
];

// For legacy compat & hero carousel
export const games: Game[] = [...latestGames, ...games2D, ...horrorGames, ...freshGames];
export const featuredGames: Game[] = [latestGames[0], games2D[0], horrorGames[0], freshGames[0]];

