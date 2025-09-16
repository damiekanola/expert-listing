import {Box, HStack, Text} from '@chakra-ui/react';
import React from 'react';
import {FeatureLogo1, FeatureLogo2, FeatureLogo3, FeatureLogo4} from '../assets/snagging';

const SnaggingFeatures = () => {
  return (
    <Box w="full" bg="#F3FEE5" px={{base: '24px', md: '80px'}}>
      <HStack
        maxW={'2000px'}
        mx="auto"
        h="full"
        w={{base: 'full', md: '940px'}}
        spacing={{base: '28.44px', md: '64px'}}
        justify={{base: 'space-between', md: 'center'}}
        borderBottom={'1px solid #105B48'}
        py={{base: '13.3px', md: '32px'}}
      >
        <Text
          fontSize={{base: '13px', md: '24px'}}
          fontWeight={500}
          lineHeight={'150%'}
          color={'#105B48'}
        >
          Featured in
        </Text>
        <HStack spacing={{base: '28.44px', md: '64px'}}>
          <FeatureLogo1 boxSize={{base: '40px', md: '90px'}} />
          <FeatureLogo2 boxSize={{base: '40px', md: '90px'}} />
          <FeatureLogo3 boxSize={{base: '40px', md: '90px'}} />
          <FeatureLogo4 boxSize={{base: '40px', md: '90px'}} />
        </HStack>
      </HStack>
    </Box>
  );
};

export default SnaggingFeatures;
