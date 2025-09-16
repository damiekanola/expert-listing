import {Box, Button, Center, HStack, Input, Select, Text, VStack} from '@chakra-ui/react';
import {Dispatch, SetStateAction} from 'react';
import type {Steps} from './index';
import {RotatingLines} from 'react-loader-spinner';
import {CheckCircleIcon, CloseIcon} from '@chakra-ui/icons';

const BookingFourthComp = ({
  setStep,
  onClose,
}: {
  setStep: Dispatch<SetStateAction<Steps>>;
  onClose: () => void;
}) => {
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
                {num === 4 ? (
                  <RotatingLines
                    visible={true}
                    width="32px"
                    strokeColor="#105B48"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                  />
                ) : num < 4 ? (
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
          spacing={'24px'}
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
          <Select
            h="51px"
            placeholder="State / Region"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            // p="20px 12px"
          >
            <option>Lagos</option>
            <option>Abuja</option>
            <option>Ibadan</option>
            <option>PH</option>
          </Select>

          <Input
            h="51px"
            placeholder="Street Name & Number"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            p="20px 12px"
          />

          <Input
            h="51px"
            placeholder="Date (DD/MM/YYYY)"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            p="20px 12px"
          />

          <Select
            h="51px"
            placeholder="Preferred Time"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            // p="20px 12px"
          >
            <option>Lagos</option>
            <option>Abuja</option>
            <option>Ibadan</option>
            <option>PH</option>
          </Select>
        </VStack>
      </Box>

      <HStack p="24px" pb="32px" w="full" borderTop={'1px solid #F4F4F5'} spacing={'16px'}>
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
          onClick={() => setStep('fifth')}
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

export default BookingFourthComp;
