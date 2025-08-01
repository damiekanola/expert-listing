'use client';

import {Box} from '@chakra-ui/react';
import Image from 'next/image';
import {Footer} from '../layout/Footer';

export function HomePageComponent() {
  return (
    <Box minHeight={`100vh`}>
      <Box height={`768px`} position={`relative`} w={`100%`} overflow={`hidden`}>
        <Box
          position={`absolute`}
          top={`0px`}
          h={`433px`}
          w={`100%`}
          background={`linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, #000000 100%)`}
          zIndex={`1`}
        />
        <Image src={`/images/home_hero.png`} alt="Hero" fill style={{objectFit: `cover`}} />
        <Box
          h={`300px`}
          w={`100%`}
          background={`linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)`}
          position={`absolute`}
          bottom={`0px`}
          zIndex={`1`}
        />
      </Box>
      <Footer />
    </Box>
  );
}
