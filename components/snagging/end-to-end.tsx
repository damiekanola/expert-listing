'use client';

import {Box, Flex, HStack, Image, Text, VStack} from '@chakra-ui/react';
import React from 'react';
import {sfProRounded} from '@/app/style/fonts';

const descs = [
  {path: '/images/snagging/end-to-end1.png', text: 'I am a Homebuyer'},
  {path: '/images/snagging/end-to-end2.png', text: 'I am a Homeseller'},
  {path: '/images/snagging/end-to-end3.png', text: 'I am a Homerenter'},
  {path: '/images/snagging/end-to-end4.png', text: 'Real Estate Professional'},
];

const SnaggingEndToEnd = () => {
  return (
    <Box
      w="full"
      pt={{base: '60px', md: '120px'}}
      pb={{base: '60px', md: '180px'}}
      bg="#fff"
      className={sfProRounded.className}
      px={{base: '24px', md: '80px'}}
    >
      <Box mx="auto" h="full" w="full" maxW="2000px">
        <Text
          fontSize={{base: '28px', md: '64px'}}
          fontWeight={{base: 600, md: 800}}
          lineHeight={{base: '36.4px', md: '72px'}}
          letterSpacing={'normal'}
          color={'#105B48'}
          maxW={'606px'}
        >
          End-to-End Home Inspection Services
        </Text>
        <Text
          mt="32px"
          fontSize={'16px'}
          fontWeight={400}
          lineHeight={'140%'}
          letterSpacing={'0.16px'}
          color={'#105B48'}
          maxW={'606px'}
        >
          With comprehensive snagging tools and expert inspection expertise, your small investment
          can make big strides when you protect your property through SnapInspect.
        </Text>

        <HStack
          display={{base: 'none', md: 'flex'}}
          justify={'space-between'}
          mt={{base: '32px', md: '120px'}}
          divider={<Box h="200px" borderLeft={'1.35px solid #E4E4E7'} />}
        >
          {descs.map(desc => (
            <VStack
              key={desc.text}
              w="full"
              maxW={'320px'}
              h="200px"
              justify={'space-between'}
              px="32.14px"
              spacing={'32.41px'}
            >
              <Image alt="path" boxSize={'150px'} src={desc.path} />
              <Text
                fontSize={'24px'}
                fontWeight={500}
                lineHeight={'31.2px'}
                color={'#105B48'}
                textDecor={'underline'}
              >
                {desc.text}
              </Text>
            </VStack>
          ))}
        </HStack>

        <Flex
          direction={'column'}
          align={'stretch'}
          display={{base: 'flex', md: 'none'}}
          mt={{base: '32px', md: '120px'}}
          borderTop={'1.35px solid #E4E4E7'}
        >
          {descs.map(desc => (
            <Flex key={desc.text} align={'center'} w="full" maxW={'320px'} h="90px" gap={'32.41px'}>
              <Image alt="path" boxSize={'72px'} src={desc.path} />
              <Text
                fontSize={{base: '20px', md: '24px'}}
                fontWeight={500}
                lineHeight={{base: '26px', md: '31.2px'}}
                color={'#105B48'}
                textDecor={'underline'}
              >
                {desc.text}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Box>
    </Box>
  );
};

export default SnaggingEndToEnd;
