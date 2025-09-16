'use client';

import {
  Box,
  Button,
  Flex,
  ListItem,
  Text,
  UnorderedList,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import React from 'react';
import {SnaggingPackageIcon} from '../assets/snagging';
import {sfProRounded} from '@/app/style/fonts';
import BookingModal from './booking-modal';

const plans = [
  {
    title: 'Basic - ₦100,000.00',
    desc: 'Budget-friendly option covering the fundamentals with fast turnaround time',
    benefits: [
      'Internal Walls',
      'Windows & Doors',
      'Basic Plumbing',
      'Carpentry & Joinery',
      '24 to 48hrs turn around time',
    ],
    color: '#0D4029',
    bg: '#DFEBCE',
  },

  {
    title: 'Standard - ₦200,000.00',
    desc: 'Thorough inspection of major systems with detailed documentation and professional recommendations',
    benefits: [
      'All features in Basic',
      'Electrical Systems',
      'Ceiling Integrity',
      'Detailed Plumbing',
      '2 - 4 days  turn around time',
    ],
    color: '#105B48',
    bg: '#CFE5C3',
  },

  {
    title: 'Premium - ₦400,000.00',
    desc: 'Ultimate protection with cutting-edge inspection methods and premium documentation.',
    benefits: [
      'All features in Standard',
      'Thermal Imaging',
      'Fire Protection',
      'A/C & Ventilation',
      'Appliance Check',
      'Pool Inspection',
    ],
    color: '#0D4029',
    bg: '#CDFC97',
  },
];

const SnaggingPackages = () => {
  const disclosure = useDisclosure();

  return (
    <Box
      w="full"
      py={{base: '32px', md: '80px'}}
      bg="#F3FEE5"
      className={sfProRounded.className}
      px={{base: '24px', md: '80px'}}
    >
      <Box mx="auto" h="full" w="full" maxW="2000px" textAlign={'center'}>
        <Text
          fontSize={{base: '33px', md: '48px'}}
          fontWeight={{base: 500, md: 600}}
          lineHeight={'130%'}
          letterSpacing={'normal'}
          color={{base: '#191919', md: '#105B48'}}
        >
          Inspection Packages
        </Text>
        <Text
          mx="auto"
          mt={{base: '16px', md: '32px'}}
          fontSize={'16px'}
          fontWeight={400}
          lineHeight={'140%'}
          letterSpacing={'0.16px'}
          color={{base: '#52525B', md: '#105B48'}}
          maxW={'496px'}
        >
          For a small fee, our snagging service gives you a detailed inspection of your new home
          helping you save time, money, and stress.
        </Text>

        <Flex
          justify={'center'}
          gap="16px"
          mt="48px"
          direction={{base: 'column', md: 'row'}}
          align={{base: 'stretch', md: 'center'}}
        >
          {plans.map(plan => (
            <VStack
              key={plan.title}
              w="full"
              h="508px"
              justify={'space-between'}
              align={'stretch'}
              borderRadius={'16px'}
              border={'1px solid #F4FFE5'}
              bg={plan.bg}
              boxShadow={'0 2px 4px 0 rgba(0, 0, 0, 0.05)'}
              p="24px"
            >
              <Box w="full" textAlign={'left'}>
                <Box p="12px" borderRadius={'8px'} bg="#105B48" w="fit-content" color={plan.color}>
                  <SnaggingPackageIcon />
                </Box>
                <Text
                  mt="40px"
                  fontSize={{base: '28px', md: '32px'}}
                  fontWeight={600}
                  lineHeight={'100%'}
                  color={plan.color}
                >
                  {plan.title}
                </Text>
                <Text
                  mt="16px"
                  fontSize={'16px'}
                  fontWeight={400}
                  lineHeight={'130%'}
                  letterSpacing={'0.16px'}
                  color={plan.color}
                >
                  {plan.desc}
                </Text>
                <UnorderedList mt="24px" display={'flex'} flexDirection={'column'} gap={'12px'}>
                  {plan.benefits.map(benefit => (
                    <ListItem
                      key={benefit}
                      fontSize={'16px'}
                      fontWeight={400}
                      lineHeight={'140%'}
                      letterSpacing={'0.16px'}
                      h={'21px'}
                      color={plan.color}
                    >
                      {benefit}
                    </ListItem>
                  ))}
                </UnorderedList>
              </Box>
              <Button
                onClick={disclosure.onOpen}
                _hover={{opacity: 1}}
                _focusVisible={{opacity: 1}}
                _active={{opacity: 1}}
                fontSize={'16px'}
                fontWeight={600}
                lineHeight={'150%'}
                color={'#fff'}
                borderRadius={'full'}
                w="full"
                h="46px"
                bg={plan.color}
              >
                Book Service
              </Button>
            </VStack>
          ))}
        </Flex>
      </Box>
      <BookingModal disclosure={disclosure} />
    </Box>
  );
};

export default SnaggingPackages;
