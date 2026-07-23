import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {Object} MatchScoreRingProps
 * @property {number} score
 * @property {'sm'|'md'|'lg'} [size='md']
 * @property {string} [color]
 */

const MatchScoreRing = ({ score = 0, size = 'md', color }) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const sizes = {
    sm: { width: 48, strokeWidth: 4, text: 'text-sm' },
    md: { width: 80, strokeWidth: 6, text: 'text-xl' },
    lg: { width: 120, strokeWidth: 8, text: 'text-3xl' }
  };
  
  const { width, strokeWidth, text } = sizes[size];
  const radius = (width - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  
  // Determine color if not provided
  let strokeColor = color;
  if (!strokeColor) {
    if (score >= 80) strokeColor = '#16A34A'; // emerald-600
    else if (score >= 60) strokeColor = '#F97316'; // orange-500
    else strokeColor = '#EF4444'; // red-500
  }
  
  useEffect(() => {
    // Simple count up animation
    const duration = 1000;
    const startTime = performance.now();
    
    const updateScore = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setAnimatedScore(Math.floor(score * easeOut));
      
      if (progress < 1) {
        requestAnimationFrame(updateScore);
      }
    };
    
    requestAnimationFrame(updateScore);
  }, [score]);

  return (
    <div className="relative inline-flex items-center justify-center flex-col">
      <svg width={width} height={width} className="transform -rotate-90">
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <motion.circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (score / 100) * circumference }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className={`font-bold tabular-nums text-text ${text}`}>
          {animatedScore}%
        </span>
      </div>
    </div>
  );
};

export default MatchScoreRing;
