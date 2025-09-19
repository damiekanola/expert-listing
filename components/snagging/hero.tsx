'use client';

import {Box, Button, Flex, HStack, Icon, Image, StackProps, Text, VStack} from '@chakra-ui/react';
import SnaggingNavbar from '@/components/snagging/Navbar';
import {
  SnaggingBottomLeft,
  SnaggingBottomRight,
  SnaggingFinger,
  SnaggingTopLeft,
  SnaggingTopRight,
} from '../assets/snagging';
import {sfProRounded} from '@/app/style/fonts';
import {PiLightbulbFilament, PiPaintRoller, PiPipe, PiWall} from 'react-icons/pi';

const labelStyles: StackProps = {
  position: 'absolute',
  spacing: {base: '6.25px', md: '10px'},
  bg: '#E8FECB',
  borderRadius: '8px',
  border: '1px solid #A8DC66',
  px: {base: '10px', md: '16px'},
  py: {base: '5px', md: '8px'},
  fontSize: {base: '15px', md: '24px'},
  fontWeight: 600,
  lineHeight: {base: '110%', md: '120%'},
  letterSpacing: {base: '-0.15px', md: '-0.24px'},
  color: '#105B48',
  zIndex: 10,
};

const SnaggingHero = () => {
  return (
    <Box position={'relative'} w="100%" h={{base: '894px', md: '100dvh'}}>
      <SnaggingTopLeft
        display={{base: 'none', md: 'block'}}
        top="0"
        left="0"
        zIndex="2"
        position="absolute"
        opacity="0.05"
      />
      <SnaggingTopRight
        display={{base: 'none', md: 'block'}}
        top="0"
        right="0"
        zIndex="2"
        position="absolute"
        opacity="0.05"
      />
      <SnaggingBottomLeft
        display={{base: 'none', md: 'block'}}
        bottom="0"
        left="0"
        zIndex="2"
        position="absolute"
        opacity="0.05"
      />
      <SnaggingBottomRight
        display={{base: 'none', md: 'block'}}
        bottom="0"
        right="0"
        zIndex="2"
        position="absolute"
        opacity="0.05"
      />
      <Box
        position={'absolute'}
        inset={0}
        h={{base: 'fit-content', md: '100dvh'}}
        bg="#105B48"
        className={sfProRounded.className}
        px={{base: '24px', md: '80px'}}
      >
        <SnaggingNavbar />
        <Flex
          align={{base: 'stretch', md: 'center'}}
          direction={{base: 'column', md: 'row'}}
          pt={{base: 'calc(63px + 60px)', md: '83px'}}
          pb={{base: '60px', md: 'unset'}}
          justify={'space-between'}
          h={{base: 'fit-content', md: '100dvh'}}
          maxW={'2000px'}
          w="100%"
          mx="auto"
          gap={{base: '56px', md: '62px'}}
        >
          <VStack
            h={{base: 'fit-content', md: '425px'}}
            minW={{base: 'unset', md: '569px'}}
            w={{base: 'unset', md: '569px'}}
          >
            <Text
              textAlign={{base: 'center', md: 'unset'}}
              fontSize={{base: '40.885px', md: '62.536px'}}
              fontWeight={800}
              lineHeight={{base: '44.292px', md: '67.747px'}}
              color={'#FFF'}
            >
              <HStack spacing="4.7px" justify={{base: 'center', md: 'unset'}}>
                <Text as="span">Say goodb</Text>
                <SnaggingFinger />
                <Text as="span"> e to</Text>
              </HStack>
              property surprises.
            </Text>
            <Text
              mt={{base: '24px', md: '32px'}}
              maxW={'553px'}
              fontSize={{base: '16px', md: '19px'}}
              fontWeight={400}
              lineHeight={{base: '140%', md: '130%'}}
              color={'#F4F4F5'}
            >
              {`Professional property snagging that catches defects developers hope you'll miss,
              ensuring your dream home meets the highest quality standards.`}
            </Text>

            <HStack
              justify={{base: 'center', md: 'space-between'}}
              w="full"
              mt={{base: '24px', md: '40px'}}
            >
              <Button
                w="149px"
                h="48px"
                color={'#0B1933'}
                fontSize={'16px'}
                fontWeight={600}
                lineHeight={'150%'}
                borderRadius={'full'}
                bg="#A8DC66"
              >
                Book Now
              </Button>

              <HStack spacing={'4px'} pr="12px" display={{base: 'none', md: 'flex'}}>
                <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
                <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
                <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
                <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
              </HStack>
            </HStack>
          </VStack>
          <Box>
            <Box
              position={'relative'}
              w={{base: 'auto', md: '630px'}}
              h={{base: '335.968px', md: '557px'}}
            >
              <HStack
                top={{base: '-13.5px', md: '-24px'}}
                left={{base: '55.5px', md: '90px'}}
                {...labelStyles}
              >
                <Icon as={PiWall} fontSize={{base: '20px', md: '28px'}} color={'#105B48'} />
                <Text>Wall Cracks</Text>
              </HStack>

              <HStack
                bottom={{base: '-16px', md: '143.5px'}}
                left={{base: '-3px', md: '-50px'}}
                {...labelStyles}
              >
                <Icon as={PiPipe} fontSize={{base: '20px', md: '28px'}} color={'#105B48'} />
                <Text>Pipe Leaks</Text>
              </HStack>

              <HStack
                top={{base: '93px', md: '175.5px'}}
                right={{base: '-14.25px', md: '-64px'}}
                {...labelStyles}
              >
                <Icon
                  as={PiLightbulbFilament}
                  fontSize={{base: '20px', md: '28px'}}
                  color={'#105B48'}
                />
                <Text>Wiring Defects</Text>
              </HStack>

              <HStack
                bottom={{base: '29.48px', md: '53.5px'}}
                right={{base: '31.75px', md: '93.5px'}}
                {...labelStyles}
              >
                <Icon as={PiPaintRoller} fontSize={{base: '20px', md: '28px'}} color={'#105B48'} />
                <Text>Paint Defects</Text>
              </HStack>
              <Image
                alt="hero"
                w="full"
                h="auto"
                position={'absolute'}
                inset={0}
                src="/images/snagging/snagging-hero.png"
              />
            </Box>

            <HStack
              spacing={'4px'}
              mt="32px"
              display={{base: 'flex', md: 'none'}}
              justify={'center'}
            >
              <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
              <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
              <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
              <Box boxSize={'8px'} bg="#1B260E" borderRadius={'full'} />
            </HStack>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
};

export default SnaggingHero;
