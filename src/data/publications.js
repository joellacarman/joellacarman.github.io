export const publications = [
  {
    id: 'natgeo',
    name: 'National Geographic',
    layout: 'text-grid',
    articles: [
      {
        id: 'poy25',
        title: 'Pictures of the year',
        publicationId: 'natgeo',
        content: 'This is the article content. You can add a detailed write-up here that will appear alongside the image.',
        image: 'poy25',
        date: 'Nov. 2025'
      },
      {
        id: 'hot-water',
        title: 'Hot water',
        publicationId: 'natgeo',
        content: 'More article content goes here. Add as much text as you like.',
        image: 'hot-water',
        date: 'Oct. 2025'
      },
      {
        id: 'penguins',
        title: 'Secrets of the penguins',
        publicationId: 'natgeo',
        content: 'Additional article with more information and details.',
        image: 'penguins',
        date: 'TK Feb. 2025'
      },
      {
        id: 'religion',
        title: 'How will religions grow?',
        publicationId: 'natgeo',
        content: 'Additional article with more information and details.',
        image: 'religion',
        date: 'TK Jan. 2025'
      },
    ]
  },
  {
    id: 'nbc',
    name: 'NBC News Digital',
    layout: 'image-grid',
    articles: [
      // Graphics category
      {
        id: 'spy-balloon',
        title: 'Geometric Patterns',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'spy-balloon',
        caption: 'This <a href="https://www.nbcnews.com/politics/national-security/downed-chinese-balloon-was-200-feet-tall-us-military-says-rcna69371">grapiic</a> has enjoyed 1.5M views on Twitter.',
        articleUrl: 'https://x.com/TomNamako/status/1622755810278359042'
      },
      {
        id: 'fdic',
        title: 'Silicon Valley Bank',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'fdic',
        caption: 'Exploring color relationships in design',
        articleUrl: 'https://www.nbcnews.com/data-graphics/fdic-bank-collapse-deposit-insurance-rcna75066'
      },
      {
        id: 'election-deniers',
        title: 'Election Deniers',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'election-deniers',
        caption: 'Typographic exploration and pairing',
        articleUrl: 'https://www.nbcnews.com/politics/2022-election/republicans-denied-questioned-2020-election-on-ballot-rcna55824'
      },
      // Illustration category
      {
        id: 'pardon-trump',
        title: 'Who would pardon Trump?',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'pardon-trump',
        caption: 'TK',
        articleUrl: 'https://www.nbcnews.com/politics/donald-trump/gop-candidates-stand-potential-trump-pardon-rcna90500'
      },
      {
        id: 'money-laundering',
        title: 'Chinese money laundering operation',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'money-laundering',
        caption: 'TK tkktktktktk',
        articleUrl: 'https://www.nbcnews.com/investigations/marijuana-mexican-cartels-stunning-rise-chinese-money-launderers-rcna158030'
      },
      // Games category
      {
        id: 'cme',
        title: 'Coronal Mass Ejection',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'cme',
        caption: 'User interface design for interactive experiences',
        articleUrl: 'https://www.nbcnews.com/data-graphics/northern-lights-forecast-diagram-graphic-2024-rcna99053'
      },
      {
        id: 'dominion-docs',
        title: 'Fox’s redactions',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'dominion-docs',
        specialType: 'gif',
        caption: 'Game environment creation and asset design',
        articleUrl: 'https://www.nbcnews.com/media/see-fox-news-tried-redact-dominion-defamation-case-rcna77481'
      },
      {
        id: 'maternal-poverty',
        title: 'Trigger law states have a lot of moms in poverty',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'maternal-poverty',
        caption: 'Game environment creation and asset design',
        articleUrl: 'https://www.nbcnews.com/data-graphics/maternal-poverty-levels-higher-abortion-trigger-law-states-rcna35788'
      },
      {
        id: 'savings',
        title: 'Your savings on inflation',
        category: 'graphics',
        publicationId: 'nbc',
        image: 'investments',
        caption: 'Game environment creation and asset design',
        articleUrl: 'https://www.nbcnews.com/business/economy/savings-simulator-money-beating-inflation-rcna92034'
      },
      {
        id: 'mini-truck',
        title: 'Japanese mini-trucks',
        category: 'illustration',
        publicationId: 'nbc',
        image: 'mini-truck',
        caption: 'Game environment creation and asset design',
        articleUrl: 'https://www.nbcnews.com/business/autos/kei-trucks-are-gaining-popularity-us-small-size-low-prices-rcna156653'
      },
      {
        id: 'rockets',
        title: 'Rockets',
        category: 'illustration',
        publicationId: 'nbc',
        image: 'rockets',
        caption: 'It’s not 3D but people liked it anyway.',
        articleUrl: 'https://www.nbcnews.com/specials/failure-to-launch/index.html'
      },
      {
        id: 'jet',
        title: 'Covid confession icons',
        category: 'illustration',
        publicationId: 'nbc',
        image: 'covid-jet',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/data-graphics/coronavirus-confessions-share-anonymous-stories-time-covid-19-rcna24133'
      },
      {
        id: 'dst',
        title: 'Pro/con: Daylight Savings Time',
        category: 'illustration',
        publicationId: 'nbc',
        image: 'dst',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/specials/permanent-daylight-saving-time-pros-cons/index.html'
      },
      {
        id: 'pickleball',
        title: 'Pickleball explainer',
        category: 'illustration',
        publicationId: 'nbc',
        image: 'pickleball',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/data-graphics/pickleball-fastest-growing-sport-pandemic-rcna24620'
      },
      {
        id: 'senate',
        title: 'Senate What If',
        category: 'games',
        publicationId: 'nbc',
        image: 'senate',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/politics/2022-election/senate-what-if-2022-rcna50037'
      },
      {
        id: 'biden-ai',
        title: 'AI audio quiz',
        category: 'games',
        publicationId: 'nbc',
        image: 'biden-ai',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/tech/can-tell-piece-audio-was-made-ai-rcna139769'
      },
      {
        id: 'road-270',
        title: 'Road to 270',
        category: 'games',
        publicationId: 'nbc',
        image: 'road-270',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/specials/road-to-270-electoral-college-interactive-map-2024-election'
      },
      {
        id: 'bitcoin',
        title: 'Bitcoin savings',
        category: 'games',
        publicationId: 'nbc',
        image: 'bitcoin',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/specials/bitcoin-investment-simulator-can-you-beat-the-market/index.html'
      },
    ]
  },
    {
    id: 'others',
    name: 'CNN & others',
    layout: 'image-grid',
    articles: [
      // Graphics category
      {
        id: 'spy-balloon',
        title: 'Geometric Patterns',
        category: 'graphics',
        publicationId: 'cnn-others',
        image: 'spy-balloon',
        caption: 'This <a href="https://www.nbcnews.com/politics/national-security/downed-chinese-balloon-was-200-feet-tall-us-military-says-rcna69371">grapiic</a> has enjoyed 1.5M views on Twitter.',
        articleUrl: 'https://x.com/TomNamako/status/1622755810278359042'
      },
    ]
  }
];

export function getAllEntries(){
  return publications.flatMap((pub) => pub.articles)
}

// Helper function to get unique categories for a publication
export function getCategoriesForPublication(pubId) {
  const pub = publications.find(p => p.id === pubId);
  if (!pub || pub.layout !== 'image-grid') return [];
  
  const categories = [...new Set(pub.articles.map(article => article.category))];
  return categories;
}

// Helper function to get articles by publication and category
export function getArticlesByCategory(pubId, category) {
  const pub = publications.find(p => p.id === pubId);
  if (!pub) return [];
  
  return pub.articles.filter(article => article.category === category);
}
