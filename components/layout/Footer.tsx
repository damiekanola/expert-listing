'use client';

import {Flex, HStack, Stack} from '@chakra-ui/react';
import {ExpertListingLogo} from '../assets';

export const Footer = ({}) => {
  return (
    <Flex bg={`#0F1010`} p={`80px 80px 32px`}>
      <Stack>
        <HStack>
          <ExpertListingLogo height={`33px`} width={`250px`} />
        </HStack>
      </Stack>
    </Flex>
  );
};
