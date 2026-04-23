import React, { useState, useEffect } from 'react';

export type Book = {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
};

interface BookFormProps {
  book?: Book;
  onSubmit: (book: Omit<Book, 'id'> | Book) => void;
  onCancel: () => void;
  isEdit: boolean;
}

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel, isEdit }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<number | ''>(0);
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setPrice(book.price);
      setCategory(book.category);
      setDescription(book.description);
    }
  }, [book]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalPrice = price === '' ? 0 : price;
    if (isEdit && book) {
      onSubmit({ id: book.id, title, price: finalPrice, category, description });
    } else {
      onSubmit({ title, price: finalPrice, category, description });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <div className="form-group">
        <label htmlFor="title">书名</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="price">价格</label>
        <input
          type="number"
          id="price"
          value={price}
          onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
          min="0"
          step="0.01"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="category">分类</label>
        <input
          type="text"
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">描述</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">{isEdit ? '保存' : '添加'}</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>取消</button>
      </div>
    </form>
  );
};

export default BookForm;