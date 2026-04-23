import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { store } from './store';
import { 
  addBook, 
  updateBook, 
  deleteBook, 
  deleteSelectedBooks, 
  toggleSelectBook, 
  clearSelectedBooks,
  setSelectedBooks,
  setSortBy, 
  setSortOrder,
  setSearchKeyword
} from './store/booksSlice';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import Popup from './components/Popup';
import './App.css';

export type Book = {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
};

export type SortBy = 'title' | 'price' | 'category';
export type SortOrder = 'asc' | 'desc';

const App: React.FC = () => {
  const dispatch = useDispatch<typeof store.dispatch>();
  const { books, selectedBooks, sortBy, sortOrder, searchKeyword } = useSelector((state: ReturnType<typeof store.getState>) => state.books);
  
  const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false);
  const [currentBook, setCurrentBook] = useState<Book | undefined>();

  const filteredBooks = useMemo(() => {
    if (!searchKeyword.trim()) return books;
    const keyword = searchKeyword.toLowerCase();
    return books.filter(book => 
      book.title.toLowerCase().includes(keyword) ||
      book.category.toLowerCase().includes(keyword) ||
      book.description.toLowerCase().includes(keyword)
    );
  }, [books, searchKeyword]);

  const sortedBooks = useMemo(() => {
    return [...filteredBooks].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else if (sortBy === 'price') {
        comparison = a.price - b.price;
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [filteredBooks, sortBy, sortOrder]);

  const handleAddBook = (book: Omit<Book, 'id'>) => {
    dispatch(addBook(book));
    setIsAddPopupOpen(false);
  };

  const handleUpdateBook = (book: Book) => {
    dispatch(updateBook(book));
    setIsEditPopupOpen(false);
    setCurrentBook(undefined);
  };

  const handleDeleteBook = (id: string) => {
    dispatch(deleteBook(id));
  };

  const handleDeleteSelectedBooks = () => {
    dispatch(deleteSelectedBooks());
  };

  const handleToggleSelectBook = (id: string) => {
    dispatch(toggleSelectBook(id));
  };

  const handleSelectAll = () => {
    if (selectedBooks.length === filteredBooks.length) {
      dispatch(clearSelectedBooks());
    } else {
      const allBookIds = filteredBooks.map(book => book.id);
      dispatch(setSelectedBooks(allBookIds));
    }
  };

  const handleSortChange = (newSortBy: SortBy) => {
    dispatch(setSortBy(newSortBy));
  };

  const handleSortOrderChange = (newSortOrder: SortOrder) => {
    dispatch(setSortOrder(newSortOrder));
  };

  const handleSearchChange = (keyword: string) => {
    dispatch(setSearchKeyword(keyword));
  };

  const handleBookClick = (book: Book) => {
    setCurrentBook(book);
    setIsEditPopupOpen(true);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">📚</div>
            <h1>线上图书系统</h1>
          </div>
          <div className="header-actions">
            {selectedBooks.length > 0 && (
              <button 
                className="btn btn-danger" 
                onClick={() => {
                  if (window.confirm(`确定要删除选中的 ${selectedBooks.length} 本书籍吗？此操作不可撤销。`)) {
                    handleDeleteSelectedBooks();
                  }
                }}
              >
                <span className="btn-icon">🗑️</span>
                批量删除 ({selectedBooks.length})
              </button>
            )}
            <button 
              className="btn btn-primary" 
              onClick={() => setIsAddPopupOpen(true)}
            >
              <span className="btn-icon">➕</span>
              添加书籍
            </button>
          </div>
        </div>
      </header>
      
      <main className="main">
        <div className="toolbar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="搜索书名、分类或描述..."
              value={searchKeyword}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="search-input"
            />
            {searchKeyword && (
              <button 
                className="clear-search"
                onClick={() => handleSearchChange('')}
              >
                ✕
              </button>
            )}
          </div>
          <div className="stats">
            <span className="stat-item">
              <span className="stat-label">共</span>
              <span className="stat-value">{books.length}</span>
              <span className="stat-label">本书籍</span>
            </span>
            {searchKeyword && (
              <span className="stat-item highlight">
                <span className="stat-label">搜索结果</span>
                <span className="stat-value">{filteredBooks.length}</span>
                <span className="stat-label">本</span>
              </span>
            )}
          </div>
        </div>

        <BookList
          books={sortedBooks}
          selectedBooks={selectedBooks}
          onBookClick={handleBookClick}
          onDelete={handleDeleteBook}
          onToggleSelect={handleToggleSelectBook}
          onSelectAll={handleSelectAll}
          onSortChange={handleSortChange}
          onSortOrderChange={handleSortOrderChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          searchKeyword={searchKeyword}
        />
      </main>

      <Popup
        isOpen={isAddPopupOpen}
        onClose={() => setIsAddPopupOpen(false)}
        title="新增书籍"
      >
        <BookForm
          onSubmit={handleAddBook}
          onCancel={() => setIsAddPopupOpen(false)}
          isEdit={false}
        />
      </Popup>

      <Popup
        isOpen={isEditPopupOpen}
        onClose={() => {
          setIsEditPopupOpen(false);
          setCurrentBook(undefined);
        }}
        title="编辑书籍"
      >
        {currentBook && (
          <>
            <BookForm
              book={currentBook}
              onSubmit={(book) => {
                if ('id' in book) {
                  handleUpdateBook(book);
                }
              }}
              onCancel={() => {
                setIsEditPopupOpen(false);
                setCurrentBook(undefined);
              }}
              isEdit={true}
            />
            <div className="delete-section">
              <button 
                className="btn btn-danger delete-book-btn"
                onClick={() => {
                  if (window.confirm(`确定要删除书籍"${currentBook.title}"吗？此操作不可撤销。`)) {
                    handleDeleteBook(currentBook.id);
                    setIsEditPopupOpen(false);
                    setCurrentBook(undefined);
                    
                  }
                }}
              >
                <span className="btn-icon">🗑️</span>
                删除此书籍
              </button>
            </div>
          </>
        )}
      </Popup>
    </div>
  );
};

export default App;