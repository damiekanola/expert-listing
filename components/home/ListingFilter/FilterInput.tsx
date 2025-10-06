'use client';

import {
  Button,
  PlacementWithLogical,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Portal,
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
        onOpen={handleOpenEvent}
        onClose={onClose}
        closeOnBlur={true}
        placement={placement}
      >
        <PopoverTrigger>{Trigger}</PopoverTrigger>
        <Portal>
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
        </Portal>
      </Popover>
    </>
  );
};
