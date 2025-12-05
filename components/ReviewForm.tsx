import React, { useState } from 'react';
import StarRating from './StarRating';

interface ReviewFormProps {
  onSubmit: (content: string, rating: number) => void;
  onCancel: () => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit, onCancel }) => {
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content, rating);
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-lg shadow-lg border border-gray-700 animate-fade-in">
      <h3 className="text-xl font-bold mb-4 text-white">Viết đánh giá của bạn</h3>
      
      <div className="mb-4">
        <label className="block text-gray-400 text-sm mb-2">Điểm đánh giá (1-10)</label>
        <StarRating rating={rating} size="lg" interactive onRate={setRating} />
        <span className="text-yellow-500 font-bold ml-2 text-xl">{rating}/10</span>
      </div>

      <div className="mb-4">
        <label className="block text-gray-400 text-sm mb-2">Nội dung đánh giá</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full bg-secondary text-white border border-gray-700 rounded p-3 focus:outline-none focus:border-primary transition-colors h-32"
          placeholder="Phim này như thế nào? Chia sẻ suy nghĩ của bạn..."
          required
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-primary hover:bg-red-700 text-white font-bold rounded transition-colors shadow-lg"
        >
          Đăng Review
        </button>
      </div>
    </form>
  );
};

export default ReviewForm;