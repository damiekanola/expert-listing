'use client';

import { CustomerContext } from '@/app/context';
import {PropertyOccupationType} from '@/utils/types/property';
import {Box, Center, HStack, Text} from '@chakra-ui/react';
import {motion} from 'framer-motion';
import { useContext, useEffect, useState } from 'react';

const TRANSACTION_TYPES = [
  {
    title: "Buy",
    value: "sale"
  },
  {
    title: "Rent",
    value: "rent"
  },
  {
    title: "Commercial",
    value: "commercial"
  }
];

const MotionBox = motion.create(Box);

export const ListingTypeToggle = () => {
  const { type: transactionType, changeCustomerType } = useContext(CustomerContext);
  
  const [activeIndex, setActiveIndex] = useState(TRANSACTION_TYPES.findIndex(({value}) => value === transactionType));
  const [activeBlockWidths, setActiveBlockWidth] = useState([0, 0, 0]);

  const selectTransactionType = (transactionType: string, index: number) => {
    changeCustomerType(transactionType as PropertyOccupationType);
    setActiveIndex(index);
  };

  useEffect(() => {
    const newBlockWidths = [];
    const transactionTypeButtons = document.querySelectorAll(".transaction_type_selector_btn");

    for (let index = 0; index < transactionTypeButtons.length; index++) {
      newBlockWidths[index] = (transactionTypeButtons[index] as HTMLElement).offsetWidth;
    };

    return setActiveBlockWidth(newBlockWidths);
  }, [activeIndex, transactionType]);

  return (
    <Box bg={`brand_color`} p="4px" rounded={`full`}>
      <HStack
        overflow="hidden"
        gap={`0px`}
        as={motion.div}
        position={`relative`}
        w="fit-content"
        h="fit-content"
        borderRadius={`full`}
        fontWeight={`600`}
        fontSize={`16px`}
        lineHeight={`150%`}
        letterSpacing={`0%`}
        cursor={`pointer`}
        userSelect={`none`}
      >
        <MotionBox
          position="absolute"
          left="0"
          top="0"
          height="40px"
          rounded="full"
          bg="White"
          zIndex={0}
          animate={{ width: activeBlockWidths[activeIndex], x: activeBlockWidths.slice(0, activeIndex).reduce((a, b) => a + b, 0), opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          initial={{ opacity: 0 }}
          layout
        />

        {
          TRANSACTION_TYPES.map(({ title, value }, index) => (
            <Center key={title} display={{ xl: "flex", base: value === "commercial" ? "none" : "flex" }} className="transaction_type_selector_btn" role="button" h="40px" minWidth="100px" px="36px" flex={`1`} onClick={() => selectTransactionType(value, index)}>
              <Text position="relative" zIndex={0} fontSize="16px" fontWeight="600" lineHeight="150%" color="#0B1933">
                {title}
              </Text>
            </Center>
          ))
        }
      </HStack>
    </Box>
  );
};
