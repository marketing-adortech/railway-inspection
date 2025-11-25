
import React from 'react';
import { motion } from 'framer-motion';
import { Question, AnswerOption } from '../types';
import { TrainTrack, CircleDot, Zap, Ruler, Activity, Scan, Gauge, Truck, User, Layers } from 'lucide-react';

interface QuestionViewProps {
  question: Question;
  onSelectOption: (option: AnswerOption) => void;
  onBack: () => void;
  showBack: boolean;
}

// Map string icon names to Lucide components
const IconMap: Record<string, React.ElementType> = {
  'TrainTrack': TrainTrack,
  'CircleDot': CircleDot,
  'Zap': Zap,
  'Ruler': Ruler,
  'Activity': Activity,
  'Scan': Scan,
  'Gauge': Gauge,
  'Truck': Truck,
  'User': User,
  'Layers': Layers
};

const QuestionView: React.FC<QuestionViewProps> = ({ question, onSelectOption, onBack, showBack }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 relative">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Navigation */}
      {showBack && (
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 text-slate-400 hover:text-white flex items-center gap-2 transition-colors z-20"
        >
          ← Back
        </button>
      )}

      <div className="max-w-4xl w-full z-10">
        
        {/* Question Text */}
        <motion.div
          key={question.id + "-text"}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">
            {question.text}
          </h2>
          {question.subText && (
            <p className="text-xl text-slate-400 font-light">{question.subText}</p>
          )}
        </motion.div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {question.options.map((option, idx) => {
            const Icon = option.icon ? IconMap[option.icon] : null;
            
            return (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onSelectOption(option)}
                className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-sky-500 rounded-xl p-6 md:p-8 text-left transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,165,233,0.15)] hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  {Icon && (
                    <div className="p-3 bg-slate-900 rounded-lg text-sky-400 group-hover:text-white group-hover:bg-sky-500 transition-colors">
                      <Icon size={24} />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-sky-300 transition-colors">{option.label}</h3>
                    {option.description && (
                      <p className="text-slate-400 text-sm leading-relaxed">{option.description}</p>
                    )}
                  </div>
                </div>
                
                {/* Arrow indicator */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-sky-500">
                  →
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuestionView;
