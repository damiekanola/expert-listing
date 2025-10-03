'use client';

import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Box, SimpleGrid, BoxProps, ListItem, List, Center, Icon, Text, Flex} from '@chakra-ui/react';
import {CiCamera} from "react-icons/ci";
import {motion, AnimatePresence, cubicBezier} from 'framer-motion';
import Image from 'next/image';
import GalleryImage from './GalleryImage';
import { useGetScrollPages } from '@/utils/hooks/useGetScrollPages';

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

const EASE = cubicBezier(0.16, 1, 0.3, 1);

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
  const [expandGallery, setExpandGallery] = useState(fullGallery || false);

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
        gridTemplateColumns={expandGallery ? 'repeat(3, 1fr)' : `1fr ${secondColumnWidth}px`}
        gridTemplateRows={expandGallery ? `repeat(${Math.ceil(images?.length / 3)}, 320px)` : "240px 240px"}
      >
        {images.map((image, index) => (
            <GalleryImage
              key={index} 
              index={index} 
              imageSrc={image} 
              images={images} 
              isGalleryExpanded={expandGallery} 
              selectImage={(index: number) => setSelectedImageId(index)}
              expandGallery={() => setExpandGallery(true)}
              collapseGallery={() => setExpandGallery(false)}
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
  const containerRef = useRef<HTMLUListElement>(null);
  const [leftConstraint, setLeftConstraint] = useState(0);
  const [windowWidth, setWindowWidth] = useState<string|number>("100vw");
  const windowWidthString = useMemo(() => typeof windowWidth === 'string' ? windowWidth : `${windowWidth}px`, [windowWidth]);

  const {translateX, page, pages, handleDragUpdate, handleDragEnd} = useGetScrollPages({ containerSelector: "#mobile-gallery-carousel-container", contentSelector: "#mobile-gallery-carousel", dependencies: [photos], });

  useEffect(() => {
    setWindowWidth(window.innerWidth);
  }, [photos]);

  useEffect(() => {
    if (!containerRef.current || typeof windowWidth !== 'number') return;
    setLeftConstraint(windowWidth - containerRef.current.offsetWidth);
  }, [windowWidth, photos]);

  return (
    <Box id="mobile-gallery-carousel-container" width="100%" maxWidth={windowWidthString} overflow="hidden" rounded={{ md: "16px", base: "none" }} display={{ lg: "none", base: "block" }}>
      <MotionBox
        id="mobile-gallery-carousel"
        minWidth="100%" 
        width="fit-content" 
        height={{ md: "515px", base: "348px" }}
        gap="0" 
        drag="x"
        animate={{ x: translateX }}
        dragConstraints={{ left: leftConstraint, right: 0 }}
        onUpdate={handleDragUpdate}
        onPanEnd={handleDragEnd}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <List ref={containerRef} width="fit-content" height="100%" display="grid" gridTemplateColumns={`repeat(${photos?.length}, ${windowWidthString})`} gap="0">
          {
            photos?.map((imageSrc, index) => (
              <ListItem key={index}>
                <Image src={imageSrc} alt={`Gallery image - ${index + 1}`} width={640} height={640} style={{ objectFit: "cover", width: "100%", height: "100%" }} onClick={() => selectImage(index)} />
              </ListItem>
            ))
          }
        </List>
      </MotionBox>
      <Flex position="relative" width="100%" height="0" justify="flex-end">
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
          <Text fontSize="13px" fontWeight="400" lineHeight="150%">{page + 1}/{pages?.length || photos?.length}</Text>
        </Center>
      </Flex>
    </Box>
  );
};