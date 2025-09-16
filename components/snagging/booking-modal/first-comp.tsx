import {
  Box,
  Button,
  Center,
  HStack,
  Input,
  InputGroup,
  InputLeftAddon,
  Select,
  Text,
  VStack,
} from '@chakra-ui/react';
import {Dispatch, SetStateAction} from 'react';
import {SnaggingInfoIcon} from '../../assets/snagging';
import type {Steps} from './index';
import {RotatingLines} from 'react-loader-spinner';
import {CheckCircleIcon, CloseIcon} from '@chakra-ui/icons';

const BookingFirstComp = ({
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
                {num === 1 ? (
                  <RotatingLines
                    visible={true}
                    width="32px"
                    strokeColor="#105B48"
                    strokeWidth="3"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                  />
                ) : num < 1 ? (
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
              Let’s get to know you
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
          <Input
            h="51px"
            placeholder="Full Name"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            p="20px 12px"
          />

          <Input
            h="51px"
            placeholder="Full Name"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            p="20px 12px"
          />

          <Input
            h="51px"
            placeholder="Email"
            borderRadius={'8px'}
            border={'1px solid #D4D4D8'}
            bg="#FAFAFA"
            boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
            p="20px 12px"
          />

          <Box w="full">
            <InputGroup>
              <InputLeftAddon
                h="51px"
                borderLeftRadius={'8px'}
                border={'1px solid #D4D4D8'}
                bg="#FAFAFA"
                boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
                p="0 !important"
                w="90px"
              >
                <Select px="10px" w="90px" h="50px" variant="unstyled">
                  <option>+234</option>
                  <option>+1</option>
                  <option>+44</option>
                </Select>
              </InputLeftAddon>
              <Input
                type="tel"
                h="51px"
                placeholder="Phone Number"
                borderRadius={'8px'}
                border={'1px solid #D4D4D8'}
                bg="#FAFAFA"
                boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
                p="20px 12px"
              />
            </InputGroup>
            <HStack mt="6px" spacing={'4px'}>
              <SnaggingInfoIcon />
              <Text
                fontSize={'11px'}
                fontWeight={400}
                lineHeight={'16.5px'}
                color={'#71717A'}
                letterSpacing={'0.33px'}
              >
                This number should be a whatsapp number
              </Text>
            </HStack>
          </Box>

          <InputGroup>
            <InputLeftAddon
              h="51px"
              borderLeftRadius={'8px'}
              border={'1px solid #D4D4D8'}
              bg="#FAFAFA"
              boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
              p="0 !important"
              w="90px"
            >
              <Select px="10px" w="90px" h="50px" variant="unstyled">
                <option>+234</option>
                <option>+1</option>
                <option>+44</option>
              </Select>
            </InputLeftAddon>
            <Input
              type="tel"
              h="51px"
              placeholder="Alternate Phone Number"
              borderRadius={'8px'}
              border={'1px solid #D4D4D8'}
              bg="#FAFAFA"
              boxShadow={' 0 1px 2px 0 rgba(16, 24, 40, 0.05)'}
              p="20px 12px"
            />
          </InputGroup>
        </VStack>
      </Box>

      <Box p="24px" pb="32px" w="full" borderTop={'1px solid #F4F4F5'}>
        <Button
          onClick={() => setStep('second')}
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
      </Box>
    </>
  );
};

export default BookingFirstComp;
