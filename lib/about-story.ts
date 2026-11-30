export const aboutStory = {
  headline: ['A Mother’s Determination.', 'A Son’s Beginning.', 'A Family’s Dairy Journey.'],
  summary: 'What began as a family effort in 2018 grew through patience, quality, supervision, and the trust of the people we served.',
  origin: {
    heading: 'A Beginning Built on Family.',
    paragraphs: [
      'In the early days of 2018, while K. Tharun Kumar was stepping into college, a new journey was beginning at home.',
      'Together with his mother, he entered the dairy business with a simple purpose: to build a dependable source of income for the family while creating something that could grow through honest work and customer trust.',
    ],
    image: '/images/story/family-dairy-beginning.webp',
    alt: 'A steel milk churn, measuring jug and notebook on a worktop in soft morning light',
  },
  struggle: {
    heading: 'Before Growth Came the Hard Work.',
    paragraphs: [
      'The early journey came with its share of challenges. Quality had to be maintained. Every process needed attention. Every customer mattered. Every day required supervision, consistency, and responsibility.',
      'There was no shortcut to building trust. The business grew one customer, one requirement, and one day at a time.',
    ],
    priorities: ['Quality', 'Consistency', 'Supervision', 'Responsibility', 'Trust'],
  },
  trust: {
    heading: 'Trust Became the First Measure of Growth.',
    paragraphs: [
      'In the early years, earning the confidence of customers was an achievement in itself. Consistent service, attention to quality, and personal involvement helped build the relationships that became the foundation of the business.',
      'Word of mouth became one of the strongest ways the journey moved forward.',
    ],
    measures: [['2018', 'The beginning'], ['Quality', 'The standard'], ['Trust', 'The foundation'], ['Word of mouth', 'The growth engine']],
  },
  family: {
    heading: 'One Journey',
    paragraphs: [
      'Behind every growing family business is a story of people who kept showing up.',
      'For RSS Milk & Dairy Products, the journey began with a mother and son working through the early challenges together, learning, adapting, supervising, and building trust one customer at a time.',
    ],
  },
};

export const aboutEducation = {
  name: 'K. Tharun Kumar',
  heading: 'From the Family Business to the Next Chapter.',
  summary: 'Alongside the family business, Tharun completed his BCA at Madras Christian College and his M.Sc. in Data Science at Hindustan University. His journey brings together the practical values of a family-run business and an interest in what education, technology, and data can make possible.',
  degrees: [
    { title: 'BCA', school: 'Madras Christian College (MCC)' },
    { title: 'M.Sc. Data Science', school: 'Hindustan University' },
  ],
};

export const aboutTimeline = [
  { period: '2018', title: 'The beginning', summary: 'RSS Milk & Dairy Products begins its journey as a family effort.' },
  { period: 'Early years', title: 'Building trust', summary: 'Quality, supervision, consistency, and customer relationships become the foundation.' },
  { period: 'Word of mouth', title: 'Growing through relationships', summary: 'Customer trust gradually helps the business establish itself.' },
  { period: 'Today', title: 'A family business with a future', summary: 'Continuing to serve households and businesses while carrying forward the values that shaped the beginning.' },
];

export const aboutValues = [
  { title: 'Quality', summary: 'Doing the work properly, every day.' },
  { title: 'Trust', summary: 'Earned through consistency and care.' },
  { title: 'Consistency', summary: 'Reliable attention to every requirement.' },
  { title: 'Family', summary: 'Built from a family effort.' },
  { title: 'Responsibility', summary: 'Taking ownership of the work.' },
  { title: 'Tradition', summary: 'Respecting the values that started the journey.' },
];

type AboutVideo = {
  heading: string;
  summary: string;
  poster: string;
  posterAlt: string;
  source: { src: string; type: string } | null;
  captions: { src: string; language: string; label: string } | null;
};

export const aboutVideo: AboutVideo = {
  heading: 'From Milk to the Moments We Share.',
  summary: 'Every dairy product begins with the care given to the process. Take a closer look at the journey behind the dairy we bring to our customers.',
  poster: '/images/journey/fresh-milk.webp',
  posterAlt: 'Illustrative close-up of milk being poured into a steel bowl',
  source: { src: '/video/rss-dairy-journey.mp4', type: 'video/mp4' },
  captions: { src: '/video/rss-dairy-journey.en.vtt', language: 'en', label: 'English scene descriptions' },
};

export const aboutClosing = {
  heading: 'Built with Effort. Strengthened by Trust. Moving Forward Together.',
  summary: 'What began as a small family effort in 2018 continues as a journey shaped by quality, responsibility, customer relationships, and the values that brought us here.',
  productsLabel: 'Explore our products',
  whatsappLabel: 'WhatsApp us',
};
