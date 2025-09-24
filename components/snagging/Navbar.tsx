'use client';

import {Box, Button, HStack, Icon, Text, TextProps} from '@chakra-ui/react';
import {SnaggingLogo} from '../assets/snagging';
import useAtTop from '@/utils/hook/useAtTop';
import {useRouter} from 'next/navigation';
import {HamburgerIcon} from '@chakra-ui/icons';

const underlineAnimation: TextProps = {
  display: `inline-block`,
  position: `relative`,
  cursor: `pointer`,
  _after: {
    content: '""',
    position: `absolute`,
    width: `100%`,
    transform: `scaleX(0)`,
    height: `2px`,
    bottom: `-4px`,
    left: `0`,
    borderRadius: `2px 2px 0px 0px`,
    backgroundColor: `brand_color`,
    transition: `transform 0.25s ease-out`,
    transformOrigin: `bottom center`,
  },
  _hover: {
    _after: {
      transform: `scaleX(1)`,
      transformOrigin: `bottom center`,
    },
  },
};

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
        maxW="1360px"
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
        <HStack display={{base: 'none', md: 'flex'}} gap="32px" color={atTop ? '#fff' : '#105B48'}>
          {['Rent', 'Buy', 'Developers', 'Snagging'].map(item => (
            <Text
              {...underlineAnimation}
              cursor={'pointer'}
              key={item}
              fontSize="16px"
              fontWeight={500}
              lineHeight="140%"
              letterSpacing="0.16px"
              px="4px"
              py="4px"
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
