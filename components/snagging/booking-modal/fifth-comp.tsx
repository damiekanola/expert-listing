import {Box, Button, Center, HStack, Text, VStack} from '@chakra-ui/react';
import {Dispatch, SetStateAction, useState} from 'react';
import type {Steps} from './index';
import {RotatingLines} from 'react-loader-spinner';
import {CheckCircleIcon, CloseIcon} from '@chakra-ui/icons';

const details = [
  {key: 'Property Type', value: '2 Bedroom Apartment'},
  {key: 'Building Type', value: '300 Sqm'},
  {key: 'No. of Bedroom', value: '4 Bedroom'},
  {key: 'No. of Bathroom', value: '4 Baths'},
  {key: 'Age of Building', value: '5 Years'},
  {key: 'Inspection Date', value: 'June 30, 2025'},
  {key: 'Time Slot', value: '09:30AM - 11:00AM'},
  {key: 'Location', value: '123 Banana Street, Lekki,  Lagos, Nigeria'},
];

const BookingFifthComp = ({
  setStep,
  onClose,
}: {
  setStep: Dispatch<SetStateAction<Steps>>;
  onClose: () => void;
}) => {
  const [isChecked, setIsChecked] = useState(false);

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
                {num === 5 ? (
                  <RotatingLines
                    visible={true}
                    width="32px"
                    strokeColor="#105B48"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                  />
                ) : num < 5 ? (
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
              Schedule your Inspection
            </Text>

            <CloseIcon fontSize={'14px'} color={'#343330'} onClick={onClose} />
          </HStack>
        </VStack>

        <VStack
          px={'24px'}
          py="32px"
          align={'stretch'}
          spacing={'29px'}
          maxH={{base: '400px', md: '300px'}}
          overflowY={'scroll'}
          sx={{
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            '-ms-overflow-style': 'none', // IE and Edge
            'scrollbar-width': 'none', // Firefox
          }}
        >
          {details.map(detail => (
            <HStack justify={'space-between'} key={detail.key}>
              <Text
                fontWeight={400}
                fontSize={'16px'}
                color={'#71717A'}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
              >
                {detail.key}
              </Text>
              <Text
                textAlign={'right'}
                maxW={'219px'}
                fontWeight={500}
                fontSize={'16px'}
                color={'#000'}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
              >
                {detail.value}
              </Text>
            </HStack>
          ))}
        </VStack>
      </Box>

      <Box p="24px" pb="32px" w="full" borderTop={'1px solid #F4F4F5'}>
        <HStack justify={'space-between'} align={'flex-start'}>
          <Center
            onClick={() => setIsChecked(!isChecked)}
            cursor={'pointer'}
            mt="3px"
            borderRadius={'2px'}
            minW={'16px'}
            minH={'16px'}
            border={'1.86916px solid'}
            borderColor={isChecked ? '#105B48' : '#52525B'}
          >
            {isChecked && <Box w="9px" h="9px" bg="#105B48" borderRadius={'2px'} />}
          </Center>
          <Text
            fontSize={'13px'}
            color={'#52525B'}
            lineHeight={'19.5px'}
            fontWeight={500}
            letterSpacing={'0.26px'}
          >
            We’ll send your quote to WhatsApp, make sure your number is correct. Do you also want us
            to send it to your email?
          </Text>
        </HStack>
        <HStack mt="16px" spacing={'16px'}>
          <Button
            border={'1px solid #E4E4E7'}
            onClick={() => setStep('third')}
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
            h={'48px'}
            bg="#105B48"
            fontSize={'16px'}
            fontWeight={500}
            lineHeight={'20.8px'}
            color={'#fff'}
            borderRadius={'full'}
            w="full"
          >
            Get Quote
          </Button>
        </HStack>
      </Box>
    </>
  );
};

export default BookingFifthComp;
