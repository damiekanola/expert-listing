'use client';

import {useEffect} from 'react';
import {useMap} from '@vis.gl/react-google-maps';

import CustomMarker from './customMarker';
import CustomZoom from './customZoom';
import { PropertyType } from '@/utils/types/property';

export default function MapContent ({places}: { places?: PropertyType[]; }) {
  const map = useMap();

  const handleFitBounds = () => {
    if (!map || places?.length === 0) return;

    const bounds = new google.maps.LatLngBounds();
    
    places?.forEach(({ longitude, latitude }) => {
      bounds.extend(new google.maps.LatLng(latitude, longitude));
    });

    map.fitBounds(bounds, 100);
  };

  useEffect(() => {
    if (map) {
      handleFitBounds();
    }
  }, [map, places]);

  const handleZoomIn = () => {
    if (!map) return;
    const currentZoom = map.getZoom();
    if (currentZoom !== undefined) {
      map.setZoom(currentZoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (!map) return;
    const currentZoom = map.getZoom();
    if (currentZoom !== undefined) {
      map.setZoom(currentZoom - 1);
    }
  };

  return (
    <>
      {places?.map((place, index) => (
        <>
            <CustomMarker
                key={index}
                {...place}
            />
        </>
      ))}
      <CustomZoom handleZoomIn={handleZoomIn} handleZoomOut={handleZoomOut} />
    </>
  );
};