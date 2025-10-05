import logoSrcDark from 'public/assets/shared/desktop/LogoMemento(nofondo).png';
import logoSrcLight from 'public/assets/shared/desktop/LogoMemento(nofondo).png';

import heroBgImageDisk from 'public/assets/home/desktop/bg-pattern-hero-home.svg';
import heroImage from 'public/assets/home/desktop/image-hero-phone.png';

import bgPatternThreeCircle from 'public/assets/shared/desktop/bg-pattern-three-circles.svg';
import bgPatternImageSmall from 'public/assets/shared/desktop/bg-pattern-small-circle.svg';
import bgPatternImageLarge from 'public/assets/shared/desktop/bg-pattern-call-to-action.svg';
import bgPatternProjectIntro from 'public/assets/app-design/desktop/bg-pattern-intro-app.svg';

import australiaImage from 'public/assets/shared/desktop/illustration-australia.svg';
import canadaImage from 'public/assets/shared/desktop/illustration-canada.svg';
import ukImage from 'public/assets/shared/desktop/illustration-united-kingdom.svg';
import salamancaImage from 'public/assets/about/nuevas/salamanca.jpeg';
import laspalmasImage from 'public/assets/about/nuevas/Laspalmas.jpeg';

export const navListItems = ['Our Company', 'locations', 'Contact'];
export const logoSrc = logoSrcDark;

export const bgPatternOneCircleSmall = bgPatternImageSmall;
export const bgPatternCircleProjectLarge = bgPatternProjectIntro;

// Hero Mock data example
export const heroData = {
  heroHeading: 'Award-winning custom designs and digital branding solutions',
  heroDescription:
    'With over 10 years in the industry, we are experienced in creating fully responsive websites, app design, and engaging brand experiences. Find out more about our services.',
  heroBtnText: 'Learn More',
  heroBgImageDisk,
  heroImage,
};

// Values Mock data example
export const valuesData = [
  {
    heading: 'Passionate',
    description:
      'Each project starts with an in-depth brand research to ensure we only create products that serve a purpose. We merge art, design, and technology into exciting new solutions.',
    imageDesk: '/assets/home/desktop/illustration-passionate.svg',
  },
  {
    heading: 'Resourceful',
    description:
      'Everything that we do has a strategic purpose. We use an agile approach in all of our projects and value customer collaboration. It guarantees superior results that fulfill our clients’ needs.',
    imageDesk: '/assets/home/desktop/illustration-resourceful.svg',
  },
  {
    heading: 'Friendly',
    description:
      'We are a group of enthusiastic folks who know how to put people first. Our success depends on our customers, and we strive to give them the best experience a company can provide.',
    imageDesk: '/assets/home/desktop/illustration-friendly.svg',
  },
];

// Our Locations Mock data example
export const ourLocations = [
  {
    country: 'España',
    officeName: 'Salamanca',
    fullAddress: 'Calle Viilalar 6',
    phone: '+34 601235967',
    email: 'mementoinfodesign@gmail.com',
    image: salamancaImage,

  },
  {
    country: 'España',
    officeName: 'Las Palmas de Gran Canaria',
    fullAddress: 'Calle Albareda 77',
    phone: '+34 601235967',
    email: 'mementoinfodesign@gmail.com',
    image: laspalmasImage,

  },
];

// Footer Mock data example
export const footerData = {
  orderProject: {
    heading: 'Let’s talk about your project',
    description:
      'Ready to take it to the next level? Contact us today and find out how our expertise can help your business grow.',
    buttonLabel: 'Get in touch',
    bgPatternImageSmall: bgPatternThreeCircle,
    bgPatternImageLarge,
  },
  logoSrc: logoSrcLight,
  navListItems,
  mainLocation: ourLocations[0],
  socialMediaIcons: [
    {
      iconSrc: '/assets/shared/desktop/icon-facebook.svg',
      altText: 'facebook',
      link: 'https://www.facebook.com/',
    },
    {
      iconSrc: '/assets/shared/desktop/icon-twitter.svg',
      altText: 'twitter',
      link: 'https://twitter.com/',
    },
    {
      iconSrc: '/assets/shared/desktop/icon-instagram.svg',
      altText: 'instagram',
      link: 'https://www.instagram.com/',
    },
    {
      iconSrc: '/assets/shared/desktop/icon-pinterest.svg',
      altText: 'pinterest',
      link: 'https://www.pinterest.com/',
    },
    {
      iconSrc: '/assets/shared/desktop/icon-youtube.svg',
      altText: 'youtube',
      link: 'https://www.youtube.com/',
    },
  ],
  footerCopyright: `© Memento Design 2023 - ${new Date().getFullYear()}. All rights reserved.`,
};

// Projects Mock data example
export const projectsData = [
  {
    id: 'web-design',
    heading: 'Web Design',
    introDescription:
      'We build websites that serve as powerful marketing tools and bring memorable brand experiences.',
    imageMob: '/assets/home/mobile/image-web-design.jpg',
    imageTab: '/assets/home/tablet/image-web-design.jpg',
    imageDesk: '/assets/home/desktop/image-web-design-large.jpg',
    imageDeskSmall: '/assets/home/desktop/image-web-design-small.jpg',
    projects: [
      {
        title: 'Iroko Restaurante',
        description: 'Modern Mediterranean restaurant website with elegant design and online reservation system',
        image: '/assets/web-design/desktop/iroko-banner.png',
        imageAlt: 'Iroko Restaurante',
        link: 'https://irokomallorca.com/es/',
      },
      {
        title: 'Koma Sushi',
        description: 'Contemporary sushi restaurant website featuring menu showcase and delivery platform',
        image: '/assets/web-design/desktop/koma-sushi.png',
        imageAlt: 'Koma Sushi',
        link: 'https://www.komasushi.es/',
      },
      {
        title: 'Can Gavella',
        description: 'Beachfront restaurant website showcasing Mediterranean cuisine and seaside dining experience',
        image: '/assets/web-design/desktop/cangavella.jpg',
        imageAlt: 'Can Gavella',
        link: 'https://www.cangavella.com/',
      },
      {
        title: 'Gtp Lux',
        description: 'Luxury yacht booking app where you can reserve premium boats directly from the website',
        image: '/assets/web-design/desktop/gtplux.png',
        imageAlt: 'Gtp Lux',
        link: 'https://www.gtplux.com/es',
      },
      {
        title: 'Esimplanner',
        description: 'Global eSIM platform offering instant connectivity solutions for worldwide travelers',
        image: '/assets/web-design/desktop/esimplanner.png',
        imageAlt: 'Esimplanner',
        link: 'https://esimplanner.com/es/',
      },
      {
        title: 'Enjoy Grupo',
        description: 'Restaurant and bar group website featuring multiple venues and entertainment experiences',
        image: '/assets/web-design/desktop/enjoy-banner.png',
        imageAlt: 'Enjoy Grupo',
        link: 'https://enjoygroup.es/elchiringuito/',
      },
    ],
  },
  {
    id: 'app-design',
    heading: 'App Design',
    introDescription:
      'Our mobile designs bring intuitive digital solutions to your customers right at their fingertips.',
    imageMob: '/assets/home/mobile/image-app-design.jpg',
    imageTab: '/assets/home/tablet/image-app-design.jpg',
    imageDesk: '/assets/home/desktop/image-app-design.jpg',
    projects: [
      {
        title: 'Bookly',
        description: 'Smart booking app that puts your time under control with instant reservations',
        image: '/assets/app-design/mockup/Bookly.png',
        imageAlt: 'Bookly App',
      },
      {
        title: 'Fit',
        description: 'Fitness and wellness app that helps you train, eat, and progress your way',
        image: '/assets/app-design/mockup/Fit.png',
        imageAlt: 'Fit App',
      },
      {
        title: 'ShopMe',
        description: 'Personalized shopping app that lets you buy what inspires you with frictionless experience',
        image: '/assets/app-design/mockup/Shop.png',
        imageAlt: 'ShopMe App',
      },
      {
        title: 'Eatify',
        description: 'Food delivery app that brings your favorite meals without waiting',
        image: '/assets/app-design/mockup/Eatify.png',
        imageAlt: 'Eatify App',
      },
      {
        title: 'MindBox',
        description: 'Productivity app that organizes your ideas and frees your mind',
        image: '/assets/app-design/mockup/Mindbox.png',
        imageAlt: 'MindBox App',
      },
      {
        title: 'Voyago',
        description: 'Travel app that helps you discover life-changing experiences and travel differently',
        image: '/assets/app-design/mockup/Voyago.png',
        imageAlt: 'Voyago App',
      },
    ],
  },
  {
    id: 'graphic-design',
    heading: 'Graphic Design',
    introDescription:
      'We deliver eye-catching branding materials that are tailored to meet your business objectives.',
    imageMob: '/assets/home/mobile/image-graphic-design.jpg',
    imageTab: '/assets/home/tablet/image-graphic-design.jpg',
    imageDesk: '/assets/home/desktop/image-graphic-design.jpg',
    projects: [
      {
        title: 'Change',
        description: 'Book cover designed for "Change", by Tim Brown',
        image: '/assets/graphic-design/desktop/image-change.jpg',
        imageAlt: 'Change Book Cover',
      },
      {
        title: 'Boxed Water',
        description: 'Minimalist packaging concept for Boxed Water',
        image: '/assets/graphic-design/desktop/image-boxed-water.jpg',
        imageAlt: 'Boxed Water',
      },
      {
        title: 'Science!',
        description: 'Collaborative poster created together with the Art and Science project',
        image: '/assets/graphic-design/desktop/image-science.jpg',
        imageAlt: 'Science!',
      },
    ],
  },
];

// About Mock data example
export const aboutData = {
  heroData: {
    heading: 'About Us',
    description:
      'Founded in 2010, we are a creative agency that produces lasting results for our clients. We’ve partnered with many startups, corporations, and nonprofits alike to craft designs that make real impact. We’re always looking forward to creating brands, products, and digital experiences that connect with our clients’ audiences.',
    imageMob: '/assets/about/nuevas/studio.jpg',
    imageTab: '/assets/about/nuevas/studio.jpg',
    imageDesk: '/assets/about/nuevas/studio.jpg',
    bgSmall: bgPatternOneCircleSmall,
    bgLarge: heroBgImageDisk,
  },
  ourTalent: {
    heading: 'World-class talent',
    description1:
      'We are a crew of strategists, problem-solvers, and technologists. Every design is thoughtfully crafted from concept to launch, ensuring success in its given market. We are constantly updating our skills in a myriad of platforms.',
    description2:
      'Our team is multi-disciplinary and we are not merely interested in form — content and meaning are just as important. We give great importance to craftsmanship, service, and prompt delivery. Clients have always been impressed with our high-quality outcomes that encapsulates their brand’s story and mission.',
    imageMob: '/assets/about/nuevas/equipo.jpg',
    imageTab: '/assets/about/nuevas/equipo.jpg',
    imageDesk: '/assets/about/nuevas/equipo.jpg',
  },
  ourDeal: {
    heading: 'The real deal',
    description1:
      'As strategic partners in our clients’ businesses, we are ready to take on any challenge as our own. Solving real problems require empathy and collaboration, and we strive to bring a fresh perspective to every opportunity. We make design and technology more accessible and give you tools to measure success.',
    description2:
      'We are visual storytellers in appealing and captivating ways. By combining business and marketing strategies, we inspire audiences to take action and drive real results.',
    imageMob: '/assets/about/nuevas/studio.jpg',
    imageTab: '/assets/about/nuevas/studio.jpg',
    imageDesk: '/assets/about/nuevas/studio.jpg',
  },
};

// Contact Mock data example
export const contactData = {
  heading: 'Contact Us',
  description:
    'Ready to take it to the next level? Let’s talk about your project or idea and find out how we can help your business grow. If you are looking for unique digital experiences that’s relatable to your users, drop us a line.',
  formInputs: {
    name: 'Name',
    email: 'Email Address',
    phone: 'Phone',
    message: 'Message',
    button: 'Submit',
  },
  bgLarge: heroBgImageDisk,
  bgSmall: bgPatternImageSmall,
};
