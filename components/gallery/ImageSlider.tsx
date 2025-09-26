'use client';

import React, {useMemo, useRef, useState} from 'react';
import {Box, Flex, Center, BoxProps, FlexProps, HStack} from '@chakra-ui/react';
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
      <Center width={`100%`} height="100%" {...rest}>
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
        <HStack position="absolute" p="16px" transition="0.3s" top="0" left="0" width="100%" height="100%" align="center" justify="space-between" gap="20px" opacity="0" _groupHover={{ opacity: "1" }}>
          <Center
            role="button"
            id={`property_image_prev_btn_${property_id}`}
            boxSize={`24px`}
            bg={`background.1`}
            color={`text.1`}
            opacity={"0.75"}
            onClick={previousSlide}
            transition={`.5s`}
            borderRadius={`full`}
            overflow={`hidden`}
            _hover={{ opacity: "1" }}
          >
            <IoChevronBack fontSize={`20px`} cursor={`pointer`} />
          </Center>
          <Center
            role="button"
            id={`property_image_next_btn_${property_id}`}
            boxSize={`24px`}
            bg={`background.1`}
            color={`text.1`}
            opacity={`.75`}
            onClick={nextSlide}
            transition={`.5s`}
            borderRadius={`full`}
            overflow={`hidden`}
            _hover={{ opacity: "1" }}
          >
            <IoChevronForward fontSize={`20px`} cursor={`pointer`} />
          </Center>
        </HStack>
        {
          Number(images?.length) > 1 ? 
            <HStack
              justify="center"
              align="center"
              left="0"
              bottom="0"
              width="100%"
              p="0"
              gap="0"
              position="absolute"
            >
              <HStack id={`${property_id}_property_carousel_nav_buttons`} width="fit-content" flexWrap="wrap" gap="4px" align="center" justify="center" p="16px">
                {images?.map((image, index) => (
                  <Box
                    key={image}
                    boxSize={`10px`}
                    borderRadius={`full`}
                    cursor={`pointer`}
                    bg={imageIndex === index ? `Grey.15` : `Grey.4`}
                    onClick={e => {
                      e.preventDefault();
                      selectSlide(index);
                    }}
                    transition={`.3s`}
                    transform={imageIndex === index ? "scale(1)" : "scale(0.7)"}
                    opacity={imageIndex === index ? `1` : `.65`}
                  />
                ))}
              </HStack>
            </HStack> :
            null
        }
      </Center>
    </>
  );
};
