'use client';

import {
  Button,
  PlacementWithLogical,
  Popover,
  PopoverContent,
  PopoverTrigger,
  useDisclosure,
} from '@chakra-ui/react';
import React, {ReactNode} from 'react';

type FilterInputProps = {
  children: ReactNode; 
  Trigger: ReactNode; 
  placement?: PlacementWithLogical, 
  isDisabled?: boolean;
  handleOpen?: () => void
};

export const FilterInput = ({children, Trigger, handleOpen, placement = "bottom-end", isDisabled = false}: FilterInputProps) => {
  const {onOpen, onClose, isOpen} = useDisclosure();
  const firstFieldRef = React.useRef(null);

  function handleOpenEvent() {
    if(handleOpen) handleOpen();
    onOpen();
  };

  if (isDisabled) return (
    <Button variant="unstyled" display="block" flex="1" width="100" isDisabled={isDisabled} _disabled={{ pointerEvents: "none", opacity: 0.4 }}>
      {Trigger}
    </Button>
  )
  
  return (
    <>
      <Popover
        isOpen={isOpen}
        initialFocusRef={firstFieldRef}
        onOpen={handleOpenEvent}
        onClose={onClose}
        closeOnBlur={true}
        placement={placement}
      >
        <PopoverTrigger>{Trigger}</PopoverTrigger>
        <PopoverContent 
          zIndex={2} 
          boxShadow="none" 
          dropShadow="none" 
          width="fit-content" 
          bg="transparent" 
          outline="none" 
          border="none"
          _focus={{ outline: "none", boxShadow: "none" }}
        >
          {children}
        </PopoverContent>
      </Popover>
    </>
  );
};
