import Image from 'next/image';
import Link from 'next/link';
import type { LocationData } from '@/types/locations';
import { PrimaryButton } from '@/components/base';

export function LocationItem({
  location,
  seeLocationText = 'SEE LOCATION',
}: {
  location: LocationData;
  seeLocationText?: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 w-full h-[480px] flex flex-col">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-br from-primary-default to-secondary-default p-6 text-center flex-shrink-0">
        <figure className="relative rounded-full bg-white/20 backdrop-blur-sm mx-auto w-fit p-2">
          <Image
            className="w-[160px] h-[160px] rounded-full object-cover"
            src={location.image}
            width={160}
            height={160}
            alt={location.country}
            priority
          />
        </figure>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col items-center justify-between flex-grow">
        <div className="text-center flex-grow flex flex-col justify-center">
          <h3 className="text-black text-xl font-semibold uppercase mb-2">{location.officeName}</h3>
          <p className="text-gray-600 text-sm mb-4">{location.country}</p>

          {/* Contact info preview */}
          <div className="text-center text-sm text-gray-500 space-y-1 mb-6">
            <p className="font-medium">{location.fullAddress}</p>
            <p>{location.phone}</p>
          </div>
        </div>

        <div className="flex-shrink-0">
          <Link href={`/locations/#${location.country.toLowerCase().replace(' ', '-')}`}>
            <PrimaryButton onLight>{seeLocationText}</PrimaryButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
