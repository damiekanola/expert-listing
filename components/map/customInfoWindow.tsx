'use client';

import {Box, Text} from '@chakra-ui/react';
import { useMap } from '@vis.gl/react-google-maps';

import {motion} from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

const MotionBox = motion(Box);
const CustomInfoWindow = ({amount, position}: {position?: {lat: number; lng: number;}; amount: string;}) => {
    const map = useMap();
    const [infoWindowPosition, setInfoWindowPosition] = useState<{x: number; y: number;}|null>(null);
  
    const updateInfoWindowPosition = useCallback(() => {
      try {
        if (!map || !position) {
            setInfoWindowPosition(null);
            return;
        }

        const projection = map.getProjection();
        if (!projection) return;
  
        const pixelPosition = projection.fromLatLngToPoint(
          new google.maps.LatLng(position.lat, position.lng)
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
  
              setInfoWindowPosition({x, y});
            }
          }
        }
      } catch (error) {
        console.error('Error updating InfoWindow position:', error);
      }
    }, [map, position]);
    
    useEffect(() => {
        if (!map || !position) {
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
    }, [map, position, updateInfoWindowPosition]);

  return (
    <MotionBox
      position="absolute"
      left={infoWindowPosition?.x}
      top={infoWindowPosition?.y}
      p="12px 8px"
      borderRadius="lg"
      zIndex={9}
      minWidth="170px"
      maxW="250px"
      minH="150px"
      bg="Light00"
      boxShadow="0px 10px 25px -5px rgba(0, 0, 0, 0.1), 0px 10px 10px -5px rgba(0, 0, 0, 0.04)"
      opacity={0}
      transformOrigin="50% 100%"
      initial={{
        scale: 0,
        translateX: '-50%',
        translateY: 'calc(-100% - 40px)',
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        mass: 0.8,
      }}
    >
      <Text>{amount}</Text>
      <Box
        bg="Light00"
        boxSize="8px"
        transform="translate(-50%, 50%) rotate(45deg)"
        pos="absolute"
        borderBottomRightRadius="2px"
        bottom="0%"
        left="50%"
      />
    </MotionBox>
  );
};

export default CustomInfoWindow;