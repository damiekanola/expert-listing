
import {Center, Icon, Stack} from '@chakra-ui/react';
import React from 'react';
import {FiMinus, FiPlus} from 'react-icons/fi';
import {CgArrowsExpandRight} from "react-icons/cg";
import { BsArrowsAngleContract } from 'react-icons/bs';

const CustomZoom = ({handleZoomOut, handleZoomIn, isMapExpanded, handleExpand}: { handleZoomIn: () => void; handleZoomOut: () => void; isMapExpanded?: boolean; handleExpand?: () => void; }) => {
  return (
    <Stack
      position="absolute"
      top="24px"
      right="32px"
      gap="14px"
    >
      <Center
        hidden
        role="button"               
        width="50px" 
        height="50px" 
        border="1px solid" 
        borderColor="border_color.1" 
        rounded="full" 
        bg="background.2"
        boxShadow="3px 4px 8.17px rgba(0,0,0,0.06)"
        onClick={handleZoomIn}
      >
        <Icon boxSize={'16px'} as={FiPlus} />
      </Center>
      <Center 
        hidden
        role="button" 
        width="50px" 
        height="50px" 
        border="1px solid" 
        borderColor="border_color.1" 
        rounded="full" 
        bg="background."
        boxShadow="3px 4px 8.17px rgba(0,0,0,0.06)"
        onClick={handleZoomOut}
      >
        <Icon boxSize={'16px'} as={FiMinus} />
      </Center>
      <Center 
        role="button" 
        width="50px" 
        height="50px" 
        border="1px solid" 
        borderColor="border_color.1" 
        rounded="full" 
        bg="background.2"
        boxShadow="3px 4px 8.17px rgba(0,0,0,0.06)"
        display={{ lg: handleExpand ? "flex" : "none", base: "none" }}
        onClick={handleExpand}
      >
        <Icon as={!isMapExpanded  ? CgArrowsExpandRight : BsArrowsAngleContract} color="#1E1E1E" boxSize="20px" />
      </Center>
    </Stack>
  );
};

export default CustomZoom;