// src/types.ts

// Cấu trúc cho một câu hỏi điền khuyết thông thường
export interface Question {
  id: number;
  sentence: string; // Câu văn chứa dấu '___'
  answers: string[]; // Danh sách các đáp án đúng theo thứ tự
}

// Cấu trúc dữ liệu cho một bài học (Chương)
export interface ChapterData {
  id: string;
  title: string;
  partTitle: string;
  questions: Question[];
  wordBank: string[]; // Danh sách các từ để chọn ở dưới cùng
}

// Cấu trúc cho một ô trong bảng
export interface TableCell {
  value: string;      // Đáp án đúng
  isBlank: boolean;   // Có phải ô trống cần điền hay không
}

// Cấu trúc cho một hàng trong bảng
export interface TableRow {
  id: string;
  cells: TableCell[];
}

// Cấu trúc dữ liệu dành riêng cho bài tập dạng Bảng
export interface TableQuizData {
  id: string;
  title: string;
  headers: string[]; // Tiêu đề các cột
  rows: TableRow[];
  wordBank: string[];
}