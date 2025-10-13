'use client';

import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Box, SimpleGrid, BoxProps, ListItem, List, Center, Icon, Text, Flex} from '@chakra-ui/react';
import {CiCamera} from "react-icons/ci";
import {motion, AnimatePresence} from 'framer-motion';
import Image from 'next/image';
import GalleryImage from './GalleryImage';

type ExpandedViewProps = {
  selectedImageId: number;
  onDismiss: () => void;
  images: string[];
  zIndex?: number;
};

type GalleryProps = {
  images: string[];
  fullGallery?: boolean;
  zIndex?: number;
};

interface ExpandedBoxProps extends BoxProps {
  src: string;
  alt: string;
}

const ExpandedBox: React.FC<ExpandedBoxProps> = Box;
const MotionImage = motion.create(Image);
const MotionBox = motion.create(ExpandedBox);
const MotionGrid = motion.create(SimpleGrid);

const ExpandedView: React.FC<ExpandedViewProps> = ({selectedImageId, onDismiss, images, zIndex}) => {
  const image = images.find((imageSrc, index) => imageSrc && index === selectedImageId);

  if (!image) return;

  return (
    <Box
      position="fixed"
      inset={0}
      zIndex={zIndex}
      display="flex"
      alignItems="center"
      justifyContent="center"
      onClick={onDismiss}
    >
      {/* Overlay backdrop with a fade transition */}
      <MotionBox
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.2}}
        position="absolute"
        inset={0}
        cursor="pointer"
        bg="blackAlpha.800"
      />

      {/* The expanded image, linked to the gallery thumbnail via layoutId */}
      <MotionImage
        src={image}
        width={1240}
        height={1240}
        alt={`property image ${selectedImageId + 1} / ${images?.length}`}
        layoutId={`image-${selectedImageId}`}
        style={{
          zIndex,
          width: "90vh",
          height: "90vw",
          objectFit: "contain",
        }}
      />
    </Box>
  );
};

export const Gallery: React.FC<GalleryProps> = ({images, fullGallery, zIndex = 3}) => {
  const [secondColumnWidth, setSecondColumnWidth] = useState(522);
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);

  const [imagesToShow, setImagesToShow] = useState(3);
  const isGalleryExpanded = useMemo(() => imagesToShow > 3, [imagesToShow]);

  const expandGallery = () => {
    setImagesToShow((prev) => (
      images?.length > 3 && prev < images.length ?
        Math.min(images.length, prev + 9) :
        prev
    ));
  };
  const collapseGallery = () => {
    setImagesToShow(3);
  };

  useEffect(() => {
    const mapsAndDeveloperDetails = document.getElementById("property-owner-and-map");
    if (!mapsAndDeveloperDetails) return;
    setSecondColumnWidth(mapsAndDeveloperDetails.offsetWidth);
  }, [images]);

  return (
    <MotionBox width="100%">
      <MotionGrid
        display={{ lg: "grid", base: "none" }}
        gap={{ xl: "20px", base: "12px" }}
        width="full"
        gridTemplateColumns={isGalleryExpanded ? 'repeat(3, 1fr)' : `1fr ${secondColumnWidth}px`}
        gridTemplateRows={isGalleryExpanded ? `repeat(${Math.ceil(imagesToShow / 3)}, 320px)` : "240px 240px"}
      >
        {images.map((image, index) => (
            <GalleryImage
              key={index} 
              index={index} 
              imageSrc={image} 
              images={images} 
              isGalleryExpanded={isGalleryExpanded} 
              selectImage={(index: number) => setSelectedImageId(index)}
              expandGallery={expandGallery}
              collapseGallery={collapseGallery}
              imagesToShow={imagesToShow}
              isShowingFullGallery={fullGallery} 
            />
          ))
        }
      </MotionGrid>

      {/* AnimatePresence handles the mounting and unmounting of the ExpandedView */}
      <AnimatePresence>
        {
          typeof selectedImageId === 'number' && selectedImageId >= 0 ? 
          <ExpandedView
            zIndex={zIndex}
            selectedImageId={Number(selectedImageId)}
            onDismiss={() => setSelectedImageId(null)}
            images={images}
          /> :
          null
        }
      </AnimatePresence>
      <MobileGrid photos={images} selectImage={(index: number) => setSelectedImageId(index === selectedImageId ? null : index)} />
    </MotionBox>
  );
};

export function MobileGrid({ photos, selectImage }: { photos?: string[], selectImage: (index: number) => void }) {
  const imagesRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState("100vw");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleContainerScroll = () => {
    if (!imagesRef.current || !photos?.length) return;

    const currentIndex = Math.ceil(imagesRef.current.scrollLeft / imagesRef.current.offsetWidth);
    setCurrentImageIndex(Math.max(0, Math.min(photos.length - 1, currentIndex)));
  }
  
  useEffect(() => {
    if (!containerRef?.current || !photos?.length) return;
    const newContainerWidth = containerRef.current?.offsetWidth;
    setContainerWidth(newContainerWidth ? `${newContainerWidth}px` : '100vw');
  }, [containerRef, setContainerWidth, photos]);

  return (
    <Box 
      id="mobile-gallery-carousel-container" 
      ref={containerRef}
      width={containerWidth}
      rounded={{ md: "16px", base: "none" }} 
      display={{ lg: "none", base: "block" }}
    >
      <List 
        ref={imagesRef}
        width={containerWidth}
        onScroll={handleContainerScroll}
        height={{ md: "696px", base: "428px" }}
        display="grid" 
        gridTemplateColumns={`repeat(${photos?.length}, ${containerWidth})`}
        gap="0"
        overflowX="auto"
        overflowY="hidden"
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
        {
          photos?.map((imageSrc, index) => (
            <ListItem key={index} scrollSnapAlign="start" position="relative">
              <Image src={imageSrc} alt={`Gallery image - ${index + 1}`} fill style={{ objectFit: "cover" }} onClick={() => selectImage(index)} />
            </ListItem>
          ))
        }
      </List>      
      <Flex position="relative" right="0" bottom="0" width="100%" height="0" justify="flex-end">
        <Center
          position="absolute"
          right="16px"
          bottom="16px"
          height="28px"
          px="8px"
          gap="4px"
          border="1px solid"
          borderColor="rgba(0, 0, 0, 0.2)"
          bg="rgba(0, 0, 0, 0.37)"
          color="White"
          rounded="full"
          width="fit-content"
        >
          <Icon as={CiCamera} width="16px" size={16} />
          <Text fontSize="13px" fontWeight="400" lineHeight="150%">{currentImageIndex + 1}/{photos?.length}</Text>
        </Center>
      </Flex>
    </Box>
  );
};