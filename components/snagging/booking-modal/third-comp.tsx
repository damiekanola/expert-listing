import {Box, Button, Center, HStack, Text, VStack} from '@chakra-ui/react';
import {Dispatch, SetStateAction, useState} from 'react';
import {SnaggingUpload} from '../../assets/snagging';
import type {Steps} from './index';
import {RotatingLines} from 'react-loader-spinner';
import {CheckCircleIcon, CloseIcon} from '@chakra-ui/icons';

const BookingThirdComp = ({
  setStep,
  onClose,
}: {
  setStep: Dispatch<SetStateAction<Steps>>;
  onClose: () => void;
}) => {
  const [age, setAge] = useState('1');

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
                {num === 3 ? (
                  <RotatingLines
                    visible={true}
                    width="32px"
                    strokeColor="#105B48"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                  />
                ) : num < 3 ? (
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
              Additional Property Information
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
          <Box px="20px" py="24px" w="full">
            <Text fontSize={'16px'} fontWeight={500} color={'#27272A'} lineHeight={'22.4px'}>
              Age of building
            </Text>
            <HStack
              mt="16px"
              p={'4px'}
              border={'1px solid #E4E4E7'}
              borderRadius={'12px'}
              divider={<Box h="19px" borderRight={'1px solid #E4E4E7'} />}
            >
              {['1', '2', '3', '4', '5', '6', '7+'].map((num, i) => (
                <Center
                  cursor={'pointer'}
                  onClick={() => setAge(num)}
                  key={i}
                  w={'full'}
                  h="39px"
                  border={'1px solid'}
                  borderColor={age === num ? '#105B48' : 'transparent'}
                  bg={age === num ? 'rgba(16, 91, 72, 0.20)' : 'transparent'}
                  borderRadius={'8px'}
                >
                  <Text fontSize={'16px'} fontWeight={500} lineHeight={'22.4px'} color={'#105B48'}>
                    {num}
                  </Text>
                </Center>
              ))}
            </HStack>
          </Box>

          <Box px="20px" py="24px" w="full" borderTop={'1px solid #E4E4E7'}>
            <Center
              w="full"
              flexDir={'column'}
              gap="12px"
              border={'1px solid #E4E4E7'}
              borderRadius={'12px'}
              h="174px"
            >
              <Center
                w="40px"
                h="40px"
                border={'6px solid #FAFAFA'}
                bg="#F4F4F5"
                borderRadius={'full'}
              >
                <SnaggingUpload />
              </Center>
              <Text fontSize={'13px'} fontWeight={400} lineHeight={'19.5px'} color={'#52525B'}>
                <Text as="span" fontWeight={600} color={'#105B48'}>
                  Click to upload{' '}
                </Text>
                or drag and drop
                <br />
                SVG, PNG, JPG or GIF (max. 800x400px)
              </Text>
            </Center>
          </Box>
        </VStack>
      </Box>

      <HStack p="24px" pb="32px" w="full" borderTop={'1px solid #F4F4F5'} spacing={'16px'}>
        <Button
          border={'1px solid #E4E4E7'}
          onClick={() => setStep('second')}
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
          onClick={() => setStep('fourth')}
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

export default BookingThirdComp;
