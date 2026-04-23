export type Book = {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
};

export type SortBy = 'title' | 'price' | 'category';
export type SortOrder = 'asc' | 'desc';