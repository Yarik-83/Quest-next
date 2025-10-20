'use client'


import Spinner from '@/components/Spinner'
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'
const mapApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

const containerStyle = {
  width: '648px',
  height: '100%',
  borderRadius: '16px',
};

const center = {
  lat: 49.8415233,
  lng: 24.0303101,
};


export default function Map() {

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: mapApiKey!,
    language: 'uk',
  })

  return (isLoaded ?
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={18}
    >
      <Marker position={center} />
    </GoogleMap>
    : <div className='w-162 h-full flex items-center justify-center bg-[#7b7676] rounded-2xl ' >
      <Spinner size='50' />
    </div>
  )
}


