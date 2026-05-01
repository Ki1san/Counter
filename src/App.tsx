import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  const isEven = count % 2 === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center p-4">
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700 w-full h-full flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Счетчик 
        </h1>
        
        <div className="text-center mb-8">
          <div className={`text-7xl font-bold mb-2 transition-all duration-300 ${count >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {count}
          </div>
          <div className="text-gray-400 text-sm">
            Число {isEven ? 'чётное' : 'нечётное'} • {count >= 0 ? 'Положительное' : 'Отрицательное'}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6 w-full max-w-2xl">
          <button 
            onClick={increment}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 active:scale-95"
          >
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Увеличить (+1)
            </span>
          </button>
          
          <button 
            onClick={decrement}
            className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 active:scale-95"
          >
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
              Уменьшить (-1)
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button 
            onClick={() => setCount(count + 5)}
            className="bg-gray-700 hover:bg-gray-600 text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors duration-300"
          >
            +5
          </button>
          <button 
            onClick={() => setCount(count - 5)}
            className="bg-gray-700 hover:bg-gray-600 text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors duration-300"
          >
            -5
          </button>
        </div>

        <button 
          onClick={reset}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 active:scale-95"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Сбросить
          </span>
        </button>

        {Math.abs(count) > 10 && (
          <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-yellow-400 text-sm text-center">
              ⚠️ Счетчик достиг значения больше 10 по модулю!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;