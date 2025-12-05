import React, { useState, useEffect, useCallback } from 'react';
import { Movie, Review, ViewState, AIAnalysisResult } from './types';
import { MOCK_MOVIES } from './constants';
import StarRating from './components/StarRating';
import ReviewForm from './components/ReviewForm';
import AIAnalysis from './components/AIAnalysis';
import { analyzeReviews, getSimilarMovies } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [movies, setMovies] = useState<Movie[]>(MOCK_MOVIES);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  
  // States for Detail View
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [similarMovies, setSimilarMovies] = useState<string[]>([]);
  const [isFindingSimilar, setIsFindingSimilar] = useState(false);

  const selectedMovie = movies.find(m => m.id === selectedMovieId);

  // Helper to calculate average rating
  const getAverageRating = (reviews: Review[]) => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / reviews.length;
  };

  const handleMovieClick = (id: string) => {
    setSelectedMovieId(id);
    setView(ViewState.DETAIL);
    setAiAnalysis(null); // Reset analysis when changing movie
    setSimilarMovies([]);
    setShowReviewForm(false);
    window.scrollTo(0, 0);
  };

  const handleBackHome = () => {
    setView(ViewState.HOME);
    setSelectedMovieId(null);
  };

  const handleSubmitReview = (content: string, rating: number) => {
    if (!selectedMovie) return;

    const newReview: Review = {
      id: Date.now().toString(),
      author: "Bạn (Người dùng)",
      avatarUrl: `https://picsum.photos/50/50?random=${Date.now()}`,
      rating,
      content,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedMovies = movies.map(m => {
      if (m.id === selectedMovie.id) {
        return { ...m, reviews: [newReview, ...m.reviews] };
      }
      return m;
    });

    setMovies(updatedMovies);
    setShowReviewForm(false);
    
    // Invalidate analysis if new review added
    setAiAnalysis(null);
  };

  const handleRunAIAnalysis = async () => {
    if (!selectedMovie) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeReviews(selectedMovie.title, selectedMovie.reviews);
      setAiAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Fetch similar movies when entering detail view
  useEffect(() => {
    if (view === ViewState.DETAIL && selectedMovie && similarMovies.length === 0) {
      const fetchSimilar = async () => {
        setIsFindingSimilar(true);
        const suggestions = await getSimilarMovies(selectedMovie.title, selectedMovie.genres);
        setSimilarMovies(suggestions);
        setIsFindingSimilar(false);
      };
      fetchSimilar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, selectedMovieId]);

  // -- RENDER HELPERS --

  const renderHeader = () => (
    <header className="sticky top-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-gray-800 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div 
          className="text-primary font-bold text-3xl cursor-pointer tracking-tighter"
          onClick={handleBackHome}
        >
          CINE<span className="text-white">REVIEW</span> AI
        </div>
        <div className="flex items-center gap-4">
            <button className="text-sm text-gray-300 hover:text-white transition">Phim Mới</button>
            <button className="text-sm text-gray-300 hover:text-white transition">Phổ Biến</button>
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">U</div>
        </div>
      </div>
    </header>
  );

  const renderHome = () => (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-10 text-center">
         <h1 className="text-4xl font-bold mb-4">Khám phá thế giới điện ảnh</h1>
         <p className="text-gray-400 max-w-2xl mx-auto">
           Đánh giá trung thực, phân tích chuyên sâu bởi AI và cộng đồng người hâm mộ điện ảnh.
         </p>
      </div>

      <h2 className="text-2xl font-semibold mb-6 border-l-4 border-primary pl-3">Phim Đang Hot</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map(movie => (
          <div 
            key={movie.id} 
            onClick={() => handleMovieClick(movie.id)}
            className="group bg-surface rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer border border-transparent hover:border-gray-700"
          >
            <div className="relative aspect-[2/3] overflow-hidden">
              <img 
                src={movie.posterUrl} 
                alt={movie.title} 
                className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
              />
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-1 rounded text-yellow-500 font-bold text-sm flex items-center gap-1">
                <span>★</span> {getAverageRating(movie.reviews).toFixed(1)}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{movie.title}</h3>
              <p className="text-gray-400 text-sm mb-2">{movie.releaseYear} • {movie.genres[0]}</p>
              <div className="flex gap-1 flex-wrap">
                 {movie.genres.slice(0,2).map(g => (
                   <span key={g} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">{g}</span>
                 ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDetail = () => {
    if (!selectedMovie) return null;

    const avgRating = getAverageRating(selectedMovie.reviews);

    return (
      <div className="animate-fade-in">
        {/* Hero Section */}
        <div 
          className="relative h-[50vh] w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${selectedMovie.coverUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/80 to-transparent"></div>
          <div className="container mx-auto px-4 h-full flex items-end pb-8 relative z-10">
            <div className="flex flex-col md:flex-row gap-8 items-end">
              <img 
                src={selectedMovie.posterUrl} 
                alt={selectedMovie.title} 
                className="w-48 rounded-lg shadow-2xl border-4 border-surface hidden md:block"
              />
              <div className="mb-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-2 text-white shadow-black drop-shadow-lg">{selectedMovie.title}</h1>
                <div className="flex items-center gap-4 text-gray-300 mb-4 text-sm md:text-base">
                  <span>{selectedMovie.releaseYear}</span>
                  <span>|</span>
                  <span>{selectedMovie.director}</span>
                  <span>|</span>
                  <div className="flex gap-2">
                    {selectedMovie.genres.map(g => (
                      <span key={g} className="bg-primary/20 text-primary border border-primary/30 px-2 py-0.5 rounded text-xs uppercase font-bold">{g}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <StarRating rating={avgRating} size="lg" />
                  <span className="text-2xl font-bold text-yellow-500">{avgRating.toFixed(1)}</span>
                  <span className="text-gray-500 text-sm">({selectedMovie.reviews.length} đánh giá)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-3">Nội dung phim</h2>
              <p className="text-gray-300 leading-relaxed text-lg">{selectedMovie.description}</p>
            </section>

            {/* AI Analysis Section */}
            <section>
              <AIAnalysis 
                analysis={aiAnalysis} 
                loading={isAnalyzing} 
                onAnalyze={handleRunAIAnalysis} 
              />
            </section>

            {/* Reviews Section */}
            <section>
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold">Đánh giá từ cộng đồng</h2>
                 <button 
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded font-medium transition"
                 >
                   {showReviewForm ? "Đóng" : "+ Viết Review"}
                 </button>
               </div>

               {showReviewForm && (
                 <div className="mb-8">
                   <ReviewForm 
                    onSubmit={handleSubmitReview} 
                    onCancel={() => setShowReviewForm(false)} 
                   />
                 </div>
               )}

               <div className="space-y-4">
                 {selectedMovie.reviews.length > 0 ? (
                   selectedMovie.reviews.map(review => (
                     <div key={review.id} className="bg-surface p-5 rounded-lg border border-gray-800">
                       <div className="flex justify-between items-start mb-2">
                         <div className="flex items-center gap-3">
                           <img src={review.avatarUrl} alt={review.author} className="w-10 h-10 rounded-full" />
                           <div>
                             <h4 className="font-bold text-white">{review.author}</h4>
                             <p className="text-xs text-gray-500">{review.date}</p>
                           </div>
                         </div>
                         <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded text-yellow-500 text-sm font-bold">
                           <span>★</span> {review.rating}
                         </div>
                       </div>
                       <p className="text-gray-300 mt-2">{review.content}</p>
                     </div>
                   ))
                 ) : (
                   <div className="text-center py-10 bg-surface rounded-lg text-gray-500 italic">
                     Chưa có đánh giá nào. Hãy là người đầu tiên!
                   </div>
                 )}
               </div>
            </section>
          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-6">
             <div className="bg-surface p-5 rounded-lg border border-gray-800">
               <h3 className="text-xl font-bold mb-4">Có thể bạn thích</h3>
               {isFindingSimilar ? (
                  <div className="text-gray-500 text-sm animate-pulse">Đang tìm gợi ý từ AI...</div>
               ) : (
                 <ul className="space-y-3">
                   {similarMovies.length > 0 ? (
                     similarMovies.map((movieName, idx) => (
                       <li key={idx} className="flex items-center gap-3 group cursor-pointer hover:bg-white/5 p-2 rounded transition">
                         <div className="w-10 h-14 bg-gray-700 rounded overflow-hidden">
                           <img src={`https://picsum.photos/100/150?random=${idx + 200}`} alt="poster" className="w-full h-full object-cover" />
                         </div>
                         <span className="text-gray-300 font-medium group-hover:text-primary transition">{movieName}</span>
                       </li>
                     ))
                   ) : (
                     <li className="text-gray-500 text-sm">Không có gợi ý nào.</li>
                   )}
                 </ul>
               )}
             </div>

             <div className="bg-gradient-to-br from-red-900/50 to-surface p-5 rounded-lg border border-red-900/30">
               <h3 className="text-xl font-bold mb-2">Trở thành thành viên VIP</h3>
               <p className="text-gray-400 text-sm mb-4">Đánh giá không giới hạn, phân tích AI nâng cao và nhiều hơn nữa.</p>
               <button className="w-full py-2 bg-primary hover:bg-red-700 text-white font-bold rounded transition">Đăng ký ngay</button>
             </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pb-10">
      {renderHeader()}
      <main>
        {view === ViewState.HOME ? renderHome() : renderDetail()}
      </main>
    </div>
  );
};

export default App;