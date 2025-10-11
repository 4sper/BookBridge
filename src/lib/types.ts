export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  condition: "New" | "Good" | "Used";
  price: number;
  availability: "Lend" | "Sell";
  format: "Physical" | "eBook";
  imageUrl: string;
  imageHint: string;
  ownerId: string;
  description: string;
  popularity: number; // times borrowed
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  avatarHint: string;
  trustScore: number;
  badges: string[];
};
