import React, { useState, useEffect, useMemo } from 'react';
import type { ChapterData } from '../types';

interface Props { quiz: ChapterData; }

export const LessonView: React.FC<Props> = ({ quiz }) => {
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const shuffledWordBank = useMemo(() => [...quiz.wordBank].sort(() => Math.random() - 0.5), [quiz]);
  const usedWords = useMemo(() => Object.values(userAnswers), [userAnswers]);

  useEffect(() => {
    setUserAnswers({});
    setIsSubmitted(false);
    setScore(0);
    setSelectedWord(null);
  }, [quiz]);

  const handleWordClick = (word: string) => { if (!isSubmitted) setSelectedWord(prev => prev === word ? null : word); };

  const handleBlankClick = (questionId: number, blankIndex: number) => {
    if (isSubmitted) return;
    const key = `${questionId}-${blankIndex}`;
    if (selectedWord) {
      setUserAnswers(prev => ({ ...prev, [key]: selectedWord }));
      setSelectedWord(null);
    } else {
      const newAnswers = { ...userAnswers };
      delete newAnswers[key];
      setUserAnswers(newAnswers);
    }
  };

  const checkAnswers = () => {
    let s = 0;
    quiz.questions.forEach(q => {
      q.answers.forEach((ans, i) => { if (userAnswers[`${q.id}-${i}`] === ans) s++; });
    });
    setScore(s);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="lesson-container">
      <div className="quiz-header">
        <h2>{quiz.title}</h2>
        {isSubmitted && <div className="score-board">🎯 Kết quả: {score} câu đúng</div>}
      </div>

      <div className="questions-list">
        {quiz.questions.map((q) => (
          <div key={q.id} className="question-card">
            <span>Câu {q.id}: </span>
            {q.sentence.split('___').map((part, i, arr) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className={`blank-space ${isSubmitted ? (userAnswers[`${q.id}-${i}`] === q.answers[i] ? 'correct' : 'wrong') : ''}`} onClick={() => handleBlankClick(q.id, i)}>
                    {isSubmitted ? <u>{q.answers[i]}</u> : (userAnswers[`${q.id}-${i}`] || '...')}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>

      <div className="word-bank">
        {shuffledWordBank.map((word, index) => {
          if (usedWords.includes(word) && !isSubmitted) return null;
          return (
            <button key={index} className={`word-item color-${(index % 5) + 1} ${selectedWord === word ? 'selected' : ''}`} onClick={() => handleWordClick(word)} disabled={isSubmitted}>
              {word}
            </button>
          );
        })}
      </div>

      <div className="action-bar">
        {!isSubmitted ? <button className="submit-btn" onClick={checkAnswers}>Nộp bài kiểm tra</button> : <button className="submit-btn" onClick={() => setIsSubmitted(false)}>Làm lại</button>}
      </div>
    </div>
  );
};