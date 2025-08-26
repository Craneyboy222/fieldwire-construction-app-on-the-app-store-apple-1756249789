import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

interface MapProps {
  center: { lat: number; lng: number };
  zoom: number;
  markers?: { lat: number; lng: number }[];
  className?: string;
}

const Map: React.FC<MapProps> = ({ center, zoom, markers = [], className }) => {
  return (
    <div className={className} aria-label="Map view">
      <LoadScript googleMapsApiKey="YOUR_API_KEY">
        <GoogleMap mapContainerStyle={{ width: '100%', height: '100%' }} center={center} zoom={zoom}>
          {markers.map((marker, index) => (
            <Marker key={index} position={marker} />
          ))}
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default Map;
