'use client';

import {useCallback, useEffect, useState} from 'react';
import {useMap} from '@vis.gl/react-google-maps';

import CustomMarker from './customMarker';
import CustomZoom from './customZoom';
import { PropertyType } from '@/utils/types/property';
import CustomInfoWindow from './customInfoWindow';

export default function MapContent ({places, isMapExpanded, isShowingJustMarker, zoom, handleExpand}: { places?: PropertyType[]; isShowingJustMarker?: boolean; isMapExpanded?: boolean; zoom?: number; handleExpand?: () => void }) {
  const map = useMap();

  const [selectedPlace, setSelectedPlace] = useState<PropertyType | null>(null);
  const [infoWindowPosition, setInfoWindowPosition] = useState<{x: number; y: number; mapWidth: number; mapHeight: number} | null>(null);  
  
  const updateInfoWindowPosition = useCallback(() => {
    if (!map || !selectedPlace) {
      setInfoWindowPosition(null);
      return;
    }

    try {
      const projection = map.getProjection();
      if (!projection) return;

      const pixelPosition = projection.fromLatLngToPoint(
        new google.maps.LatLng(selectedPlace.latitude, selectedPlace.longitude)
      );

      if (pixelPosition) {
        const bounds = map.getBounds();
        const zoom = map.getZoom();

        if (bounds && zoom !== undefined) {
          const scale = Math.pow(2, zoom);
          const mapDiv = map.getDiv();
          const mapBounds = mapDiv?.getBoundingClientRect();

          if (mapBounds) {
            const x =
              pixelPosition.x * scale -
              projection.fromLatLngToPoint(bounds.getSouthWest())!.x * scale;
            const y =
              pixelPosition.y * scale -
              projection.fromLatLngToPoint(bounds.getNorthEast())!.y * scale;

            
            const mapRect = document.getElementById("search-map-container")?.getBoundingClientRect()
            const mapWidth = mapRect?.width || 0;
            const mapHeight = mapRect?.height || 0;
            
            setInfoWindowPosition({x, y, mapWidth, mapHeight});
          }
        }
      }
    } catch (error) {
      console.error('Error updating InfoWindow position:', error);
    }
  }, [map, selectedPlace]);


  const handleFitBounds = () => {
    if (!map || places?.length === 0) return;

    const bounds = new google.maps.LatLngBounds();
    
    places?.forEach(({ longitude, latitude }) => {
      bounds.extend(new google.maps.LatLng(latitude, longitude));
    });

    map.fitBounds(bounds, 100);
  };

  const handleMarkerClick = (place: PropertyType) => {
    setSelectedPlace({ ...place });
  };

  const handleCloseInfoWindow = () => {
    setSelectedPlace(null);
    setInfoWindowPosition(null);
  };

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

  useEffect(() => {
    if (map) {
      handleFitBounds();
    }
  }, [map, places]);

  useEffect(() => {
    if (!map || !selectedPlace) {
      setInfoWindowPosition(null);
      return;
    }

    updateInfoWindowPosition();

    const idleListener = map.addListener('idle', updateInfoWindowPosition);
    const zoomChangedListener = map.addListener('zoom_changed', updateInfoWindowPosition);

    return () => {
      google.maps.event.removeListener(idleListener);
      google.maps.event.removeListener(zoomChangedListener);
    };
  }, [map, selectedPlace, updateInfoWindowPosition]);

  useEffect(() => {
    if (!map || !zoom || typeof zoom === "number") return;
    const listener = map.addListener('idle', () => {
      map.setZoom(zoom);
      listener.remove()
    });

    return () => {
      if (listener) listener.remove();
    };
  }, []);

  return (
    <>
      {places?.map((place, index) => (
            <CustomMarker
              isShowingJustMarker={isShowingJustMarker}
              key={index}
              onMouseEnter={() => handleMarkerClick(place)}
              onMouseLeave={handleCloseInfoWindow}
              property={place}
            />
              
      ))}
      {
        (selectedPlace && infoWindowPosition) ?
          <CustomInfoWindow property={selectedPlace} position={infoWindowPosition} /> :
          null
      }
      <CustomZoom isMapExpanded={isMapExpanded} handleExpand={handleExpand} handleZoomIn={handleZoomIn} handleZoomOut={handleZoomOut} />
    </>
  );
};