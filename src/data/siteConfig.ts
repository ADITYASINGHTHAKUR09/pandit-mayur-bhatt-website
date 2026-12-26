export interface SocialAccount {
  id: 'instagram' | 'youtube' | 'facebook' | 'google' | 'whatsapp';
  platform: string;
  handle: string;
  displayValue: string;
  url: string;
}

export const SITE_CONFIG = {
  phoneDisplay: '+44 7466 606713',
  phoneHref: 'tel:+447466606713',
  whatsappNumber: '447466606713',
  email: 'mayurbhatt51@gmail.com',
  googleProfileUrl: 'https://share.google/SUgFaKJmrxn7CsrHu',
  socials: [
    {
      id: 'instagram',
      platform: 'Instagram',
      handle: '@hindu_priest_mayur_bhatt',
      displayValue: '@hindu_priest_mayur_bhatt',
      url: 'https://www.instagram.com/hindu_priest_mayur_bhatt?avpt=MTVpMDY1NDA1c2oyNw%3D%3D&utm_source=qr',
    },
    {
      id: 'youtube',
      platform: 'YouTube',
      handle: '@mayurbhatt309',
      displayValue: 'youtube.com/@mayurbhatt309',
      url: 'https://youtube.com/@mayurbhatt309?si=vC6vMofesvMnxlfw',
    },
    {
      id: 'facebook',
      platform: 'Facebook',
      handle: 'Pandit Mayur Bhatt',
      displayValue: 'facebook.com/share/1CSctAVryp',
      url: 'https://www.facebook.com/share/1CSctAVryp/?mibextid=wwXIfr',
    },
    {
      id: 'google',
      platform: 'Google Reviews',
      handle: 'View Google Profile',
      displayValue: 'share.google/SUgFaKJmrxn7CsrHu',
      url: 'https://share.google/SUgFaKJmrxn7CsrHu',
    },
    {
      id: 'whatsapp',
      platform: 'WhatsApp',
      handle: '+44 7466 606713',
      displayValue: '+44 7466 606713',
      url: 'https://wa.me/447466606713',
    },
  ] as SocialAccount[],
};
