export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  content: string;
  relatedProductIds: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'the-art-of-the-ribbon',
    title: 'The Art of the Ribbon: A Sensory Prelude',
    excerpt: 'Discover how the texture and color of a single silk ribbon can convey emotions that words often fail to capture. Our head concierge shares her guide to the perfect finish.',
    author: 'Elena Rossi',
    date: 'Nov 12, 2024',
    category: 'The Craft',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI6f6mNnU2E7A9_tA_78848I_Xs3DX3ZmEBn4BezybaNHgpaOGPiFLmqp5GW9znjDxR0YbwB_uGAAhIHDEQTtl6Lz1Sls6GhdWKOZQ8J8pBeJlJQtanzuU2xlQza0P13xkEpRMb29J0-jA1s4ZlBPZpGfl3UaMan2K3p1iCkHEG3hpN4awIeNAjcMv4NLKN_tTI19FasRzuFwcKeRO53pTUHsYnqRuU3Eb9oCDvyFjleCukEoiSDcm9eRLA3V03GA5eCPACqfLKkzn',
    content: "In an age of instantaneous delivery and digital vouchers, the physical act of hand-wrapping a gift remains one of the few truly tactile expressions of affection. It is a slow, deliberate ritual that begins long before the first fold is made. At Velvet & Gilt, we believe the exterior of a gift should be a silent prelude to the treasures within—a sensory experience involving weight, texture, and the soft whisper of silk against heavy card.",
    relatedProductIds: ['1', '2']
  },
  {
    slug: 'the-alchemy-of-scent',
    title: 'The Alchemy of Scent & Paper',
    excerpt: 'Exploring the intersection of botanical fragrances and premium stationery in modern gifting rituals.',
    author: 'James Montague',
    date: 'Oct 28, 2024',
    category: 'Sensory',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMzo-ahTFeN1HApFujHHJeAyA9yW4Y8rKxqcmakveZR-jwqqogUpr11SmONXRsbpgHB0U13aqxdlsHOf3S1_c-cirAADHgqtc7R966O3Pd5ytvF-bUkEQzSb4RkEZMd2IiKVgOS1xSEvXpsPOkf7T9_1LCqIKNpgyjV2h4Pg0XRUEhc6q5PjPYPbr6BaPaY_KzjlrQkDKnc2l5NzctfQFJoGp2AdVXDjhUH-iCmaoEIoIoa5nR__MTbW_heRRN4V8QACwfz71c8L88',
    content: "The first thing your recipient experiences isn't the gift itself—it's the ambient aroma that escapes as the lid is lifted. We explore how fine fragrance oils and weighted cardstock create a lasting memory.",
    relatedProductIds: ['3', '4']
  },
  {
    slug: 'winter-blooms-mayfair',
    title: 'Winter Blooms of Mayfair',
    excerpt: 'A curated look at the seasonal botanicals making their way into our winter collection.',
    author: 'Sienna Bloom',
    date: 'Oct 15, 2024',
    category: 'Seasonal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2iFSoE8YqFYz6IongRSFyqcpVggjNDi8A_GYuIyLVNS9EXz1aWZan1zY-2dcMLuk64QlSw8hbXsUKpiGXmy2wwrtf8KgR8NLbFJ6X6rjAkwZ4WEHtwtp4LHbXpsguVPf_kBt4ZIMjsMJxcwXpZ61HzwFiUwoXaTMoyY_DNLuo0gDRHvGlu03YneLITi6w6-SxFSboxYIia8zz8hae92pBj82Oc8vVlegM2GzJh9h45cCfpukQZuPdEdCBMlLA-hYEHGc2ocjffD19',
    content: "Winter in Mayfair brings a unique palette of muted greens and deep berries. We discuss the sustainable sourcing of our winter botanicals.",
    relatedProductIds: ['5']
  }
];
