import {Map} from '@vis.gl/react-google-maps';
import {Box} from '@chakra-ui/react';

import MapContent from './mapContent';

import {motion} from 'framer-motion';

import { PropertyType } from '@/utils/types/property';

export const MotionBox = motion.create(Box);

interface MyMapProps { 
  location?: {lat: number; lng:number}; 
  properties: PropertyType[]; 
  isShowingJustMarker?: boolean; 
  isMapExpanded?: boolean; 
  handleExpand?: () => void; 
  defaultZoom?: number; 
  zoom?: number;
  [key: string]: any;
}

export default function MyMap ({properties, location, handleExpand, isShowingJustMarker, isMapExpanded, defaultZoom = 5, zoom, ...rest}: MyMapProps) {

  return (
    <MotionBox
      as={motion.div}
      layout
      animate={{
        scaleX: 1,
      }}
      initial={{
        scaleX: 0,
      }}
      transformOrigin="top left"
      transition={{
        layout: {
          type: 'spring',
          damping: 10,
          stiffness: 50,
        },
      }}
      height="auto"
      w="55%"
      border="1px soild"
      borderColor="Light2"
      borderRadius="16px"
      borderRightRadius="0px"
      overflow="hidden"
      {...rest}
    >
      <Map mapId="Map_id" defaultCenter={properties?.length < 1 ? location : undefined} defaultZoom={defaultZoom} zoom={zoom} gestureHandling={'greedy'} disableDefaultUI={true}>
        <MapContent isShowingJustMarker={isShowingJustMarker} isMapExpanded={isMapExpanded} handleExpand={handleExpand} places={properties} zoom={zoom} />
      </Map>
    </MotionBox>
  );
};