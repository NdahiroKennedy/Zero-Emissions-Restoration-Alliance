import { FocusArea, TeamMember, Partner } from './types';
import mpoza_hopes from '../assets/images/mpoza_hopes.png';
import tree_planting from '../assets/images/tree_planting.jpeg';
import woman_in_grass_dominated_fields from '../assets/images/woman_in_grass_dominated_fields.jpeg';
import community_education from '../assets/images/community_education.jpeg';
import capable_women from '../assets/images/capable_women.jpeg';
import community from '../assets/images/community.jpeg';
import eco_education from '../assets/images/eco_education.mp4';


// Simple helper to provide beautiful environmental stock photos as fallback when local images are missing
export const getSafeImage = (localPath: string, altTopic: string): string => {
  // Topics: forest, cooperative, bicycle, educate, team, company
  const fallbackUrls: { [key: string]: string } = {
    forest: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=1200&q=80', // Misty Forest
    cooperative: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80', // African Weaver / Artisan
    bicycle: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80', // Bicycle touring
    educate: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', // Education/Classroom
    woman: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=800&q=80', // Strong Community Woman
    team1: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', // Female Leader
    team2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', // Male Leader
    team3: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80', // Community Coordinator
    partner1: 'https://images.unsplash.com/photo-1516156008625-3a9d6067ffd5?auto=format&fit=crop&w=400&q=80', // Local Craft
    partner2: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=400&q=80',  // Eco Coffee Brand
  };

  // Safe checks. Standard absolute images in filetree are mapped here.
  return fallbackUrls[altTopic] || fallbackUrls.forest;
};

export const isVideoSrc = (src: string) => /\.(mp4|webm|ogg)(\?|#|$)/i.test(src);

export const FOCUS_AREAS: FocusArea[] = [
    {
      id: 'biodiversity-restoration',
      title: 'Biodiversity & Reforestation',
      shortDescription: 'Planting native forests and coffee agroforestry with local farmers to lock in carbon and restore bird species.',
      longDescription: 'Rwanda is blessed with rare, rich, hyper-endemic ecosystems. Deforestation and agricultural expansion have fragmented our wildlife. ZERA partners directly with smallholder coffee and subsistence farmers to establish biodiverse native tree buffers, wild bamboo corridors, and active fruit-bearing forest canopies. We pay farmers verified stipends for monitoring and caring for newly planted native species, turning land stewardship into an direct source of secure livelihood.',
      icon: 'TreePine',
      image: tree_planting,
      secondaryImage: tree_planting,
      metrics: [
        { label: 'Trees Planted', value: '142,500+' },
        { label: 'Farmers Engaged', value: '380+' },
        { label: 'Survival Rate', value: '87.4%' },
        { label: 'CO2 Sequestered/yr', value: '3,200 Tons' }
      ],
      projects: [
        'Gishwati Buffer Zone Planting',
        'Native Bamboo Canopy Corridors',
        'The "Coffee-Shade" Agroforestry Scheme',
        'Community Tree Nurseries'
      ],
      stories: [
        {
          author: 'Jacqueline Nyirabahutu',
          role: 'Agroforester in Karongi District',
          quote: 'By planting ZERA native shade trees among my bourbon coffee plants, my yield has increased due to moisture retention, and my children have school fees paid from the care-taking stipends ZERA contributes.'
        }
      ]
    },
    {
      id: 'women-cooperatives',
      title: 'Women-Led Cooperatives',
      shortDescription: 'We empower Rwandan female weavers and cooperative coffee growers with continuous market links and fair wages.',
      longDescription: 'Rwandan women are the cultural anchors and economic powerhouses of grassroots communities. ZERA links rural female associations (specializing in traditional Agaseke weaving, organic honey collection, and fair-trade coffee sorting) directly to global eco-tourists and ethical buyers. By organizing hands-on cultural workshops led directly by coop elders, travelers can learn the math and culture of weaving while purchasing high-quality items without middlemen.',
      icon: 'Heart',
      image: woman_in_grass_dominated_fields,
      secondaryImage: capable_women,
      metrics: [
        { label: 'Active Women Earners', value: '320+' },
        { label: 'Village Cooperatives', value: '6 Partners' },
        { label: 'Avg Income Growth', value: '2.5x' },
        { label: 'Children Educated', value: '540+' }
      ],
      projects: [
        'Mpoza Hopes Community Center',
        'Yo Ki Ga Li Organic Weaving Studio',
        'High-Altitude Honey Harvester Coop',
        'Financial Literacy & Mobile Banking Training'
      ],
      stories: [
        {
          author: 'Betty Mukashema',
          role: 'Founder of Mpoza Hopes Cooperative',
          quote: 'Before our alliance with ZERA, our beautiful weaving was a hobby that brought pennies. Today, we host global travelers in our weaving pavilion, we share our stories, and every weaver owns her own medical insurance card.'
        }
      ]
    },
    // {
    //   id: 'sustainable-tourism',
    //   title: 'Carbon-Free Tourism',
    //   shortDescription: 'Redesigning deep Rwandan safari adventures into fossil-fuel-free e-bike, walking, and paddling excursions.',
    //   longDescription: 'Mass eco-tourism can sometimes run counter to raw nature. We have flipped the script. ZERA specializes in low-impact, premium carbon-free itineraries in Rwanda. Travelers cycle on modern eco-friendly e-bikes across the beautiful Congo Nile Trail, explore local community-crafted coffee walks, sleep in community homestays, and offset their unavoidable flights and commutes by planting their custom tree allocations with the rural farmers they stay with.',
    //   icon: 'Bike',
    //   image: getSafeImage('/assets/images/woman-community.jpg', 'bicycle'),
    //   metrics: [
    //     { label: 'Fossil-Free Journeys', value: '180+' },
    //     { label: 'Miles Sailed / Pedalled', value: '45,000+' },
    //     { label: 'Direct Local Payouts', value: '$84,000+' },
    //     { label: 'Fossil Fuel Saved', value: '11,200 Litres' }
    //   ],
    //   projects: [
    //     'The Congo-Nile Trail E-Cycling Eco-Tour',
    //     'Locally Guided Organic Coffee Journeys',
    //     'Musanze Low-Impact Homestays',
    //     'Lake Kivu Silent Kayaking Trails'
    //   ],
    //   stories: [
    //     {
    //       author: 'Steven Shema',
    //       role: 'ZERA Eco-Tourist & Tech Enthusiast',
    //       quote: 'Riding through the endless mist-capped hills of Musanze on e-bikes without motor noise allowed us to hear the birds, greet remote children on equal footing, and plant 12 native mahogany trees ourselves.'
    //     }
    //   ]
    // },
    {
      id: 'community-education',
      title: 'Community Eco-Education',
      shortDescription: 'Teaching environmental stewardship, computer literacy, and hospitality guides in rural youth clusters.',
      longDescription: 'Long-term environmental protection is impossible without local buy-in. ZERA invests deeply in the next generation. We resource local community hubs with sustainable tech, run interactive weekly youth eco-clubs focused on bird monitoring, native botany, and plastic reduction, and operate an intensive eco-guide training course which transforms raw passion into professional guiding careers.',
      icon: 'GraduationCap',
      image: community_education,
      secondaryImage: eco_education,
      metrics: [
        { label: 'Youth Clubs Founded', value: '14 Clubs' },
        { label: 'Trained Eco-Guides', value: '48 Graduates' },
        { label: 'Weekly Students', value: '850+' },
        { label: 'Eco-Certifications', value: '120+' }
      ],
      projects: [
        'The Musanze Community Learning Library',
        'ZERA Junior Bird Guide Initiative',
        'Village Digital English Workshops',
        'Plastic-Free Village Campaigns'
      ],
      stories: [
        {
          author: 'Didier Bizimungu',
          role: 'ZERA Lead Eco-Guide & Graduate',
          quote: 'ZERA took me in during high school. I joined the eco-club, learned English, got guide training, and now I lead specialized bird tours. The income is paying my sister’s secondary boarding school.'
        }
      ]
    }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'steven-shema',
    name: 'Steven Shema',
    role: 'Co-Founder & Executive Director',
    image: getSafeImage('/assets/images/team/steven-shema.jpg', 'team2'),
    bio: 'Steven is a pioneering social entrepreneur focused on sustainable technologies and eco-system services. He leads ZERA’s strategic vision to prove that environmental conservation and community development can thrive symbiotically.'
  },
  {
    id: 'didier-bizimungu',
    name: 'Didier Bizimungu',
    role: 'Lead Conservationist & Field Guide',
    image: getSafeImage('/assets/images/team/didier-bizimungu.jpg', 'team3'),
    bio: 'Didier is an expert in Rwandan high-altitude ornithology and forest restoration. He oversees the native tree nursery programs and guides travelers through deep, carbon-free wilderness treks.'
  },
  {
    id: 'betty-mukashema',
    name: 'Betty Mukashema',
    role: 'Cooperatives Director & Liaison',
    image: getSafeImage('/assets/images/team/betty-mukashema.jpg', 'team1'),
    bio: 'Betty is community elder and designer of rural empowerment frameworks. She manages direct partnerships with six women-led handicraft and organic farming cooperatives throughout Rwanda.'
  },
  {
    id: 'reagan-shema',
    name: 'Reagan Shema',
    role: 'Carbon Forestry Analyst',
    image: getSafeImage('/assets/images/team/reagan-shema.jpg', 'team2'),
    bio: 'Reagan has academic training in agroforestry and soil mechanics. He tracks carbon absorption, calculates soil health, and leads of ZERA’s scientific tracking of tree survival rates.'
  },
  {
    id: 'rachel-keza',
    name: 'Rachel Keza',
    role: 'Creative Director & Culture Lead',
    image: getSafeImage('/assets/images/team/rachel-keza.jpg', 'team1'),
    bio: 'Rachel creates the educational materials for ZERA’s student eco-clubs and curates the immersive, low-impact cultural interactions for travelers to preserve absolute dignity and authenticity.'
  },
  {
    id: 'joselyne-musengimana',
    name: 'Joselyne Musengimana',
    role: 'Homestay & Hospitality Manager',
    image: getSafeImage('/assets/images/team/joselyne-musengimana.jpg', 'team3'),
    bio: 'Joselyne trains rural community families in standard sanitation, culinary diversity, and hospitality, growing local homes into premium, highly requested homestay locations.'
  },
  {
    id: 'kennedy-rogers-ndahiro',
    name: 'Kennedy Rogers Ndahiro',
    role: 'Operations & Logistics Manager',
    image: getSafeImage('/assets/images/team/kennedy-rogers-ndahiro.jpg', 'team3'),
    bio: 'Kennedy manages e-bike fleets, safety protocols, and supply chains for ecological travel setups. He ensures that every adventure maintains a zero-emission score from arrival to departure.'
  },
  {
    id: 'mama-teta',
    name: 'Mama Teta',
    role: 'Cultural Ambassador & Culinary Expert',
    image: getSafeImage('/assets/images/team/mama-teta.jpg', 'team1'),
    bio: 'Mama Teta is the heart of Musanze community cuisine. She leads travelers in traditional solar-cooking workshops and passes down oral histories of old-growth Rwandan forests.'
  }
];

export const PARTNERS: Partner[] = [
  {
    id: 'impoza-hopes',
    name: 'Mpoza Hopes Communities',
    logo: mpoza_hopes,
    description: 'An independent cooperative of 85+ female artisans weaving premium sisal and sweetgrass bowls and baskets.'
  },
  // {
  //   id: 'yo-ki-ga-li',
  //   name: 'Yo Ki Ga Li Studios',
  //   logo: getSafeImage('/assets/images/partners/yo-ki-ga-li.png', 'partner2'),
  //   description: 'A social-benefit workshop employing young widows in the creating of hand-dyed organic clothing and home fabrics.'
  // }
];
