import React from 'react';

export function LocationInfo({ 
  location, 
  onFooter,
  labels = { address: 'Dirección', contact: 'Contacto' },
  addressData
}: { 
  location: any; 
  onFooter?: boolean;
  labels?: { address: string; contact: string };
  addressData?: { street: string; city: string };
}) {
  // Use provided addressData or fallback to splitting fullAddress
  const streetAddress = addressData?.street || location.fullAddress.split(',')[0];
  const cityCountry = addressData?.city || location.fullAddress.split(',').slice(1).join(',').trim();

  return (
    <>
      {/* Headers row */}
      <div className="flex flex-col md:flex-row md:gap-12 w-full">
        <div className={`flex flex-col gap-2 items-center md:items-start ${onFooter ? 'text-white/50' : 'text-black'}`}>
          <p className="text-center md:text-start font-bold">{labels.address}</p>
        </div>
        <div className={`flex flex-col gap-2 items-center md:items-start ${onFooter ? 'text-white/50' : 'text-black'}`}>
          <p className="text-center md:text-start font-bold">{labels.contact}</p>
        </div>
      </div>

      {/* Content rows */}
      <div className="flex flex-col md:flex-row md:gap-12 w-full">
        <div className={`flex flex-col gap-1 items-center md:items-start ${onFooter ? 'text-white/50' : 'text-black'}`}>
          <p className="text-center md:text-start max-w-[200px]">{streetAddress}</p>
          <p className="text-center md:text-start max-w-[200px]">{cityCountry}</p>
        </div>
        <div className={`flex flex-col gap-1 items-center md:items-start ${onFooter ? 'text-white/50' : 'text-black'}`}>
          <p className="text-center md:text-start">{location.phone}</p>
          <p className="text-center md:text-start max-w-[200px]">{location.email}</p>
        </div>
      </div>
    </>
  );
}
