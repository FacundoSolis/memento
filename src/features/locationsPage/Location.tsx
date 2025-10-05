'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import bgCirlceSmall from 'public/assets/shared/desktop/bg-pattern-small-circle.svg';
import { LocationInfo } from '@/components/base';
import { Section } from '@/components/layout';
import type { LocationData } from '@/types/locations';
import { scrollIntoView } from '@/utils/scrollIntoView';

export default function Location({ 
  location, 
  index,
  labels = { address: 'Dirección', contact: 'Contacto' }
}: { 
  location: LocationData & { addressData?: { street: string; city: string } }; 
  index: number;
  labels?: { address: string; contact: string };
}) {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const handleSetLocation = (loc: string) => {
    const section = document.querySelector(`[data-section="${loc}"]`);
    if (section) scrollIntoView(section, 'center');
  };

  useEffect(() => {
    setSelectedLocation(window.location.hash.slice(1));

    if (selectedLocation) {
      handleSetLocation(selectedLocation);
    }
  }, [selectedLocation]);

  return (
    <Section
      dataSection={location.officeName.toLowerCase().replace(/\s+/g, '-')}
      id={location.officeName.toLowerCase().replace(/\s+/g, '-')}
    >
      <div className="container">
        <div
          className={`col-start-0 col-span-12 
              w-full h-full overflow-hidden flex flex-col
              md:col-start-2 md:col-span-10 md:rounded-2xl
              xl:col-start-0 xl:col-span-12 xl:gap-8 xl:flex-row`}
        >
          {/* Location Image */}
          <div className="relative w-full xl:w-1/2">
            <Image
              className="w-full h-[300px] object-cover
                  md:rounded-t-xl xl:rounded-l-xl xl:rounded-tr-none xl:h-full"
              src={location.image}
              priority
              width={600}
              height={400}
              alt={`Vista de ${location.officeName}, ${location.country}`}
            />
          </div>

          {/* Location Details */}
          <div
            className="relative h-[385px] bg-gradient-to-br from-primary-default/20 via-primary-default/10 to-primary-default/5 xl:w-1/2
                md:rounded-b-xl xl:rounded-r-xl xl:rounded-bl-none overflow-hidden xl:flex-1 xl:h-full
                shadow-xl backdrop-blur-sm border border-white/20"
          >
            {/* background image */}
            <picture
              className="absolute top-[-20%] right-[10%] w-fit h-auto opacity-60
                  md:top-[5%] md:right-[5%] md:flex md:h-fit"
            >
              <Image
                className="min-w-[200px] min-h-[200px] max-w-[250px] max-h-[250px]"
                src={bgCirlceSmall}
                priority
                alt="Decorative background pattern"
              />
            </picture>

            <div
              className="relative z-10 text-gray-800 h-full flex flex-col justify-center items-center gap-8 px-6 text-center
                md:text-start md:items-start md:w-fit md:mx-auto xl:text-start xl:px-8 xl:gap-10"
            >
              <div className="text-center md:text-left w-full">
                <h2 className="text-primary-default text-4xl md:text-5xl font-bold mb-4">
                  {location.officeName}
                </h2>
              </div>

              <div
                className="flex flex-col gap-6 w-full items-center md:items-start"
              >
                <LocationInfo 
                  onFooter={false} 
                  location={location} 
                  labels={labels}
                  addressData={location.addressData}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
