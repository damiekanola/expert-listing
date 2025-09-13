
import {Center, Icon, Stack} from '@chakra-ui/react';
import React from 'react';
import {FiMinus, FiPlus} from 'react-icons/fi';
import {CgExpand} from "react-icons/cg";

const CustomZoom = ({handleZoomOut, handleZoomIn}: { handleZoomIn: () => void; handleZoomOut: () => void; }) => {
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
        display={{ xl: "flex", base: "none" }}
      >
        <Icon as={CgExpand} color="#1E1E1E" boxSize="24px" />
      </Center>
    </Stack>
  );
};

export default CustomZoom;