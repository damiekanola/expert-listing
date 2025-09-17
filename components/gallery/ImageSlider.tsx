'use client';

import React, {useMemo, useRef, useState} from 'react';
import {Box, Flex, Center, BoxProps, FlexProps, VStack, HStack} from '@chakra-ui/react';
import Image from 'next/image';
import {IoChevronBack, IoChevronForward} from 'react-icons/io5';
import { motion } from 'framer-motion';

interface ImageSliderProps extends BoxProps {
  images?: string[];
  property_id?: string | number;
  arrowPositionStyle?: FlexProps;
};

const MotionFlexBox = motion.create(Flex);

export const ImageSlider = ({images, height = "260px", property_id, width = "100%", ...rest}: ImageSliderProps) => {
  const galleryRef = useRef();
  const [imageIndex, setImageIndex] = useState(0);
  const translateX = useMemo(() => `-${imageIndex * 100}%`, [imageIndex]);

  const nextSlide = () => {
    const slider = document.getElementById(`image_slider-${property_id}`);
    if (slider) {
      if (imageIndex >= (Number(images?.length) - 1)) return;
      setImageIndex(imageIndex + 1);
    }
  };
  const previousSlide = () => {
    const slider = document.getElementById(`image_slider-${property_id}`);
    if (slider) {
      if (imageIndex <= 0) return;
      setImageIndex(imageIndex - 1);
    }
  };

  const selectSlide = (index: number) => {
    const slider = document.getElementById(`image_slider-${property_id}`);
    if (slider) {
      setImageIndex(index);
      if (index == 1) {
        slider?.scrollTo(0, 0);
      } else {
        slider?.scrollTo((index - 1) * slider?.clientWidth || 1000, 0);
      }
    }
  };

  return (
    <>
      <Center className="group" bg={`red`} width={`100%`} {...rest}>
        <Box
          width={width}
          overflow="hidden"
          position="relative"
          id={`image_slider-${property_id}`}
          bg={`rgba(0,0,0,.8)`}
          ref={galleryRef}
          display="flex"
          height={height}
          {...rest}
        >
          <MotionFlexBox 
            flex="1" 
            gap="0" 
            position="relative"
            alignItems="stretch"
            justifyContent="flex-start"
            height={height}
            width={Boolean(images?.length) ? `${100 * Number(images?.length)}` : '100%'}
            animate={{ x: translateX }}
          >
            {images?.map((slideImage, i) => (
              <Box
                key={i}
                minWidth="100%"
                height="100%"
                flex="1"
                position="relative"
                scrollSnapAlign={`start`}
                cursor={'pointer'}
                bg={`background.1`}
              >
                <Image
                  fill
                  style={{objectFit: `cover`}}
                  src={slideImage}
                  alt={`property image`}
                />
              </Box>
            ))}
          </MotionFlexBox>
        </Box>
        <VStack
          justifyContent={`center`}
          zIndex={`1`}
          position={`absolute`}
          top={`0px`}
          bottom={`0px`}
          left={`0px`}
          p={`16px`}
          transition="0.3s"
          opacity={0}
          _groupHover={{ opacity: 1 }}
        >
          <Center
            role="button"
            id={`property_image_prev_btn_${property_id}`}
            boxSize={`32px`}
            bg={`background.1`}
            color={`text.1`}
            opacity={`.75`}
            onClick={previousSlide}
            transition={`.5s`}
            borderRadius={`full`}
            overflow={`hidden`}
          >
            <IoChevronBack fontSize={`20px`} cursor={`pointer`} />
          </Center>
        </VStack>
        <VStack
          justifyContent={`center`}
          zIndex={`1`}
          position={`absolute`}
          top={`0px`}
          bottom={`0px`}
          right={`0px`}
          p={`16px`}
          transition="0.3s"
          opacity={0}
          _groupHover={{ opacity: 1 }}
        >
          <Center
            role="button"
            id={`property_image_next_btn_${property_id}`}
            boxSize={`32px`}
            bg={`background.1`}
            color={`text.1`}
            opacity={`.75`}
            onClick={nextSlide}
            transition={`.5s`}
            borderRadius={`full`}
            overflow={`hidden`}
          >
            <IoChevronForward fontSize={`20px`} cursor={`pointer`} />
          </Center>
        </VStack>
        {
          Number(images?.length) > 1 ? 
            <HStack
              justify={`center`}
              width={`100%`}
              gap={`4px`}
              position="absolute"
              bottom={`10px`}
              left={`0px`}
              right={`0px`}
              zIndex={`1`}
              w={`100%`}
            >
              {images?.map((image, index) => (
                <Box
                  key={image}
                  boxSize={`10px`}
                  borderRadius={`full`}
                  cursor={`pointer`}
                  bg={imageIndex === index ? `Grey.15` : `Grey.4`}
                  onClick={e => {
                    e.preventDefault();
                    selectSlide(index + 1);
                  }}
                  transition={`.3s`}
                  opacity={imageIndex === index + 1 ? `1` : `.7`}
                />
              ))}
            </HStack> :
            null
        }
      </Center>
    </>
  );
};
