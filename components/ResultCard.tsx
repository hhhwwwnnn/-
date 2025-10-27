
import React from 'react';

interface ResultCardProps {
  title: string;
  percentage: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, percentage }) => {
  const getBarColor = (p: number) => {
    if (title.toLowerCase().includes('need')) { // For needs, higher percentage is bad
       if (p > 75) return 'bg-red-500';
       if (p > 50) return 'bg-yellow-500';
       return 'bg-green-500';
    }
    // For health, higher is good
    if (p < 25) return 'bg-red-500';
    if (p < 50) return 'bg-yellow-500';
    return 'bg-green-500';
  };
  
  const barColor = getBarColor(percentage);

  return (
    <div className="bg-green-50 p-4 rounded-xl shadow-sm col-span-1">
      <div className="flex justify-between items-center mb-2">
        <h5 className="font-semibold text-green-900">{title}</h5>
        <span className={`font-bold text-lg ${barColor.replace('bg-', 'text-')}`}>{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className={`${barColor} h-2.5 rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ResultCard;
