export const PHONE_NUMBER = '2348105338572';

export const createWhatsAppLink = (
  phoneNumber: string,
  message: string): string => {
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
};