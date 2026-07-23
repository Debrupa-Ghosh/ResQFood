import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import MatchScoreRing from './MatchScoreRing';
import { MapPin, CheckCircle, Zap } from 'lucide-react';

/**
 * @typedef {Object} MatchCardProps
 * @property {Object} ngo
 * @property {number} score
 * @property {Array<string>} reasons
 * @property {function} onConfirm
 * @property {number} rank
 */

const MatchCard = ({
  ngo,
  score,
  reasons = [],
  onConfirm,
  rank
}) => {
  if (!ngo) return null;

  const rankStyles = {
    1: 'border-l-4 border-l-yellow-400 bg-yellow-50/30',
    2: 'border-l-4 border-l-slate-300',
    3: 'border-l-4 border-l-amber-700/50'
  };

  const getRankBadge = (rank) => {
    switch(rank) {
      case 1: return <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-md mb-2 inline-block">#1 Top Match</span>;
      case 2: return <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-1 rounded-md mb-2 inline-block">#2 Match</span>;
      case 3: return <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-md mb-2 inline-block">#3 Match</span>;
      default: return null;
    }
  };

  return (
    <Card hover className={`relative overflow-hidden ${rankStyles[rank] || ''}`} padding="md">
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        
        {/* Score Ring */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center w-full sm:w-auto">
          {getRankBadge(rank)}
          <MatchScoreRing score={score} size="lg" />
        </div>

        {/* NGO Info */}
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-xl font-bold text-text flex items-center gap-2">
              {ngo.name}
              {ngo.isVerified && <CheckCircle size={18} className="text-primary" />}
            </h3>
            {ngo.distance && (
              <p className="text-sm text-text-secondary flex items-center gap-1 mt-1">
                <MapPin size={14} /> {ngo.distance} km away
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {reasons.map((reason, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-md">
                <Zap size={12} className="text-emerald-500" />
                {reason}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border-light">
            <div>
              <p className="text-xs text-text-secondary">Capacity</p>
              <p className="text-sm font-medium text-text">{ngo.capacity || 'Not specified'}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Reliability</p>
              <p className="text-sm font-medium text-text">{ngo.reliabilityScore || 0}%</p>
            </div>
          </div>
        </div>

        {/* Action */}
        <div className="w-full sm:w-auto flex-shrink-0 flex sm:flex-col justify-end h-full">
          <Button 
            variant={rank === 1 ? 'primary' : 'secondary'} 
            className="w-full sm:w-auto"
            onClick={() => onConfirm(ngo._id)}
          >
            Confirm & Send
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MatchCard;
