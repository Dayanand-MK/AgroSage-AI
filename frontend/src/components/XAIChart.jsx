import React from 'react';

export default function XAIChart({ explanation }) {
  if (!explanation) return null;

  return (
    <div className="mt-6">
      <h3 className="text-md font-semibold text-gray-700 mb-3">Why this crop? (Key Factors)</h3>
      <div className="space-y-3">
        {explanation.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-gray-600 uppercase">{item.feature}</span>
              <span className="text-gray-400">{item.importance}% contribution</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-sage-green h-2 rounded-full transition-all duration-1000" 
                style={{ width: `${item.importance}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4 italic">
        * Based on Random Forest feature importance analysis.
      </p>
    </div>
  );
}
