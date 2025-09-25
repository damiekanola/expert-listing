'use client';

import Authentications from '@/components/auth';
import {Box, ChakraProps, HStack, List, ListItem, Text, TextProps, VStack} from '@chakra-ui/react';
import Link from 'next/link';


const NAV_LINKS = [
    { title: "Rent", href: "/search?transaction_type=rent", isSearchLink: true },
    { title: "Buy", href: "/search?transaction_type=sale", isSearchLink: true },
    { title: "Commercial", href: "/search?transaction_type=commercial", isSearchLink: true },
    { title: "Snagging", href: "/#snagging-card", isSearchLink: false },
];

export const NavbarMenu = ({...rest}: ChakraProps) => {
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
      top: '100%',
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

  return (
    <HStack
      maxW="fit-content"
      gap="24px"
      fontSize="16px"
      fontWeight="500"
      lineHeight="140%"
      letterSpacing="1%"
      textAlign="center"
      {...rest}
    >
      {
        NAV_LINKS.map(({ title, href }) => (
          <Text
            key={title}
            as={Link}
            href={href}
            display="flex"
            alignItems="center"
            justifyContent="center"
            height="28px"
            px="8px"
            {...underlineAnimation}
          >
            {title}
          </Text>
        ))
      }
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
          <Authentications actionAfterButtonClick={hideHeaderMenu} buttonStyling={{ bg: "Green.1", color: "White" }} />
        </HStack>
    </VStack>
  )
}