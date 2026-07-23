import { generateCodes, generateQRImage } from '../services/qrService.js';
import QRVerification from '../models/QRVerification.js';
import Donation from '../models/Donation.js';

export const generateQR = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.donationId);
    if (!donation) return res.status(404).json({ success: false, message: 'Donation not found' });
    
    let qrVerif = await QRVerification.findOne({ donation: donation._id });
    if (!qrVerif) {
      const { pickupCode, deliveryCode } = generateCodes();
      qrVerif = await QRVerification.create({
        donation: donation._id,
        pickupCode,
        deliveryCode
      });
    }

    const pickupQR = await generateQRImage(`PICKUP:${qrVerif.pickupCode}`);
    const deliveryQR = await generateQRImage(`DELIVERY:${qrVerif.deliveryCode}`);

    res.json({ success: true, data: { pickupQR, deliveryQR } });
  } catch (error) {
    next(error);
  }
};

export const verifyPickup = async (req, res, next) => {
  try {
    const { code } = req.body;
    const qrVerif = await QRVerification.findOne({ pickupCode: code });
    if (!qrVerif) return res.status(400).json({ success: false, message: 'Invalid pickup code' });
    if (qrVerif.pickupVerified) return res.status(400).json({ success: false, message: 'Already verified' });

    qrVerif.pickupVerified = true;
    qrVerif.pickupAt = new Date();
    await qrVerif.save();
    
    await Donation.findByIdAndUpdate(qrVerif.donation, { status: 'picked-up' });

    res.json({ success: true, message: 'Pickup verified' });
  } catch (error) {
    next(error);
  }
};

export const verifyDelivery = async (req, res, next) => {
  try {
    const { code } = req.body;
    const qrVerif = await QRVerification.findOne({ deliveryCode: code });
    if (!qrVerif) return res.status(400).json({ success: false, message: 'Invalid delivery code' });
    if (qrVerif.deliveryVerified) return res.status(400).json({ success: false, message: 'Already verified' });

    qrVerif.deliveryVerified = true;
    qrVerif.deliveryAt = new Date();
    await qrVerif.save();
    
    await Donation.findByIdAndUpdate(qrVerif.donation, { status: 'delivered' });

    res.json({ success: true, message: 'Delivery verified' });
  } catch (error) {
    next(error);
  }
};
