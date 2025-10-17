export type Person = {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string; // path under public, e.g. /people/person.jpg
  workDetails: {
    title: string;
    description: string;
    achievements: string[];
    skills: string[];
    duration: string;
  };
};

export const PEOPLE: Person[] = [
  {
    id: 'durgesh-thapa',
    name: 'Durgesh Thapa',
    role: 'Brand Ambassador',
    company: 'CHANGAN Deepal',
    image: '/people/durgesh-thapa.jpg',
    workDetails: {
      title: 'CHANGAN Deepal Marketing Campaign',
      description: 'Executed below-the-line (BTL) campaigns for Nepal\'s premium EV brand, including NADA Auto Show and Exchange Camp.',
      achievements: [
        'Coordinated with top influencers and managed live brand engagement',
        'Featured creative direction for shoots with 10,000+ attendees',
        'Successfully managed brand presence at major automotive events'
      ],
      skills: ['Brand Activation', 'Experimental Marketing', 'Influencer Coordination', 'Event Management'],
      duration: '2023 - Present'
    }
  },
  {
    id: 'shristi-shrestha',
    name: 'Shristi Shrestha',
    role: 'Miss Nepal',
    company: 'CHANGAN Deepal',
    image: '/people/shristi-shrestha.jpg',
    workDetails: {
      title: 'Brand Partnership & Creative Direction',
      description: 'Collaborated on brand campaigns and creative shoots for CHANGAN Deepal\'s premium positioning.',
      achievements: [
        'Developed compelling brand narratives for premium EV market',
        'Created high-impact visual content for social media campaigns',
        'Enhanced brand credibility through strategic celebrity partnerships'
      ],
      skills: ['Brand Strategy', 'Content Creation', 'Celebrity Partnerships', 'Social Media Marketing'],
      duration: '2023 - Present'
    }
  },
  {
    id: 'sabita-karki',
    name: 'Sabita Karki',
    role: 'Marketing Lead',
    company: 'Lalpurja Nepal',
    image: '/people/sabita-karki.jpg',
    workDetails: {
      title: 'Lalpurja Nepal Digital Growth Strategy',
      description: 'Led comprehensive digital marketing strategy resulting in significant lead generation and engagement growth.',
      achievements: [
        'Generated 1,000+ property leads through optimized ad campaigns',
        'Achieved 172 hiring leads with multi-platform content strategies',
        'Boosted overall engagement by 40% with targeted SEO'
      ],
      skills: ['Lead Generation', 'SEO', 'Social Media Marketing', 'Content Strategy'],
      duration: '2022 - 2023'
    }
  },
  {
    id: 'muna-gauchan',
    name: 'Muna Gauchan',
    role: 'Content Creator',
    company: 'CHANGAN Deepal',
    image: '/people/muna-gauchan.jpg',
    workDetails: {
      title: 'Creative Content & Brand Storytelling',
      description: 'Developed engaging content strategies and brand stories that connected with target audiences.',
      achievements: [
        'Created viral content campaigns with high engagement rates',
        'Developed brand voice and storytelling framework',
        'Managed cross-platform content distribution'
      ],
      skills: ['Content Strategy', 'Brand Storytelling', 'Video Production', 'Digital Marketing'],
      duration: '2023 - Present'
    }
  },
  {
    id: 'zegal-team',
    name: 'Zegal Global Team',
    role: 'International SEO',
    company: 'Zegal Global',
    image: '/people/zegal-team.jpg',
    workDetails: {
      title: 'International SEO Optimization',
      description: 'Led international SEO strategy across Hong Kong, Singapore, UK, Australia, and New Zealand.',
      achievements: [
        'Increased domain authority from 54 to 60',
        'Built 6,730+ high-quality backlinks',
        'Boosted monthly traffic by 45% through technical improvements'
      ],
      skills: ['International SEO', 'Data Analytics', 'Technical SEO', 'Keyword Strategy'],
      duration: '2021 - 2022'
    }
  },
  {
    id: 'auto-industry',
    name: 'Automotive Industry Leaders',
    role: 'Industry Partners',
    company: 'NADA Auto Show',
    image: '/people/auto-industry.jpg',
    workDetails: {
      title: 'NADA Auto Show Coordination',
      description: 'Managed comprehensive brand presence and partnerships at Nepal\'s premier automotive exhibition.',
      achievements: [
        'Coordinated with industry leaders and automotive brands',
        'Managed live brand engagement for 10,000+ attendees',
        'Successfully executed exchange camp initiatives'
      ],
      skills: ['Event Management', 'Industry Relations', 'Brand Activation', 'Partnership Development'],
      duration: '2023 - Present'
    }
  }
];

export function getPersonById(id: string) {
  return PEOPLE.find(p => p.id === id);
}



