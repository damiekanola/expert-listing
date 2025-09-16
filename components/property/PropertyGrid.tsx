'use client';

import React from 'react';
import {SimpleGrid, Skeleton} from '@chakra-ui/react';
import {motion, AnimatePresence} from 'framer-motion';
import PropertyCard from './card/PropertyCard';
import {PropertyOccupationType, PropertyType} from '@/utils/types/property';

const MotionGrid = motion(SimpleGrid);

interface PropertyGridProps {
  properties?: PropertyType[];
  listingsType?: PropertyOccupationType;
  columns?: {base: number; md: number; lg: number};
  showAll?: boolean;
  isLoading: boolean;
}

export const PropertyGrid = ({properties, columns, isLoading}: PropertyGridProps) => {
  // Animation variants for the enter/exit transition
  const itemVariants = {
    initial: {
      opacity: 0,
      scale: 0.8,
    },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
    },
  };


  return (
    <AnimatePresence>
      <MotionGrid columns={columns || {base: 1, md: 2, lg: 3}} gap={"24px 16px"}>
        {
          isLoading ?
            [1, 2, 3, 4, 5, 6].map((item) => <Skeleton key={item} height="320px" rounded="20px" />) :
            properties?.map(data => (
              <PropertyCard key={data.id} data={data} animationVariants={itemVariants} />
            ))
        }
      </MotionGrid>
    </AnimatePresence>
  );
};
