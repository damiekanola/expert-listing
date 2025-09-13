'use client';

import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Box, SimpleGrid, GridItem, BoxProps, Button, Skeleton, ListItem, List, Center, Icon, Text} from '@chakra-ui/react';
import {CiCamera} from "react-icons/ci";
import {motion, AnimatePresence} from 'framer-motion';
import {FiCamera} from 'react-icons/fi';
import Image from 'next/image';

type ExpandedViewProps = {
  selectedImageId: number;
  onDismiss: () => void;
  images: string[];
};

type GalleryProps = {
  images: string[];
  fullGallery?: boolean;
};

interface ExpandedBoxProps extends BoxProps {
  src: string;
  alt: string;
}

const ExpandedBox: React.FC<ExpandedBoxProps> = Box;
const MotionImage = motion.create(Image);
const MotionBox = motion.create(ExpandedBox);
const MotionGrid = motion.create(SimpleGrid);
const MotionGridItem = motion.create(GridItem);
const MotionButton = motion.create(Button);

const ExpandedView: React.FC<ExpandedViewProps> = ({selectedImageId, onDismiss, images}) => {
  const image = images.find((_, index) => index === selectedImageId);

  if (!image) return null;

  return (
    <Box
      position="fixed"
      inset={0}
      zIndex={50}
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
        alt={`image ${selectedImageId}`}
        layoutId={`image-${selectedImageId}`}
        style={{
          zIndex: 50,
          width: "auto",
          height: "auto",
          maxHeight: "90vh",
          maxWidth: "90vw",
          borderRadius: "16px",
          boxShadow: "4px 8px 20px rgba(0, 0, 0, 0.08)"
        }}
      />
    </Box>
  );
};

export const Gallery: React.FC<GalleryProps> = ({images, fullGallery}) => {
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);
  const [expandGallery, setExpandGallery] = useState(fullGallery || false);

  return (
    <MotionBox width="100$">
      <MotionGrid
        display={{ xl: "grid", base: "hidden" }}
        columns={{base: expandGallery ? 18 : 30}}
        gap={`20px`}
        width="full"
        templateRows={
          images.length < 3 ? 
            `515px`: 
            images?.length == 3 ? 
            `240px 240px`: 
            !expandGallery ?
            `325px 170px` :
            `repeat(${Math.ceil(images?.length / 3)}, 325px)`
        }
      >
        {images.map((image, index) => {
          const imgLength = images.length;
          const columnSpan =
            imgLength == 1 ? 30 : imgLength == 2 ? 15: 
            expandGallery ? 6 : index == 0 ? 18 : index == 1 ||  (index == 2 &&  imgLength == 3) ? 12 : 6;

          const rowSpan = expandGallery || imgLength < 3 ? 1 : index == 0 ? 2 : 1;

          return (
            <MotionGridItem
              key={index}
              colSpan={columnSpan}
              rowSpan={rowSpan}
              position={`relative`}
              display={!expandGallery && index > 3 ? `none` : `block`}
            >
              <MotionBox
                key={index}
                onClick={() => setSelectedImageId(index)}
                cursor="pointer"
                overflow="hidden"
                borderRadius={`16px`}
                boxShadow="lg"
                // The magic happens here: layoutId links the thumbnail to the expanded image
                layoutId={`image-${index}`}
                h={`100%`}
                zIndex={index > 3 ? `0` : `1`}
              >
                  <Skeleton position="absolute" top="0" left="0" width="100%" height="100%" rounded="16px" />
                  <Image src={image} alt={`${image} ${index + 1}`} style={{ objectFit: "cover", borderRadius: "16px" }} fill />
                  {
                    ((expandGallery && index + 1 === images?.length)//show this on the last button if gallery expanded
                    || (!expandGallery && index == 3)) //show this on the 4th button if gallery collapsed
                    && !fullGallery && images?.length > 4 //show this if there are at least 5 images and it isnt expanded by default
                      ? (
                        <MotionButton
                          variant={`glass`}
                          zIndex={`1`}
                          position={`absolute`}
                          right={`10px`}
                          bottom={`10px`}
                          onClick={e => {
                            e.stopPropagation();
                            setExpandGallery(!expandGallery);
                          }}
                          leftIcon={<FiCamera fontSize={`18px`} />}
                        >
                          {expandGallery ? `Collapse Gallery` : `See all ${images?.length} photos`}
                        </MotionButton>
                      ) : null
                  }
              </MotionBox>
            </MotionGridItem>
          );
        })}
      </MotionGrid>

      {/* AnimatePresence handles the mounting and unmounting of the ExpandedView */}
      <AnimatePresence>
        {selectedImageId && (
          <ExpandedView
            selectedImageId={selectedImageId}
            onDismiss={() => setSelectedImageId(null)}
            images={images}
          />
        )}
      </AnimatePresence>
      <MobileGrid photos={images} />
    </MotionBox>
  );
};

export function MobileGrid({ photos }: { photos?: string[] }) {
  const containerRef = useRef<HTMLUListElement>(null);
  const [containerDimensions, setContainerDimensions] = useState({ absoluteWidth: 0, leftConstraint: 0 });
  const [windowWidth, setWindowWidth] = useState<string|number>("100vw");
  const windowWidthString = useMemo(() => typeof windowWidth === 'string' ? windowWidth : `${windowWidth}px`, [windowWidth]);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
  }, [photos]);

  useEffect(() => {
    if (!containerRef.current || typeof windowWidth !== 'number') return;
    setContainerDimensions({ absoluteWidth: containerRef.current.offsetWidth, leftConstraint: windowWidth - containerRef.current.offsetWidth });
  }, [windowWidth, photos]);

  return (
    <Box width="100%" position="relative" maxWidth={windowWidthString} overflow="hidden" display={{ xl: "none", base: "block" }}>
      <MotionBox 
        minWidth="100%" 
        width="fit-content" 
        height="348px" 
        gap="0" 
        drag="x"
        dragConstraints={{ left: containerDimensions.leftConstraint, right: 0 }}
      >
        <List ref={containerRef} width="fit-content" height="100%" display="flex" alignItems="stretch" gap="0">
          {
            photos?.map((imageSrc, index) => (
              <ListItem key={index} width={windowWidthString} height="100%" position="relative">
                <Image src={imageSrc} alt={`Gallery image - ${index + 1}`} fill style={{ objectFit: "cover" }} />
              </ListItem>
            ))
          }
        </List>
      </MotionBox>
      <Center
        position="absolute"
        bottom="16px"
        right="16px"
        height="28px"
        px="8px"
        gap="4px"
        border="1px solid"
        borderColor="rgba(0, 0, 0, 0.2)"
        bg="rgba(0, 0, 0, 0.37)"
        color="White"
        rounded="full"
      >
        <Icon as={CiCamera} width="16px" size={16} />
        <Text fontSize="13px" fontWeight="400" lineHeight="150%">1/{photos?.length || 0}</Text>
      </Center>
    </Box>
  );
};