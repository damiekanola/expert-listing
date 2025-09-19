import {Box, Button, Center, HStack, Text, VStack} from '@chakra-ui/react';
import {Dispatch, SetStateAction} from 'react';
import {SnaggingApartment, SnaggingDetach, SnaggingHouse} from '../../assets/snagging';
import type {FormValues, Steps} from './index';
import {CheckCircleIcon, CloseIcon} from '@chakra-ui/icons';
import {FormikProps} from 'formik';

const propertyType = [
  {icon: <SnaggingHouse />, text: 'House'},
  {icon: <SnaggingApartment />, text: 'Apartment'},
  {icon: <SnaggingDetach />, text: 'Detached'},
];

const BookingSecondComp = ({
  formik,
  setStep,
  onClose,
}: {
  formik: FormikProps<FormValues>;
  setStep: Dispatch<SetStateAction<Steps>>;
  onClose: () => void;
}) => {
  const {property_type, no_of_bedrooms, no_of_bathrooms} = formik.values;

  const valid = property_type && no_of_bedrooms && no_of_bathrooms;

  return (
    <>
      <Box w="full">
        <VStack
          spacing={'34px'}
          align={'stretch'}
          py="20px"
          px="24px"
          borderBottom={'1px solid #E4E4E7'}
        >
          <HStack
            spacing={'4px'}
            justify={'space-between'}
            divider={<Box w="48px" h="1px" bg="#D4D4D8" />}
            w="full"
          >
            {[1, 2, 3, 4, 5].map(num => (
              <>
                {num < 2 ? (
                  <CheckCircleIcon color={'#039855'} fontSize={'30px'} />
                ) : (
                  <Center
                    minW={'32px'}
                    h={'32px'}
                    borderRadius={'full'}
                    border={'1px solid #E5E7EB'}
                    bg="#fff"
                  >
                    <Text>{num}</Text>
                  </Center>
                )}
              </>
            ))}
          </HStack>

          <HStack justify={'space-between'}>
            <Text fontSize={'25px'} fontWeight={600} lineHeight={'32.5px'} color={'#000'}>
              Property Information
            </Text>

            <CloseIcon fontSize={'14px'} color={'#343330'} onClick={onClose} />
          </HStack>
        </VStack>

        <VStack
          align={'stretch'}
          spacing={'0'}
          maxH={{base: '450px', md: '350px'}}
          overflowY={'scroll'}
          sx={{
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            '-ms-overflow-style': 'none', // IE and Edge
            'scrollbar-width': 'none', // Firefox
          }}
        >
          <Box w="full" px={'20px'} py="24px">
            <Text fontSize={'16px'} fontWeight={500} color={'#27272A'} lineHeight={'22.4px'}>
              Property type
            </Text>

            <HStack mt="8px" py="4px" justify={'space-between'} gap={'8px'}>
              {propertyType.map((type, i) => (
                <Center
                  onClick={() => formik.setFieldValue('property_type', type.text)}
                  border={'1px solid'}
                  borderColor={property_type === type.text ? '#105B48' : '#E4E4E7'}
                  bg={property_type === type.text ? 'rgba(16, 91, 72, 0.20)' : 'transparent'}
                  cursor={'pointer'}
                  key={i}
                  h="89px"
                  w="full"
                  flexDir={'column'}
                  borderRadius={'8px'}
                  gap="8px"
                >
                  {type.icon}
                  <Text
                    fontSize={'13px'}
                    fontWeight={400}
                    lineHeight={'19.5px'}
                    color={'#52525B'}
                    letterSpacing={'0.16px'}
                  >
                    {type.text}
                  </Text>
                </Center>
              ))}
            </HStack>
          </Box>

          <VStack w="full" px={'20px'} py="24px" spacing={'24px'} borderTop={'1px solid #E4E4E7'}>
            <Box w="full">
              <Text fontSize={'16px'} fontWeight={500} color={'#27272A'} lineHeight={'22.4px'}>
                Beds
              </Text>
              <HStack
                mt="16px"
                p={'4px'}
                border={'1px solid #E4E4E7'}
                borderRadius={'12px'}
                divider={<Box h="19px" borderRight={'1px solid #E4E4E7'} />}
              >
                {['1', '2', '3', '4', '5+'].map((num, i) => (
                  <Center
                    cursor={'pointer'}
                    onClick={() => formik.setFieldValue('no_of_bedrooms', num)}
                    key={i}
                    w={'full'}
                    h="39px"
                    border={'1px solid'}
                    borderColor={no_of_bedrooms === num ? '#105B48' : 'transparent'}
                    bg={no_of_bedrooms === num ? 'rgba(16, 91, 72, 0.20)' : 'transparent'}
                    borderRadius={'8px'}
                  >
                    <Text
                      fontSize={'16px'}
                      fontWeight={500}
                      lineHeight={'22.4px'}
                      color={'#105B48'}
                    >
                      {num}
                    </Text>
                  </Center>
                ))}
              </HStack>
            </Box>

            <Box w="full">
              <Text fontSize={'16px'} fontWeight={500} color={'#27272A'} lineHeight={'22.4px'}>
                Baths
              </Text>
              <HStack
                mt="16px"
                p={'4px'}
                border={'1px solid #E4E4E7'}
                borderRadius={'12px'}
                divider={<Box h="19px" borderRight={'1px solid #E4E4E7'} />}
              >
                {['1', '2', '3', '4', '5+'].map((num, i) => (
                  <Center
                    cursor={'pointer'}
                    onClick={() => formik.setFieldValue('no_of_bathrooms', num)}
                    key={i}
                    w={'full'}
                    h="39px"
                    border={'1px solid'}
                    borderColor={no_of_bathrooms === num ? '#105B48' : 'transparent'}
                    bg={no_of_bathrooms === num ? 'rgba(16, 91, 72, 0.20)' : 'transparent'}
                    borderRadius={'8px'}
                  >
                    <Text
                      fontSize={'16px'}
                      fontWeight={500}
                      lineHeight={'22.4px'}
                      color={'#105B48'}
                    >
                      {num}
                    </Text>
                  </Center>
                ))}
              </HStack>
            </Box>
          </VStack>
        </VStack>
      </Box>

      <HStack p="24px" pb="32px" w="full" borderTop={'1px solid #F4F4F5'} spacing={'16px'}>
        <Button
          border={'1px solid #E4E4E7'}
          onClick={() => setStep('first')}
          h={'48px'}
          bg="#fff"
          fontSize={'16px'}
          fontWeight={500}
          lineHeight={'20.8px'}
          color={'#1E1E1E'}
          borderRadius={'full'}
          w="full"
        >
          Back
        </Button>

        <Button
          isDisabled={!valid}
          onClick={() => setStep('third')}
          h={'48px'}
          bg="#105B48"
          fontSize={'16px'}
          fontWeight={500}
          lineHeight={'20.8px'}
          color={'#fff'}
          borderRadius={'full'}
          w="full"
        >
          Proceed
        </Button>
      </HStack>
    </>
  );
};

export default BookingSecondComp;
