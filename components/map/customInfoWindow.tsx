'use client';

import { PropertyType } from '@/utils/types/property';
import {Box} from '@chakra-ui/react';

import {motion} from 'framer-motion';
import PropertyCard from '../property/card/PropertyCard';
import { useEffect, useRef, useState } from 'react';

const MotionBox = motion.create(Box);
const CustomInfoWindow = ({property, position}: {property: PropertyType; position: {x: number; y: number; mapHeight: number; mapWidth: number;}}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [customInfoWindowPosition, setCustomInfoWindowPosition] = useState({ x: position?.x, y: position?.y });
  const [transformOrigin, setTransformOrigin] = useState("");

  useEffect(() => {
    if (!containerRef.current || !position) return;

    const shouldShowAtBottom = position.y < (containerRef.current.offsetHeight + 36);
    const shouldShowAtRight= position.mapWidth < (position.x + (containerRef.current.offsetWidth / 2));
    const shouldShowAtLeft = position.x < (containerRef.current.offsetWidth / 2);

    const origin = shouldShowAtBottom && shouldShowAtRight ?
      "100% 0%" :
      !shouldShowAtBottom && shouldShowAtRight ?
        "100% 100%" :
        shouldShowAtBottom && !shouldShowAtRight ?
          `${shouldShowAtLeft ? "0%" : "50%"} 0%` :
            !shouldShowAtBottom && !shouldShowAtRight ?
              `${shouldShowAtLeft ? "0%" : "50%"} 100%` :
              "50% 50%"

    setTransformOrigin(origin);
    setCustomInfoWindowPosition({
      x: shouldShowAtRight ? 
        position.x + 40 - (containerRef.current.offsetWidth) :
        position.x - (shouldShowAtLeft ? 24 : (containerRef.current.offsetWidth / 2)),
      y: shouldShowAtBottom ?
        position.y + 10 :
        position.y - (containerRef.current.offsetHeight + 24)
    });
  }, [property, position, setCustomInfoWindowPosition]);

  if (!position) return;

  return (
    <MotionBox
      ref={containerRef}
      position="absolute"
      left={customInfoWindowPosition?.x}
      top={customInfoWindowPosition?.y}
      pointerEvents="none"
      transformOrigin={transformOrigin}
      initial={{
        opacity: 0,
        scale: 0.3,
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