import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import StatusBadge from '../ui/StatusBadge';
import ExpiryBadge from './ExpiryBadge';
import { MapPin, Users, Package } from 'lucide-react';
import { getExpiryTimeLeft, formatWeight } from '../../utils/formatters';
import { EXPIRY_PRIORITY } from '../../utils/constants';

/**
 * @typedef {Object} DonationCardProps
 * @property {Object} donation
 * @property {function} [onAccept]
 * @property {function} [onView]
 * @property {boolean} [showDonor=false]
 * @property {boolean} [showNgo=false]
 */

const DonationCard = ({
  donation,
  onAccept,
  onView,
  showDonor = false,
  showNgo = false
}) => {
  if (!donation) return null;

  // Determine priority based on hours left
  const getPriority = (expiryTime) => {
    if (!expiryTime) return 'LOW';
    const hoursLeft = (new Date(expiryTime) - new Date()) / (1000 * 60 * 60);
    if (hoursLeft <= 2) return 'HIGH';
    if (hoursLeft <= 6) return 'MEDIUM';
    return 'LOW';
  };

  return (
    <Card hover className="flex flex-col h-full overflow-hidden" padding="none">
      {/* Image or gradient placeholder */}
      <div className="h-48 relative overflow-hidden bg-surface-hover">
        {donation.images && donation.images.length > 0 ? (
          <img 
            src={donation.images[0]} 
            alt={donation.foodItem} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full gradient-primary opacity-20" />
        )}
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <StatusBadge status={donation.status} className="shadow-sm backdrop-blur-md bg-white/90" />
          {donation.matchScore && (
            <Badge variant="success" className="shadow-sm backdrop-blur-md bg-white/90 font-bold">
              {donation.matchScore}% Match
            </Badge>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-text line-clamp-1">{donation.foodItem}</h3>
          <Badge variant="neutral">{donation.category}</Badge>
        </div>

        {/* Details */}
        <div className="space-y-3 mt-3 mb-4 flex-1 text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <Package size={16} className="text-primary" />
            <span>{formatWeight(donation.quantity)} &bull; ~{Math.round(donation.quantity * 2.5)} meals</span>
          </div>
          
          <div className="flex items-center gap-2">
            <ExpiryBadge 
              expiryTime={donation.expiryTime} 
              priority={getPriority(donation.expiryTime)} 
            />
          </div>

          {(showDonor || showNgo) && (
            <div className="flex items-start gap-2 pt-2 border-t border-border-light mt-2">
              <Users size={16} className="text-text-secondary shrink-0 mt-0.5" />
              <div className="flex flex-col">
                {showDonor && donation.donorId && (
                  <span className="line-clamp-1">Donor: <span className="font-medium text-text">{donation.donorId.name || 'Anonymous'}</span></span>
                )}
                {showNgo && donation.ngoId && (
                  <span className="line-clamp-1">NGO: <span className="font-medium text-text">{donation.ngoId.name}</span></span>
                )}
              </div>
            </div>
          )}

          {donation.pickupLocation && (
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-text-secondary shrink-0 mt-0.5" />
              <span className="line-clamp-2">{donation.pickupLocation.address}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto pt-4">
          {onView && (
            <Button variant="secondary" className="flex-1" onClick={() => onView(donation)}>
              View Details
            </Button>
          )}
          {onAccept && donation.status === 'available' && (
            <Button variant="primary" className="flex-1" onClick={() => onAccept(donation._id)}>
              Accept
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default DonationCard;
