import { useState } from 'react';
import './App.css'; 
import { LessonView } from './components/LessonView';

// CHIẾN THUẬT: Khớp chính xác tên file thầy đang có trong thư mục data
import { huuCo } from './data/huuCo';   // Khớp với file huuCo.ts
import { huuCo1 } from './data/huuCo1'; // Khớp với file huuCo1.ts
import { voCo } from './data/voCo';     // Khớp với file voCo.ts

function App() {
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);

  const menu = [
    { title: "ÔN TẬP HỮU CƠ 1", data: huuCo1 },
    { title: "ÔN TẬP HỮU CƠ (100 CÂU)", data: huuCo },
    { title: "ÔN TẬP VÔ CƠ (55 CÂU)", data: voCo },
  ];

  if (currentQuiz) {
    return (
      <div className="app-container">
        <button className="back-btn" onClick={() => setCurrentQuiz(null)}>
          ⬅ Quay lại Menu chính
        </button>
        <LessonView quiz={currentQuiz} />
      </div>
    );
  }

  return (
    <div className="menu-container">
      <header className="header">
        <h1>HỆ THỐNG ÔN TẬP HOÁ 12</h1>
        <p className="slogan">Học hóa cùng Lê Thành Anh - Tổng ôn lý thuyết</p>
      </header>

      <div className="footer">
        <p>Chúc bạn ôn tập tốt và đạt kết quả cao!</p>
      </div>

      <div className="button-group">
        {menu.map((item, index) => (
          <button 
            key={index} 
            className={`menu-btn btn-${index + 1}`} 
            onClick={() => setCurrentQuiz(item.data)}
          >
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;