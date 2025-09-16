'use client';

import {Box, Button, HStack, Icon, Text} from '@chakra-ui/react';
import {SnaggingLogo} from '../assets/snagging';
import useAtTop from '@/utils/hook/useAtTop';
import {useRouter} from 'next/navigation';
import {HamburgerIcon} from '@chakra-ui/icons';

const Navbar = () => {
  const atTop = useAtTop(10);
  const router = useRouter();

  return (
    <Box
      bg={atTop ? '#105B48' : '#F3FEE5'}
      position="fixed"
      top={0}
      right={0}
      left={0}
      zIndex={20}
      color={atTop ? '#fff' : '#105B48'}
      transition="background-color 0.3s ease, color 0.3s ease"
      px={{base: '24px', md: '80px'}}
    >
      <HStack
        maxW="2000px"
        w="100%"
        mx="auto"
        py="20px"
        justify="space-between"
        transition="color 0.3s ease"
      >
        <SnaggingLogo
          cursor={'pointer'}
          onClick={() => router.push('/')}
          baseColor={atTop ? '#fff' : '#105B48'}
        />
        <HStack display={{base: 'none', md: 'flex'}} gap="24px" color={atTop ? '#fff' : '#105B48'}>
          {['Rent', 'Buy', 'Developers', 'Snagging'].map(item => (
            <Text
              key={item}
              fontSize="16px"
              fontWeight={500}
              lineHeight="140%"
              letterSpacing="0.16px"
              p="8px"
              transition="color 0.3s ease"
            >
              {item}
            </Text>
          ))}
        </HStack>
        <HStack display={{base: 'none', md: 'flex'}} spacing="12px">
          <Text
            fontSize="16px"
            fontWeight={500}
            lineHeight="140%"
            letterSpacing="0.16px"
            color="#1E1E1E"
          >
            List your Property
          </Text>
          <Button
            color={atTop ? '#105B48' : '#fff'}
            borderRadius="full"
            bg={atTop ? '#fff' : '#105B48'}
            transition="background-color 0.3s ease, color 0.3s ease"
          >
            Sign In
          </Button>
        </HStack>
        <Icon
          color={atTop ? '#fff' : '#000000'}
          fontSize={'24px'}
          display={{base: 'flex', md: 'none'}}
          as={HamburgerIcon}
        />
      </HStack>
    </Box>
  );
};

export default Navbar;
