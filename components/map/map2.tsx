import {Map} from '@vis.gl/react-google-maps';
import {Box} from '@chakra-ui/react';

import MapContent from './mapContent';

import {motion} from 'framer-motion';

import { PropertyType } from '@/utils/types/property';

export const MotionBox = motion(Box);

export default function MyMap ({properties, location, handleExpand, isShowingJustMarker, isMapExpanded, defaultZoom = 5, ...rest}: { location?: {lat: number; lng:number}; properties: PropertyType[]; isShowingJustMarker?: boolean; isMapExpanded?: boolean; handleExpand?: () => void; defaultZoom?: number; [key: string]: any }) {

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
      h={`calc(100vh  - calc(${top}px + 32px))`}
      w="55%"
      border="1px soild"
      borderColor="Light2"
      borderRadius="16px"
      borderRightRadius="0px"
      overflow="hidden"
      {...rest}
    >
      <Map mapId="Map_id" defaultCenter={properties?.length < 1 ? location : undefined} defaultZoom={defaultZoom} gestureHandling={'greedy'} disableDefaultUI={true}>
        <MapContent isShowingJustMarker={isShowingJustMarker} isMapExpanded={isMapExpanded} handleExpand={handleExpand} places={properties} />
      </Map>
    </MotionBox>
  );
};