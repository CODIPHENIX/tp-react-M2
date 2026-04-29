export interface Book {
  id: string;
  title: string;
  author: string;
}

export type BookDictionary = Record<string, Book>;

export const getAvailableBooks = (books: BookDictionary): Book[] => {
  return Object.values(books).filter((book) => book.available);
};
