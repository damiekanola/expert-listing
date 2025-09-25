
import { shortenPrice } from '@/utils/formatting/amount';
import { PropertyType } from '@/utils/types/property';
import {Box, Center, Text, VStack} from '@chakra-ui/react';
import {AdvancedMarker} from '@vis.gl/react-google-maps';

import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

const CustomMarker = ({isShowingJustMarker, property, onMouseEnter, onMouseLeave}: { isShowingJustMarker?: boolean; property: PropertyType, onMouseEnter: () => void; onMouseLeave: () => void }) => {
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
    <AdvancedMarker onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} position={{lng: property.longitude, lat: property.latitude}}>
        <VStack
          position="relative"
          gap="0"
          _after={{
            content: '""',
            display: "block",
            position: "relative",
            width: "10px",
            height: "10px",
            roundedBottomRight: "4px",
            transform: "translateY(-50%) rotate(45deg)",
            bg: "Green.2",
            zIndex: 0
          }}
        >
          <Center 
            position="relative" 
            height="20px" 
            rounded="full" 
            px="6px"
            minWidth="24px"
            bg="Green.2"
            fontWeight="600"
            fontSize="13px"
            color="White"
          >
            <Text>{!property?.single_unit ? `${Number(property?.units?.length)} unit${Number(property?.units?.length) > 1 ? 's' : ''}` : shortenPrice(Number(property.price))}</Text>
          </Center>
        </VStack>
    </AdvancedMarker>
  );
};

export default CustomMarker;