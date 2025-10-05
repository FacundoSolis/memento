// footer data props

import Image from 'next/image';
import Link from 'next/link';
import { Logo, PrimaryButton } from '@/components/base';
import { Section } from '@/components/layout';
import { ourLocations } from '@/data/global';

interface FooterData {
  orderProject: {
    heading: string;
    description: string;
    buttonLabel: string;
    bgPatternImageSmall: string;
    bgPatternImageLarge: string;
  };
  logoSrc: any;
  navListItems: string[];
  mainLocation: {
    country: string;
    officeName: string;
    fullAddress: string;
    phone: string;
    email: string;
  };
  socialMediaIcons: {
    iconSrc: string;
    altText: string;
    link: string;
  }[];
  footerCopyright: string;
}

export default function Footer({ 
  data, 
  classes, 
  labels = { 
    address: 'Dirección', 
    phone: 'Teléfono', 
    email: 'Email', 
    followUs: 'Síguenos' 
  } 
}: { 
  data: FooterData; 
  classes: string;
  labels?: {
    address: string;
    phone: string;
    email: string;
    followUs: string;
  };
}) {
  const { orderProject, logoSrc, navListItems, mainLocation, socialMediaIcons, footerCopyright } =
    data;

  return (
    <footer className={`${classes} `}>
      <Section className="h-fit min-h-fit w-full absolute top-10 left-0 z-10 xl:top-[76px] xl:min-h-[292px]">
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl bg-primary-default col-start-2 col-span-10  xl:col-start-0 xl:col-span-12 xl:flex-row">
            {/* backgrounds pattern images */}
            <picture className="absolute top-0 right-0 w-full h-full z-10">
              <Image
                className="absolute bottom-[-15%] right-[-5%] rotate-[270deg]  min-w-[584px] min-h-[584px] md:hidden"
                src={orderProject.bgPatternImageSmall}
                priority
                alt="A beautiful background circle"
              />

              <Image
                className="hidden md:block absolute w-[584px] h-[584px] md:min-w-[876px] md:bottom-[-55%] md:right-0"
                src={orderProject.bgPatternImageLarge}
                priority
                alt="A beautiful background circle"
              />
            </picture>

            <div className="h-[380px] relative z-20 text-white flex flex-col gap-6 items-center justify-center px-2 xl:flex-row xl:h-[292px] xl:max-h-[292px] xl:justify-between xl:gap-10 xl:px-24">
              <div className="flex flex-col items-center  gap-6 xl:items-start ">
                <h3 className="text-3xl max-w-[250px] text-center xl:max-w-sm xl:text-4xl xl:text-start">
                  {orderProject.heading}
                </h3>
                <p className="max-w-md text-center xl:text-start">{orderProject.description}</p>
              </div>
              <div>
                <PrimaryButton onLight={false}>
                  <Link href="/contact">{orderProject.buttonLabel}</Link>
                </PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-black">
        <div className="container relative pb-12 pt-60 xl:pt-32">
          <div className="col-start-2 col-span-10 flex flex-col gap-8 xl:col-start-0 xl:col-span-12">
            {/* Header section with logo and navigation */}
            <div className="flex flex-col items-center gap-8 text-white relative md:flex-row md:justify-between pb-8 border-b border-dark-grey border-opacity-50">
              <Logo logoSrc={logoSrc} />
              <nav>
                <ul className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
                  {navListItems.map((item, index) => {
                    // Map to correct English URLs regardless of translated text
                    let itemLink: string;
                    if (index === 0 || item === 'Our Company' || item === 'شركتنا') {
                      itemLink = '/about';
                    } else if (index === 1 || item === 'Locations' || item === 'المواقع') {
                      itemLink = '/locations';
                    } else if (index === 2 || item === 'Contact' || item === 'اتصل بنا') {
                      itemLink = '/contact';
                    } else {
                      itemLink = `/${item.toLowerCase().replace(' ', '-')}`;
                    }

                    return (
                      <li key={index}>
                        <Link
                          href={itemLink}
                          className="text-sm text-center tracking-[2px] uppercase text-white hover:text-primary-default transition-colors duration-300"
                        >
                          {item}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Contact and locations section */}
            <div className="flex flex-col gap-8">
              {/* Locations and contact grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Salamanca */}
                <div className="flex flex-col items-center md:items-start gap-3">
                  <h5 className="text-primary-default text-base font-semibold tracking-[1px] uppercase text-center md:text-left">
                    {ourLocations[0].officeName}
                  </h5>
                  <div className="flex flex-col gap-1 items-center md:items-start w-full" style={{ textAlign: 'center' }}>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-[1px]" style={{ textAlign: 'center' }}>{labels.address}</p>
                    <p className="text-white text-sm" style={{ textAlign: 'center' }}>{ourLocations[0].fullAddress}</p>
                    <p className="text-white text-sm" style={{ textAlign: 'center' }}>{ourLocations[0].officeName}, {ourLocations[0].country}</p>
                  </div>
                </div>

                {/* Las Palmas */}
                <div className="flex flex-col items-center md:items-start gap-3">
                  <h5 className="text-primary-default text-base font-semibold tracking-[1px] uppercase text-center md:text-left">
                    Las Palmas
                  </h5>
                  <div className="flex flex-col gap-1 items-center md:items-start w-full" style={{ textAlign: 'center' }}>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-[1px]" style={{ textAlign: 'center' }}>{labels.address}</p>
                    <p className="text-white text-sm" style={{ textAlign: 'center' }}>{ourLocations[1].fullAddress}</p>
                    <p className="text-white text-sm" style={{ textAlign: 'center' }}>{ourLocations[1].officeName}, {ourLocations[1].country}</p>
                  </div>
                </div>

                {/* Contact (shared for both locations) */}
                <div className="flex flex-col items-center md:items-start gap-3">
                  <h5 className="text-primary-default text-base font-semibold tracking-[1px] uppercase text-center md:text-left">
                    Contacto
                  </h5>
                  <div className="flex flex-col gap-1 items-center md:items-start w-full" style={{ textAlign: 'center' }}>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-[1px]" style={{ textAlign: 'center' }}>{labels.phone}</p>
                    <p className="text-white text-sm" style={{ textAlign: 'center' }}>{ourLocations[0].phone}</p>
                  </div>
                  <div className="flex flex-col gap-1 items-center md:items-start w-full" style={{ textAlign: 'center' }}>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-[1px]" style={{ textAlign: 'center' }}>{labels.email}</p>
                    <p className="text-white text-sm break-all" style={{ textAlign: 'center' }}>{ourLocations[0].email}</p>
                  </div>
                </div>
              </div>

              {/* Social Media - centered */}
              <div className="flex flex-col items-center gap-4 pt-6 border-t border-dark-grey border-opacity-30">
                <h4 className="text-white text-sm tracking-[2px] uppercase">{labels.followUs}</h4>
                <ul className="flex flex-row gap-3">
                  {socialMediaIcons.map((icon, index) => (
                    <li key={index}>
                      <Link 
                        href={icon.link}
                        className="block p-2 hover:bg-primary-default rounded-full transition-colors duration-300"
                      >
                        <Image
                          src={icon.iconSrc}
                          width={18}
                          height={18}
                          alt={icon.altText}
                          priority
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center pt-6 border-t border-dark-grey border-opacity-50">
              <p className="text-xs leading-6 tracking-tight text-light-grey">
                {footerCopyright}
              </p>
            </div>
          </div>
        </div>
      </Section>
    </footer>
  );
}
