import { Box, Button, GridItem, Skeleton } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiCamera } from "react-icons/fi";



type GalleryImageProperties = {
    index: number;
    imageSrc: string;
    images: string[];
    selectImage: (imageIndex: number) => void;
    isGalleryExpanded: boolean;
    expandGallery: () => void;
    collapseGallery: () => void;
    isShowingFullGallery?: boolean;
};

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);
const MotionGridItem = motion.create(GridItem);

export default function GalleryImage({ index, imageSrc, images, selectImage, isGalleryExpanded, isShowingFullGallery, expandGallery, collapseGallery }: GalleryImageProperties) {

          const imgLength = images.length;
          const columnSpan = imgLength == 1 ? 
            30 : 
            imgLength == 2 ? 
                15: 
                isGalleryExpanded ? 
                    6 : 
                    index == 0 ? 
                        18 : 
                        index == 1 ||  (index == 2 &&  imgLength == 3) ? 
                            12 : 
                            6;

          const rowSpan = (isGalleryExpanded || imgLength < 3) ? 
            1 : 
            index == 0 ? 
                2 : 
                1;

          const displayExpandCollapseButton =  ((isGalleryExpanded && index + 1 === images?.length) || (!isGalleryExpanded && index == 3)) && !isShowingFullGallery && images?.length > 4 

          return (
            <MotionGridItem
              key={index}
              colSpan={columnSpan}
              rowSpan={rowSpan}
              position={`relative`}
              display={!isGalleryExpanded && index > 3 ? `none` : `block`}
            >
              <MotionBox
                key={index}
                onClick={() => selectImage(index)}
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
                  <Image src={imageSrc} alt={`${imageSrc} ${index + 1}`} style={{ objectFit: "cover", borderRadius: "16px" }} fill />
                  {
                    displayExpandCollapseButton ? 
                        <MotionButton
                          variant={`glass`}
                          zIndex={`1`}
                          position={`absolute`}
                          right={`10px`}
                          bottom={`10px`}
                          onClick={e => {
                            e.stopPropagation();
                            if (isGalleryExpanded) collapseGallery();
                            else expandGallery();
                          }}
                          leftIcon={<FiCamera fontSize={`18px`} />}
                        >
                          {isGalleryExpanded ? `Collapse Gallery` : `See all ${images?.length} photos`}
                        </MotionButton> :
                         null
                  }
              </MotionBox>
            </MotionGridItem>
          );
}