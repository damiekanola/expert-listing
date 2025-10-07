
import { shortenPrice } from '@/utils/formatting/amount';
import { cleanNumberString } from '@/utils/formatting/number';
import { PropertyType } from '@/utils/types/property';
import {Box, Center, Text, VStack} from '@chakra-ui/react';
import {AdvancedMarker} from '@vis.gl/react-google-maps';

import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

const CustomMarker = ({isShowingJustMarker, property, onMouseEnter, onMouseLeave}: { isShowingJustMarker?: boolean; property: PropertyType, onMouseEnter: React.MouseEventHandler<HTMLElement>; onMouseLeave: () => void }) => {
  if (isShowingJustMarker) return (
    <AdvancedMarker position={{lng: property.longitude, lat: property.latitude}}>
      <Box width="fit-content" height="fit-content" position="relative">
        <MotionBox 
            position="absolute" 
            top="0" 
            left="0"
            width="100%" 
            aspectRatio="1" 
            rounded="full" 
            bg="#6393F2" 
            initial={{scale: 0, opacity: 0}} 
            animate={{scale: [1, 1.6, 1], opacity: [0, 0.5, 0]}} 
            transition={{duration: 1, repeat: Infinity, ease: "linear" }}
        />     
        <Center 
          position="relative" 
          p="4px"
          rounded="full" 
          bg="background.2"
          fontWeight="600"
          border="1px solid"
          borderColor="border_color.1"
        >
          <Box width="26px" height="26px" rounded="full" bg="#6393F2" />
        </Center>
      </Box>
    </AdvancedMarker>
  );
  else return (
    <AdvancedMarker position={{lng: property.longitude, lat: property.latitude}}>
      <VStack
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        position="relative"
        cursor="pointer"
        className="group"
        gap="0"
        _before={{
          content: '""',
          display: "block",
          position: "absolute",
          bottom: "-5px",
          left: "50%",
          transform: "translateX(-50%) rotate(45deg)",
          width: "10px",
          height: "10px",
          roundedBottomRight: "4px",
          bg: "Green.1",
          zIndex: 0,
        }}
        _hover={{
          _before: {
            bg: "Green.2"
          }
        }}
      >
        <Center 
          position="relative" 
          height="20px" 
          rounded="full" 
          px="6px"
          minWidth="32px"
          bg="Green.1"
          fontFamily="var(--font-sfpro-rounded)"
          fontWeight="600"
          fontSize="13px"
          color="White"
          _groupHover={{
            bg: "Green.2"
          }}
        >
          <Text>
            {
              property?.single_unit || isNaN(Number(property?.units?.length)) ? 
                shortenPrice(cleanNumberString(property?.price ? String(property?.price) : '0')[0]) : 
                `${Number(property?.units?.length)} unit${Number(property?.units?.length) > 1 ? 's' : ''}`
            }
          </Text>
        </Center>
      </VStack>
    </AdvancedMarker>
  );
};

export default CustomMarker;