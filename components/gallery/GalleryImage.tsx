import { Box, Button, GridItem } from "@chakra-ui/react";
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
    imagesToShow: number;
};

const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);
const MotionGridItem = motion.create(GridItem);

export default function GalleryImage({ index, imageSrc, images, selectImage, imagesToShow, isGalleryExpanded, isShowingFullGallery, expandGallery, collapseGallery }: GalleryImageProperties) {

    const imgLength = images.length;
    const columnSpan = imgLength == 1 ? 2 : 1;
    const rowSpan = (index == 0 || imgLength <= 2) && !isGalleryExpanded ? 2 : 1;
    const displayExpandCollapseButton =  imgLength > 3 && !isShowingFullGallery &&
      ((isGalleryExpanded && ((index + 1) === imagesToShow)) || (!isGalleryExpanded && index == 2));
    const buttonText = isGalleryExpanded ? 
      imagesToShow < images.length ?
        "Show more photos" :
        `Collapse Gallery` : 
        images.length > 9 ?
          "See more photos" :
          `See all ${images?.length} photos`;

    return (
      <MotionGridItem
        key={index}
        colSpan={columnSpan}
        rowSpan={rowSpan}
        position={`relative`}
        display={index < imagesToShow ? `block` : `none`}
      >
        <MotionBox
          key={index}
          onClick={() => selectImage(index)}
          cursor="pointer"
          overflow="hidden"
          borderRadius={`16px`}
          layoutId={`image-${index}`}
          bg="rgba(0, 0, 0, 0.1)"
          h={`100%`}
          p="10px"
          display="flex"
          alignItems="flex-end"
          justifyContent="flex-end"
          position="relative"
        >
            <Image src={imageSrc} alt={`${imageSrc} ${index + 1}`} fill style={{ objectFit: "cover" }} />
            {
              displayExpandCollapseButton ? 
                  <MotionButton
                    position="relative"
                    variant={`glass`}
                    leftIcon={<FiCamera fontSize="18px" />}
                    _hover={{ transform: "scale(1.02)" }}
                    onClick={(event) => {
                      (event).stopPropagation();
                      if (imagesToShow < images?.length) expandGallery();
                      else collapseGallery();
                    }}
                  >
                    {buttonText}
                  </MotionButton> :
                    null
            }
        </MotionBox>
      </MotionGridItem>
    );
}