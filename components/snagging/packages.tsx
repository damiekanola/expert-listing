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
import React, {useState} from 'react';
import {SnaggingPackageIcon} from '../assets/snagging';
import {sfProRounded} from '@/app/style/fonts';
import BookingModal from './booking-modal';
import {PlanProps, plans} from '@/constants/plans';

const SnaggingPackages = () => {
  const disclosure = useDisclosure();
  const [planSelect, setPlanSelect] = useState<PlanProps | undefined>(undefined);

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
              minH="528px"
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
                onClick={() => {
                  setPlanSelect(plan);
                  disclosure.onOpen();
                }}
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
      <BookingModal plan={planSelect} disclosure={disclosure} />
    </Box>
  );
};

export default SnaggingPackages;
