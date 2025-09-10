'use client';

import {
  Box,
  Button,
  PlacementWithLogical,
  Popover,
  PopoverAnchor,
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
        <PopoverAnchor>
          <Box />
        </PopoverAnchor>
        <PopoverContent width="fit-content" border="0" mt="8" bg="transparent">
          {children}
        </PopoverContent>
      </Popover>
    </>
  );
};
