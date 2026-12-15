import publicationsContent from './publications-content.json' with { type: 'json' };

const publicationData = [
  {
    id: 'natgeo',
    name: 'National Geographic',
    layout: 'image-grid',
    articles: [
      {
        id: 'poy25',
        title: 'Pictures of the year',
        publicationId: 'natgeo',
        content: [],
        images: ['poy25.webp'],
        date: 'Nov. 2025',
        role: 'dev (react)',
        hasAward: true,
        articleUrl: 'https://www.nationalgeographic.com/photography/graphics/pictures-of-the-year-2025'
      },
      {
        id: 'hot-water',
        title: 'Hot water',
        publicationId: 'natgeo',
        content: ['TKTKTKT.'],
        caption: 'I think this is supposed to be the write up',
        images: ['hot-water.webp'],
        date: 'Oct. 2025',
        role: 'design, dev (react), art direction',
        articleUrl: 'https://www.nationalgeographic.com/environment/graphics/ocean-temperature-changes'
      },
      // {
      //   id: 'penguins',
      //   title: 'Secrets of the penguins',
      //   publicationId: 'natgeo',
      //   content: 'Additional article with more information and details.',
      //   image: 'penguins',
      //   date: 'TK Feb. 2025'
      // },
      {
        id: 'religion',
        title: 'How will religions grow?',
        publicationId: 'natgeo',
        content: ['Additional article with more information and details.'],
        images: ['religions.webp'],
        date: 'TK Jan. 2025',
        role: 'design, dev (react), story',
        hasAward: true,
        articleUrl: 'https://www.nationalgeographic.com/culture/graphics/world-religions-global-changes'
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
        id: 'road-270',
        title: 'Road to 270',
        category: 'games',
        publicationId: 'nbc',
        images: ['road-270.webp'],
        caption: 'TK tktkktkt',
        role: 'design, dev (svelte)',
        articleUrl: 'https://www.nbcnews.com/specials/road-to-270-electoral-college-interactive-map-2024-election'
      },
      {
        id: 'money-laundering',
        title: 'Drugs & money',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['money-laundering.webp'],
        caption: 'TK tkktktktktk',
        role: 'illustration, design',
        articleUrl: 'https://www.nbcnews.com/investigations/marijuana-mexican-cartels-stunning-rise-chinese-money-launderers-rcna158030'
      },
      {
        id: 'spy-balloon',
        title: 'The balloon was huge',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['spy-balloon.webp'],
        role: 'illustration, design',
        caption: 'This <a href="https://www.nbcnews.com/politics/national-security/downed-chinese-balloon-was-200-feet-tall-us-military-says-rcna69371">grapiic</a> has enjoyed 1.5M views on Twitter.',
        articleUrl: 'https://x.com/TomNamako/status/1622755810278359042'
      },
      {
        id: 'fdic',
        title: 'Silicon Valley Bank failure',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['fdic.webp'],
        caption: 'TKTKT',
        role: 'illustration, design',
        articleUrl: 'https://www.nbcnews.com/data-graphics/fdic-bank-collapse-deposit-insurance-rcna75066'
      },
      {
        id: 'election-deniers',
        title: 'Election deniers',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['election-deniers.webp'],
        caption: 'tktktk',
        role: 'dev (d3)',
        articleUrl: 'https://www.nbcnews.com/politics/2022-election/republicans-denied-questioned-2020-election-on-ballot-rcna55824'
      },
      {
        id: 'pardon-trump',
        title: 'Who would pardon Trump?',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['pardon-trump.webp'],
        caption: 'TK',
        role: 'ai2html',
        articleUrl: 'https://www.nbcnews.com/politics/donald-trump/gop-candidates-stand-potential-trump-pardon-rcna90500'
      },
      {
        id: 'cme',
        title: 'Coronal mass ejection',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['cme.webp'],
        caption: 'tktktk',
        role: 'illustration',
        articleUrl: 'https://www.nbcnews.com/data-graphics/northern-lights-forecast-diagram-graphic-2024-rcna99053'
      },
      {
        id: 'dominion-docs',
        title: 'Fox’s redactions',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['dominion-docs.gif'],
        caption: 'tktktk',
        role: 'dev (js)',
        articleUrl: 'https://www.nbcnews.com/media/see-fox-news-tried-redact-dominion-defamation-case-rcna77481'
      },
            {
        id: 'mini-truck',
        title: 'Japanese mini-trucks',
        category: 'illustration',
        publicationId: 'nbc',
        images: ['mini-truck.webp'],
        caption: 'tktkt',
        role: 'illustration',
        articleUrl: 'https://www.nbcnews.com/business/autos/kei-trucks-are-gaining-popularity-us-small-size-low-prices-rcna156653'
      },
      {
        id: 'maternal-poverty',
        title: 'Maternal poverty in trigger law states',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['maternal-poverty.webp'],
        caption: 'tktkt',
        role: 'dev (d3)',
        articleUrl: 'https://www.nbcnews.com/data-graphics/maternal-poverty-levels-higher-abortion-trigger-law-states-rcna35788'
      },
           {
        id: 'senate',
        date: 'Oct. 3, 2022',
        title: 'Senate What If',
        category: 'games',
        content: [
          'I designed this piece in response to a simple, three-part brief:',
          'Convey to the reader which seats are up for grabs in the midterms.',
          'Convey which way a seat currently leans.',
          'Let the reader assign those seats to either party and see how the balance of power changes.',
          'I saw a way to elegantly knock out all three of these using a beeswarm chart. The ability to show clustered data made it a natural way to visualize political leanings, even the mix of categorical (Cook ratings) and continuous (win margins) we had here. Using it as interface seemed interesting and elegant.',
          'Because it is a novel way to make selections, we tested the idea of a clickable beeswarm and were pleased to see we weren’t confusing people. For good measure, I added a little more shadow to the circles to help them feel button-y, especially on mobile.',
          'We also worked with accessibility experts to make the game playable for more users. We were able to test the site and implement feedback from real people about the assistive-device experience. All together, this took a considerable amount of development time, probably 1/4 overall, and was a great learning experience. I’ve been in thousands of conversations about accessibility but this was the first time I worked on a project that really implemented it. I’m thankful to have had the opportunity.',
        ],
        publicationId: 'nbc',
        images: ['senate.webp'],
        detailImgs: ['ph_senate-game.png', 'senate-game.png'],
        caption: 'TK tktkktkt',
        role: 'design, dev (d3)',
        articleUrl: 'https://www.nbcnews.com/politics/2022-election/senate-what-if-2022-rcna50037'
      },
      {
        id: 'savings',
        title: 'Inflation & your savings',
        category: 'graphics',
        publicationId: 'nbc',
        images: ['investments.webp'],
        caption: 'TKTKT',
        role: 'design, dev (d3)',
        articleUrl: 'https://www.nbcnews.com/business/economy/savings-simulator-money-beating-inflation-rcna92034'
      },
      {
        id: 'rockets',
        title: 'New rockets',
        category: 'illustration',
        publicationId: 'nbc',
        images: ['rockets.webp'],
        caption: 'It’s not 3D but people liked it anyway.',
        role: 'illustration',
        articleUrl: 'https://www.nbcnews.com/specials/failure-to-launch/index.html'
      },
      {
        id: 'jet',
        title: '‘Covid Confession’ icons',
        category: 'illustration',
        publicationId: 'nbc',
        images: ['covid-jet.webp'],
        caption: 'TK tktkktkt',
        role: 'illustration',
        articleUrl: 'https://www.nbcnews.com/data-graphics/coronavirus-confessions-share-anonymous-stories-time-covid-19-rcna24133'
      },
      // {
      //   id: 'dst',
      //   title: 'Pro/con: Daylight Savings Time',
      //   category: 'illustration',
      //   publicationId: 'nbc',
      //   image: 'dst',
      //   caption: 'TK tktkktkt',
      //   articleUrl: 'https://www.nbcnews.com/specials/permanent-daylight-saving-time-pros-cons/index.html'
      // },
      {
        id: 'pickleball',
        title: 'Pickleball explainer',
        category: 'illustration',
        publicationId: 'nbc',
        images: ['pickleball.webp'],
        caption: 'TK tktkktkt',
        role: 'illustation',
        articleUrl: 'https://www.nbcnews.com/data-graphics/pickleball-fastest-growing-sport-pandemic-rcna24620'
      },
 
      {
        id: 'abortion-laws',
        title: 'Abortion law tracker',
        category: 'graphic',
        publicationId: 'nbc',
        images: ['abortion-law-tracker.webp'],
        role: 'design, dev (d3)',
        caption: 'TK tktkktkt',
        articleUrl: 'https://www.nbcnews.com/data-graphics/abortion-state-tracking-trigger-laws-bans-restrictions-rcna36199'
      },
      {
        id: 'bitcoin',
        title: 'Bitcoin savings',
        category: 'games',
        publicationId: 'nbc',
        images: ['bitcoin.webp'],
        caption: 'TK tktkktkt',
        role: 'design, dev (d3)',
        articleUrl: 'https://www.nbcnews.com/specials/bitcoin-investment-simulator-can-you-beat-the-market/index.html'
      },
      {
        id: 'pyv',
        title: 'Plan your vote',
        category: 'graphic',
        publicationId: 'nbc',
        images: ['pyv.webp'],
        caption: 'TK tktkktkt',
        role: 'design, dev (js)',
        articleUrl: 'https://www.nbcnews.com/specials/plan-your-vote-2022-elections'
      },
    ]
  },
  {
    id: 'others',
    name: 'CNN & others',
    layout: 'image-grid',
    articles: [
      {
        id: 'dem-ideology',
        title: 'Dems shifted left',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'cnn',
        images: ['sm_enten-dem-cand-ideology.webp'],
        caption: 'TKTKTK',
        role: 'ai2html',
        articleUrl: 'https://www.cnn.com/2019/02/12/politics/2020-democratic-field-more-liberal-than-past-years/index.html'
      },
      {
        id: 'debate',
        title: 'Who qualified to debate?',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'cnn',
        images: ['debate-qualified-sm.webp'],
        caption: 'TKTKTK',
        role: 'design, dev (d3)',
        articleUrl: 'https://www.cnn.com/2019/05/09/politics/democratic-primary-debates-tracking-qualifications-polling-fundraising/index.html'
      },
      {
        id: 'trumpg20',
        title: 'Trump at the G20',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'cnn',
        images: ['trump-putin-xi.webp'],
        caption: 'TKTKTK',
        role: 'photo illustration',
        articleUrl: 'https://www.cnn.com/2019/06/26/politics/donald-trump-xi-jinping-vladimir-putin-g20-meetings/index.html'
      },
      {
        id: 'cand-ages',
        title: 'Age range of the candidates',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'cnn',
        images: ['pres-cand-age-sm.webp'],
        caption: 'TKTKTK',
        role: 'design, dev (d3)',
        articleUrl: 'https://www.cnn.com/2019/03/23/politics/2020-presidential-race-generation-gap/index.html'
      },
      {
        id: 'women-in-congress',
        title: 'Women in Congress',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'cnn',
        images: ['women-in-congress-sm.webp'],
        caption: 'TKTKTK',
        role: 'ai2html',
        articleUrl: 'https://www.cnn.com/2018/11/07/politics/history-making-night-for-women/index.html'
      },
      {
        id: 'housing-first',
        title: 'Housing first',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'Urban Institute',
        images: ['denver-hed-sm.webp'],
        caption: 'TKTKTK',
        articleUrl: 'https://www.urban.org/features/housing-first-breaks-homelessness-jail-cycle'
      },
      {
        id: 'recruit',
        title: 'Join NLC',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'National League of Cities',
        images: ['recruit.webp'],
        caption: 'TKTKTK',
        articleUrl: '/assets/pdfs/FINAL-recruiting-brochure.pdf'
      },
            {
        id: 'cake',
        title: '',
        category: 'graphics',
              publicationId: 'cnn-others',
        specificPub: 'Personal project',
        images: ['cake.webp'],
        caption: 'TKTKTK',
        role: 'illustration',
        articleUrl: ''
      },
      {
        id: 'impressions',
        title: '',
        category: 'graphics',
                     publicationId: 'cnn-others',
        specificPub: 'Personal project',
        images: ['page-views.webp'],
        caption: 'TKTKTK',
        role: 'illustration',
        articleUrl: ''
      },
      {
        id: 'mask-chain',
        title: '',
        category: 'graphics',
        publicationId: 'cnn-others',
        specificPub: 'Personal project',
        images: ['mask-chain.webp'],
        caption: 'TKTKTK',
        role: 'illustration',
        articleUrl: ''
      },
      // {
      //   id: 'money-stack',
      //   title: '',
      //   category: 'graphics',
      //   publicationId: 'fun',
      //   image: 'money-stack-100',
      //   role: 'illustration',
      //   caption: 'TKTKTK',
      //   articleUrl: ''
      // },
      {
        id: 'pood',
        title: '',
        category: 'graphics',
             publicationId: 'cnn-others',
        specificPub: 'Personal project',
        images: ['pood.webp'],
        caption: 'TKTKTK',
        role: 'illustration',
        articleUrl: ''
      },
    ]
  }
];

const docPublicationsById = new Map(
  publicationsContent.publications.map((publication) => [publication.id, publication]),
);

export const publications = publicationData.map((publication) => {
  const docPublication = docPublicationsById.get(publication.id);
  
  // If Google Docs has articles for this publication, use that order
  if (docPublication?.articles) {
    const hardcodedArticlesById = new Map(
      publication.articles.map((article) => [article.id, article]),
    );
    
    // Merge each doc article with its hardcoded counterpart (if it exists)
    const mergedArticles = docPublication.articles.map((docArticle) => {
      const hardcodedArticle = hardcodedArticlesById.get(docArticle.id);
      return hardcodedArticle
        ? { ...hardcodedArticle, ...docArticle }
        : docArticle;
    });
    
    return {
      ...publication,
      ...docPublication,
      articles: mergedArticles,
    };
  }
  
  // Fall back to hardcoded articles if no Google Docs data exists
  return publication;
});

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
