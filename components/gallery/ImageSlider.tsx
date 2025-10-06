'use client';

import React, {useMemo, useRef, useState} from 'react';
import {Box, Flex, Center, BoxProps, FlexProps, HStack} from '@chakra-ui/react';
import Image from 'next/image';
import {IoChevronBack, IoChevronForward} from 'react-icons/io5';
import { cubicBezier, motion } from 'framer-motion';

interface ImageSliderProps extends BoxProps {
  images?: string[];
  property_id?: string | number;
  arrowPositionStyle?: FlexProps;
};

const MotionFlexBox = motion.create(Flex);

const EASE = cubicBezier(0.16, 1, 0.3, 1);


export const ImageSlider = ({images, height = "260px", property_id, width = "100%", ...rest}: ImageSliderProps) => {
  const galleryRef = useRef();
  const [imageIndex, setImageIndex] = useState(0);
  const translateX = useMemo(() => `-${imageIndex * 100}%`, [imageIndex]);

  const selectSlide = (index: number) => {
    if ((index >= Number(images?.length)) || (index < 0)) return;
    setImageIndex(index);
  };

  const nextSlide = () => {
    selectSlide(imageIndex + 1);
  };
  const previousSlide = () => {
    selectSlide(imageIndex - 1);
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
          flex="1"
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
            transition={{ duration: 0.5, ease: EASE }}
          >
            {images?.map((slideImage, i) => (
              <Box
                key={i}
                minWidth="100%"
                height="100%"
                flex="1"
                position="relative"
                scrollSnapAlign="start"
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
        <Center
          position="absolute"
          transition="0.5s"
          top="50%"
          left="16px"
          transform="translateY(-50%)"
          as="button"
          id={`property_image_prev_btn_${property_id}`}
          boxSize={`24px`}
          bg={`background.1`}
          color={`text.1`}
          opacity={"0"}
          onClick={previousSlide}
          rounded={`full`}
          overflow={`hidden`}
          _hover={{ opacity: "1" }}
          _groupHover={{ opacity: "0.75" }}
        >
          <IoChevronBack fontSize={`20px`} cursor={`pointer`} />
        </Center>
        <Center
          position="absolute"
          transition="0.5s"
          top="50%"
          right="16px"
          transform="translateY(-50%)"
          as="button"
          id={`property_image_next_btn_${property_id}`}
          boxSize={`24px`}
          bg={`background.1`}
          color={`text.1`}
          opacity={`0`}
          onClick={nextSlide}
          rounded={`full`}
          overflow={`hidden`}
          _hover={{ opacity: "1" }}
          _groupHover={{ opacity: "0.75" }}
        >
          <IoChevronForward fontSize={`20px`} cursor={`pointer`} />
        </Center>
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
                  <Center key={image || index} as="button" onClick={() => selectSlide(index)} width="12px" height='12px'>
                    <Box
                      key={image}
                      display="block"
                      boxSize={`10px`}
                      borderRadius={`full`}
                      cursor={`pointer`}
                      transition={`.3s`}
                      transform={imageIndex === index ? "scale(1)" : "scale(0.7)"}
                      opacity={imageIndex === index ? `1` : `.65`}
                      bg={imageIndex === index ? `Grey.15` : `Grey.4`}
                    />
                  </Center>
                ))}
              </HStack>
            </HStack> :
            null
        }
      </Center>
    </>
  );
};



export function ImageSliderAlt ({images, height = "260px", property_id, width = "100%", ...rest}: ImageSliderProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const selectSlide = (index: number) => {
    if ((index >= Number(images?.length)) || (index < 0)) return;
    setImageIndex(index);

    if (!galleryRef.current) return;
    galleryRef.current?.scrollTo(index * galleryRef.current.offsetWidth, 0);
  };

  const nextSlide = () => {
    selectSlide(imageIndex + 1);
  };
  const previousSlide = () => {
    selectSlide(imageIndex - 1);
  };

  const handleContainerScroll = () => {
    if (!galleryRef.current || !images?.length) return;

    const currentIndex = Math.ceil(galleryRef.current.scrollLeft / galleryRef.current.offsetWidth);
    setImageIndex(Math.max(0, Math.min(images.length - 1, currentIndex)));
  }


  return (
    <>
      <Center width={`100%`} height="100%" {...rest}>
        <Box
          width={width}
          position="relative"
          id={`image_slider-${property_id}`}
          bg={`rgba(0,0,0,.8)`}
          display="flex"
          height={height}
          {...rest}
        >
          <Box 
            ref={galleryRef}
            onScroll={handleContainerScroll}
            flex="1" 
            gap="0" 
            position="relative"
            alignItems="stretch"
            justifyContent="flex-start"
            height={height}
            width="100%"
            display="grid"
            gridTemplateColumns={`repeat(${images?.length}, 100%)`}
            overflowY="hidden"
            overflowX="scroll"
            scrollBehavior="smooth"
            scrollSnapType="x mandatory"
            scrollPaddingTop="0"
            sx={{
              scrollbarWidth: 'none',
              '-ms-overflow-style': 'none',
              '&::-webkit-scrollbar': {
                display: 'none',
              },
            }}
          >
            {images?.map((slideImage, i) => (
              <Box
                key={i} 
                width="100%"
                height="100%"
                flex="1"
                position="relative"
                scrollSnapAlign="start"
                bg="background.1"
              >
                <Image
                  fill
                  style={{objectFit: `cover`}}
                  src={slideImage}
                  alt={`property image`}
                />
              </Box>
            ))}
          </Box>
        </Box>
        <Center
          position="absolute"
          transition="0.5s"
          top="50%"
          left="16px"
          transform="translateY(-50%)"
          as="button"
          id={`property_image_prev_btn_${property_id}`}
          boxSize={`24px`}
          bg={`background.1`}
          color={`text.1`}
          opacity="0"
          onClick={previousSlide}
          rounded={`full`}
          overflow={`hidden`}
          _hover={{ opacity: "1" }}
          _groupHover={{ opacity: "0.75" }}
        >
          <IoChevronBack fontSize={`20px`} cursor={`pointer`} />
        </Center>
        <Center
          position="absolute"
          transition="0.5s"
          top="50%"
          right="16px"
          transform="translateY(-50%)"
          as="button"
          id={`property_image_next_btn_${property_id}`}
          boxSize={`24px`}
          bg={`background.1`}
          color={`text.1`}
          opacity="0"
          onClick={nextSlide}
          rounded={`full`}
          overflow={`hidden`}
          _hover={{ opacity: "1" }}
          _groupHover={{ opacity: "0.75" }}
        >
          <IoChevronForward fontSize={`20px`} cursor={`pointer`} />
        </Center>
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
                  <Center key={image || index} as="button" onClick={() => selectSlide(index)} width="12px" height='12px'>
                    <Box
                      key={image}
                      display="block"
                      boxSize={`10px`}
                      borderRadius={`full`}
                      cursor={`pointer`}
                      transition={`.3s`}
                      transform={imageIndex === index ? "scale(1)" : "scale(0.7)"}
                      opacity={imageIndex === index ? `1` : `.65`}
                      bg={imageIndex === index ? `Grey.15` : `Grey.4`}
                    />
                  </Center>
                ))}
              </HStack>
            </HStack> :
            null
        }
      </Center>
    </>
  );
};
