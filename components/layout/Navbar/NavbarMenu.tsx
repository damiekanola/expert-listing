'use client';

import {Box, Center, ChakraProps, HStack, List, ListItem, Text, TextProps, VStack} from '@chakra-ui/react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';


const NAV_LINKS = [
    { title: "Rent", href: "/" },
    { title: "Buy", href: "/" },
    { title: "Commercial", href: "/" },
    { title: "Snugging", href: "/" },
];

export const NavbarMenu = ({...rest}: ChakraProps) => {
  const pathname = usePathname();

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
      bottom: `-6px`,
      left: `0`,
      marginTop: `6px`,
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

  const activeLink = {
    ...underlineAnimation._after,
    transform: `scaleX(1)`,
    transformOrigin: `bottom center`,
  };

  return (
    <HStack
      maxW={`max-content`}
      gap={`32px`}
      fontWeight={`400`}
      fontSize={`16px`}
      lineHeight={`140%`}
      letterSpacing={`1%`}
      textAlign={`center`}
      color={`inherit`}
      {...rest}
    >
      <Text
        as={Link}
        href={`#`}
        {...underlineAnimation}
        fontWeight={pathname == `/rent` ? `600` : `400`}
        _after={pathname == `/rent` ? activeLink : underlineAnimation._after}
      >
        Rent
      </Text>
      <Text
        as={Link}
        href={`#`}
        {...underlineAnimation}
        fontWeight={pathname == `/buy` ? `600` : `400`}
        _after={pathname == `/buy` ? activeLink : underlineAnimation._after}
      >
        Buy
      </Text>
      <Text
        as={Link}
        href={`#`}
        {...underlineAnimation}
        fontWeight={pathname == `/shortlet` ? `600` : `400`}
        _after={pathname == `/shortlet` ? activeLink : underlineAnimation._after}
      >
        Commercial
      </Text>
      <Text
        as={Link}
        href={`/snagging`}
        {...underlineAnimation}
        fontWeight={pathname == `/snagging` ? `600` : `400`}
        _after={pathname == `/snagging` ? activeLink : underlineAnimation._after}
      >
        Snagging
      </Text>
    </HStack>
  );
};


export function NavbarTabletMenu({ headerHeight, isShowingHeaderMenu, hideHeaderMenu }: { headerHeight?: number; isShowingHeaderMenu: boolean, hideHeaderMenu: () => void; }) {
  return (
    <VStack display={{ lg: "none", base: isShowingHeaderMenu ? "flex" : "none" }} alignItems="stretch" width="100%" height={`calc(100dvh - ${headerHeight || 0}px)`} bg="background.2">
        <List width="100%" flex="1" display="flex" flexDirection="column" gap="24px" py="36px">
            {
                NAV_LINKS.map(({ title, href }) => (
                    <ListItem key={title} width="100%">
                        <Box as={Link} onClick={hideHeaderMenu} href={href} width="100%" display="flex" px="24px" height="52px" alignItems="center" justifyContent="flex-start" color="Green.2">
                            <Text fontSize="19px" fontWeight="500" lineHeight="130%">{title}</Text>
                        </Box>
                    </ListItem>
                ))
            }
        </List>
        <HStack justify="space-between" width="100%" gap="24px" p="24px" flexWrap="wrap">
            <Center h="40px" px="18px" bg={"Green.1"} color={'White'} rounded="full" fontSize="16px" fontWeight="500">Sign in</Center>
        </HStack>
    </VStack>
  )
}