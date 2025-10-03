'use client';

import { PropertyType } from '@/utils/types/property';
import {Box} from '@chakra-ui/react';

import {motion} from 'framer-motion';
import PropertyCard from '../property/card/PropertyCard';

const MotionBox = motion.create(Box);
const CustomInfoWindow = ({property, position}: {property: PropertyType; position: {x: number; y: number}}) => {
  if (!position) return;

  return (
    <MotionBox
      position="absolute"
      left={position?.x}
      top={position?.y}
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
      <PropertyCard isMapInfoWindow data={property} />
    </MotionBox>
  );
};

export default CustomInfoWindow;