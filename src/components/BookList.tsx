import React from 'react';

export type Book = {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
};

export type SortBy = 'title' | 'price' | 'category';
export type SortOrder = 'asc' | 'desc';

interface BookListProps {
  books: Book[];
  selectedBooks: string[];
  onBookClick: (book: Book) => void;
  onDelete: (id: string) => void;
  onToggleSelect: (id: string) => void;
  onSelectAll: () => void;
  onSortChange: (sortBy: SortBy) => void;
  onSortOrderChange: (sortOrder: SortOrder) => void;
  sortBy: SortBy;
  sortOrder: SortOrder;
  searchKeyword: string;
}

const BookList: React.FC<BookListProps> = ({
  books,
  selectedBooks,
  onBookClick,
  onDelete,
  onToggleSelect,
  onSelectAll,
  onSortChange,
  onSortOrderChange,
  sortBy,
  sortOrder,
  searchKeyword
}) => {
  const isAllSelected = books.length > 0 && selectedBooks.length === books.length;



  if (books.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <h3>{searchKeyword ? '未找到匹配的书籍' : '暂无书籍'}</h3>
        <p>{searchKeyword ? '尝试使用其他关键词搜索' : '点击上方"添加书籍"按钮开始添加'}</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <div className="list-header">
        <div className="select-all-wrapper">
          <label className="checkbox-wrapper">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={onSelectAll}
            />
            <span className="checkmark"></span>
            <span className="select-label">全选</span>
          </label>
        </div>
        <div className="sort-controls">
          <label className="sort-label">
            <span className="sort-text">排序:</span>
            <select 
              value={sortBy} 
              onChange={(e) => onSortChange(e.target.value as SortBy)}
              className="sort-select"
            >
              <option value="title">书名</option>
              <option value="price">价格</option>
              <option value="category">分类</option>
            </select>
          </label>
          <button 
            className="sort-order-btn"
            onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
            title={sortOrder === 'asc' ? '升序' : '降序'}
          >
            {sortOrder === 'asc' ? '↑ 升序' : '↓ 降序'}
          </button>
        </div>
      </div>
      
      <div className="books-grid">
        {books.map((book) => (
          <div 
            key={book.id} 
            className="book-card"
            onClick={() => onBookClick(book)}
          >
            <div className="book-card-header">
              <label className="checkbox-wrapper card-checkbox" onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={selectedBooks.includes(book.id)}
                  onChange={() => onToggleSelect(book.id)}
                />
                <span className="checkmark"></span>
              </label>
              <span className="category-tag">
                {book.category}
              </span>
            </div>
            
            <div className="book-card-body">
              <h3 className="book-title">{book.title}</h3>
              <p className="book-description">{book.description}</p>
            </div>
            
            <div className="book-card-footer">
              <div className="book-price">
                <span className="price-symbol">¥</span>
                <span className="price-value">{book.price.toFixed(2)}</span>
              </div>
              <button 
                className="btn btn-danger btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm(`确定要删除书籍"${book.title}"吗？此操作不可撤销。`)) {
                    onDelete(book.id);
                  }
                }}
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;