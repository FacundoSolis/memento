import { ourLocations } from '@/data/global';
import Location from '@/features/locationsPage/Location';
import type { LocationData } from '@/types/locations';

export const metadata = {
  title: 'Locations',
};

export default async function Locations({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`../../../../messages/${locale}.json`)).default as any;

  // Translate locations data
  const translatedLocations = ourLocations.map((location) => {
    const locationKey = location.officeName; // Use officeName as key: 'Salamanca', 'Las Palmas de Gran Canaria'
    const locationData = messages?.Locations?.[locationKey];
    
    return {
      ...location,
      fullAddress: locationData ? 
        `${locationData.Address1} ${locationData.Address2}`.trim() : 
        location.fullAddress,
      phone: locationData?.Phone ?? location.phone,
      email: locationData?.Email ?? location.email,
      // Add separated address data
      addressData: locationData ? {
        street: locationData.Address1,
        city: locationData.Address2
      } : undefined
    };
  });

  const labels = {
    address: messages?.Locations?.Address ?? 'Dirección',
    contact: messages?.Locations?.Contact ?? 'Contacto'
  };

  return (
    <div className="flex flex-col gap-12 py-8 md:gap-16 md:py-12">
      {translatedLocations.map((location: LocationData, index) => (
        <Location 
          key={`${location.country}-${location.officeName}`} 
          location={location} 
          index={index}
          labels={labels}
        />
      ))}
    </div>
  );
}
