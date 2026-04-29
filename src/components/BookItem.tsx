import type { Book } from "../model/Book";

interface BookItemProps {
  book: Book;
}

const BookItem = ({ book }: BookItemProps) => {
  return (
    <div className="p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white">
      <h3 className="text-xl font-semibold text-gray-800">{book.title}</h3>
      <p className="text-gray-600">Par {book.author}</p>
      <div className="mt-2">
        {book.available ? (
          <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
            Disponible
          </span>
        ) : (
          <span className="px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-full">
            Indisponible
          </span>
        )}
      </div>
    </div>
  );
};

export default BookItem;
