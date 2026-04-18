export interface Review {
  name: string;
  role?: string;
  date?: string;
  ref?: string;
  rating: number;
  title?: string;
  text: string;
  verified: boolean;
  type: 'standard' | 'featured' | 'accent';
  imageUrl?: string;
}

export interface Feature {
  icon: string;
  label: string;
  description: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Eleanor Vance',
    date: 'OCTOBER 2024',
    rating: 5,
    title: 'A symphony of elegance',
    text: 'The unboxing experience was as delightful as the tea itself. Each element felt intentionally curated, from the heavy silk ribbon to the scent of the dried rosebuds. Truly a gift that speaks volumes.',
    verified: true,
    type: 'standard'
  },
  {
    name: 'James Montgomery',
    role: 'Director',
    ref: 'GILT-8821',
    rating: 5,
    text: '"Simply the most elegant corporate gifting experience I have ever managed. Our clients were genuinely moved."',
    verified: true,
    type: 'featured'
  },
  {
    name: 'Sarah & Tom',
    date: 'SEPTEMBER 2024',
    rating: 5,
    title: 'Perfect Anniversary Surprise',
    text: 'Surprised my wife with this for our 10th. The packaging is elite. My only note is that I wish the biscuits were available for individual purchase later!',
    verified: true,
    type: 'accent'
  },
  {
    name: 'Julian Barnes',
    date: 'AUGUST 2024',
    rating: 5,
    title: 'Exquisite Details',
    text: "The gold-leaf detailing on the macarons was the highlight. It's rare to find something that looks this good and tastes even better.",
    verified: true,
    type: 'standard'
  }
];

export const FEATURES: Feature[] = [
  {
    icon: 'verified',
    label: '100% Satisfaction',
    description: 'Guaranteed delight in every exquisite detail.'
  },
  {
    icon: 'volunteer_activism',
    label: 'Hand-Packed with Love',
    description: 'Curated and assembled by artisan hands.'
  },
  {
    icon: 'local_shipping',
    label: 'White-Glove Delivery',
    description: 'Ensuring perfection from our door to yours.'
  },
  {
    icon: 'eco',
    label: 'Sustainable Luxury',
    description: 'Consciously sourced and beautifully eco-friendly.'
  }
];

export const UGC_PHOTOS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCR4i1gXEnk1cSg_tA_78848I_Xs3DX3ZmEBn4BezybaNHgpaOGPiFLmqp5GW9znjDxR0YbwB_uGAAhIHDEQTtl6Lz1Sls6GhdWKOZQ8J8pBeJlJQtanzuU2xlQza0P13xkEpRMb29J0-jA1s4ZlBPZpGfl3UaMan2K3p1iCkHEG3hpN4awIeNAjcMv4NLKN_tTI19FasRzuFwcKeRO53pTUHsYnqRuU3Eb9oCDvyFjleCukEoiSDcm9eRLA3V03GA5eCPACqfLKkzn',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDMzo-ahTFeN1HApFujHHJeAyA9yW4Y8rKxqcmakveZR-jwqqogUpr11SmONXRsbpgHB0U13aqxdlsHOf3S1_c-cirAADHgqtc7R966O3Pd5ytvF-bUkEQzSb4RkEZMd2IiKVgOS1xSEvXpsPOkf7T9_1LCqIKNpgyjV2h4Pg0XRUEhc6q5PjPYPbr6BaPaY_KzjlrQkDKnc2l5NzctfQFJoGp2AdVXDjhUH-iCmaoEIoIoa5nR__MTbW_heRRN4V8QACwfz71c8L88',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC2iFSoE8YqFYz6IongRSFyqcpVggjNDi8A_GYuIyLVNS9EXz1aWZan1zY-2dcMLuk64QlSw8hbXsUKpiGXmy2wwrtf8KgR8NLbFJ6X6rjAkwZ4WEHtwtp4LHbXpsguVPf_kBt4ZIMjsMJxcwXpZ61HzwFiUwoXaTMoyY_DNLuo0gDRHvGlu03YneLITi6w6-SxFSboxYIia8zz8hae92pBj82Oc8vVlegM2GzJh9h45cCfpukQZuPdEdCBMlLA-hYEHGc2ocjffD19',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCS93afoGwwYF7hp68UotdB54zjWgQlwuQAIRsWUhxOaQcbWaXIevnGkrv7pO4wHnDJzLUA18P5Rhqfm84_h7Megv-eu7iB02J4dll7M8XgkkViiQu_P49flMfDmOde9SK0KxWyHtvbBOngKG9sKI3d6TaLETOPySXYtX8b-wHROCJpN4MzqDFO8g4sbZzaX3opl6S-9gdhYUMPiWjjIJtzAD0vPd5-HjS9H93QNkUX-pYDaPXZeT6cXS3-NVcN8Fn6XGzJkPBsbEJV'
];
