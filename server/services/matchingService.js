function deg2rad(deg) { return deg * (Math.PI/180); }

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1);
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c; // Distance in km
}

export const getTopMatches = (donation, ngos) => {
  const maxDistance = 50; // km
  const scoredNgos = ngos.map(ngo => {
    let score = 0;
    let reasons = [];
    
    // Check if coords exist
    const donorLat = donation.donor?.profile?.latitude;
    const donorLon = donation.donor?.profile?.longitude;
    const ngoLat = ngo.profile?.latitude;
    const ngoLon = ngo.profile?.longitude;

    if (donorLat && donorLon && ngoLat && ngoLon) {
      const distance = getDistanceFromLatLonInKm(donorLat, donorLon, ngoLat, ngoLon);
      if (distance <= maxDistance) {
        score += (1 - (distance / maxDistance)) * 0.25;
        reasons.push(`Nearby (${distance.toFixed(1)} km)`);
      }
    } else {
      // fallback
      score += 0.1;
    }

    if (ngo.profile?.capacity) {
      const capacityScore = Math.min(ngo.profile.capacity / donation.quantity, 1) * 0.20;
      score += capacityScore;
      if (capacityScore > 0.1) reasons.push('Good capacity match');
    }

    const acceptedTypes = ngo.profile?.foodTypesAccepted || [];
    if (acceptedTypes.includes(donation.category)) {
      score += 0.15;
      reasons.push('Accepts this food type');
    } else {
      score += 0.15 * 0.3;
    }

    // Default other scores
    score += 0.15; // Hours overlap
    score += 0.10; // Acceptance rate
    score += (donation.donor?.reliabilityScore || 100) / 100 * 0.10; // Reliability
    score += 0.05; // Availability

    return { ngo, score, reasons };
  });

  return scoredNgos.sort((a, b) => b.score - a.score).slice(0, 3).map(m => ({ ...m.ngo, matchScore: m.score, matchReasons: m.reasons }));
};
