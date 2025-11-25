
import React, { useState } from 'react';
import Hero from './components/Hero';
import QuestionView from './components/QuestionView';
import ResultView from './components/ResultView';
import { questions, products } from './data';
import { Question, AnswerOption, Product } from './types';

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [history, setHistory] = useState<string[]>([]); // Stack of question IDs
  const [currentStepId, setCurrentStepId] = useState<string>('root');
  const [matchedProduct, setMatchedProduct] = useState<Product | null>(null);

  const handleStart = () => {
    setStarted(true);
    setCurrentStepId('root');
    setHistory([]);
    setMatchedProduct(null);
  };

  const handleSelectOption = (option: AnswerOption) => {
    const nextId = option.nextStepId;

    // Check if the next step is a product
    if (products[nextId]) {
      setMatchedProduct(products[nextId]);
    } else if (questions[nextId]) {
      // It's another question
      setHistory(prev => [...prev, currentStepId]);
      setCurrentStepId(nextId);
    } else {
      console.error("Unknown step ID:", nextId);
    }
  };

  const handleBack = () => {
    // If currently viewing a product, go back to the last question
    if (matchedProduct) {
      setMatchedProduct(null);
      return;
    }

    // If history is empty, go back to Hero
    if (history.length === 0) {
      setStarted(false); 
    } else {
      // Go back to previous question
      const prevStep = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      setCurrentStepId(prevStep);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setMatchedProduct(null);
    setHistory([]);
    setCurrentStepId('root');
  };

  // Render Logic
  if (!started) {
    return <Hero onStart={handleStart} />;
  }

  if (matchedProduct) {
    return (
      <ResultView 
        product={matchedProduct} 
        onRestart={handleRestart} 
        onBack={handleBack} 
      />
    );
  }

  const currentQuestion = questions[currentStepId];

  return (
    <QuestionView 
      question={currentQuestion}
      onSelectOption={handleSelectOption}
      onBack={handleBack}
      showBack={true}
    />
  );
};

export default App;
