import { Movie } from "./types";

export const MOCK_MOVIES: Movie[] = [
  {
    id: "1",
    title: "Inception",
    posterUrl: "https://picsum.photos/300/450?random=1",
    coverUrl: "https://picsum.photos/1200/600?random=1",
    description: "Một tên trộm chuyên đánh cắp bí mật của công ty thông qua việc sử dụng công nghệ chia sẻ giấc mơ được giao nhiệm vụ ngược lại là gieo ý tưởng vào tâm trí của một giám đốc điều hành.",
    releaseYear: 2010,
    director: "Christopher Nolan",
    genres: ["Sci-Fi", "Action", "Thriller"],
    reviews: [
      { id: "r1", author: "Minh Khang", avatarUrl: "https://picsum.photos/50/50?random=101", rating: 10, content: "Một kiệt tác điện ảnh. Kịch bản quá xuất sắc.", date: "2023-10-15" },
      { id: "r2", author: "Thảo Vy", avatarUrl: "https://picsum.photos/50/50?random=102", rating: 9, content: "Hơi khó hiểu ở đoạn đầu nhưng kết phim thật sự bùng nổ.", date: "2023-11-02" }
    ]
  },
  {
    id: "2",
    title: "Interstellar",
    posterUrl: "https://picsum.photos/300/450?random=2",
    coverUrl: "https://picsum.photos/1200/600?random=2",
    description: "Khi nhân loại đang phải đối mặt với nguy cơ diệt vong, một nhóm các nhà thám hiểm du hành qua lỗ sâu để tìm kiếm một ngôi nhà mới cho loài người.",
    releaseYear: 2014,
    director: "Christopher Nolan",
    genres: ["Sci-Fi", "Drama", "Adventure"],
    reviews: [
      { id: "r3", author: "Hoàng Nam", avatarUrl: "https://picsum.photos/50/50?random=103", rating: 10, content: "Âm nhạc của Hans Zimmer làm tôi nổi da gà.", date: "2024-01-10" },
      { id: "r4", author: "Linh Chi", avatarUrl: "https://picsum.photos/50/50?random=104", rating: 8, content: "Phim dài nhưng đáng xem từng phút.", date: "2024-02-15" }
    ]
  },
  {
    id: "3",
    title: "The Dark Knight",
    posterUrl: "https://picsum.photos/300/450?random=3",
    coverUrl: "https://picsum.photos/1200/600?random=3",
    description: "Khi mối đe dọa được gọi là Joker tàn phá và gây hỗn loạn cho người dân Gotham, Batman phải chấp nhận một trong những bài kiểm tra tâm lý và thể chất vĩ đại nhất của mình.",
    releaseYear: 2008,
    director: "Christopher Nolan",
    genres: ["Action", "Crime", "Drama"],
    reviews: [
       { id: "r5", author: "Tuấn Anh", avatarUrl: "https://picsum.photos/50/50?random=105", rating: 10, content: "Joker của Heath Ledger là huyền thoại.", date: "2023-09-20" }
    ]
  },
  {
    id: "4",
    title: "Parasite",
    posterUrl: "https://picsum.photos/300/450?random=4",
    coverUrl: "https://picsum.photos/1200/600?random=4",
    description: "Sự phân biệt giai cấp xã hội thể hiện qua mối quan hệ giữa gia đình Park giàu có và gia đình Kim nghèo khó.",
    releaseYear: 2019,
    director: "Bong Joon Ho",
    genres: ["Thriller", "Comedy", "Drama"],
    reviews: []
  },
  {
    id: "5",
    title: "Spirited Away",
    posterUrl: "https://picsum.photos/300/450?random=5",
    coverUrl: "https://picsum.photos/1200/600?random=5",
    description: "Một cô bé 10 tuổi lang thang vào một thế giới được cai trị bởi các vị thần, phù thủy và linh hồn, nơi con người bị biến thành thú dữ.",
    releaseYear: 2001,
    director: "Hayao Miyazaki",
    genres: ["Animation", "Adventure", "Fantasy"],
    reviews: [
        { id: "r6", author: "Mỹ Tâm", avatarUrl: "https://picsum.photos/50/50?random=106", rating: 10, content: "Phim hoạt hình hay nhất mọi thời đại.", date: "2023-12-05" }
    ]
  },
   {
    id: "6",
    title: "The Godfather",
    posterUrl: "https://picsum.photos/300/450?random=6",
    coverUrl: "https://picsum.photos/1200/600?random=6",
    description: "Ông trùm già của một triều đại tội phạm có tổ chức chuyển giao quyền kiểm soát đế chế bí mật của mình cho đứa con trai bất đắc dĩ.",
    releaseYear: 1972,
    director: "Francis Ford Coppola",
    genres: ["Crime", "Drama"],
    reviews: []
  }
];