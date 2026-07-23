import crypto from 'crypto';
import QRCode from 'qrcode';

export const generateCodes = () => {
  const pickupCode = crypto.randomBytes(4).toString('hex').toUpperCase();
  const deliveryCode = crypto.randomBytes(4).toString('hex').toUpperCase();
  return { pickupCode, deliveryCode };
};

export const generateQRImage = async (data) => {
  try {
    return await QRCode.toDataURL(data);
  } catch (err) {
    console.error(err);
    return null;
  }
};
