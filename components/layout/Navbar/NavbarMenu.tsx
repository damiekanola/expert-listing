'use client';

import { CustomerContext } from '@/app/context';
import Authentications from '@/components/auth';
import { PropertyOccupationType } from '@/utils/types/property';
import {Box, ChakraProps, HStack, List, ListItem, Text, TextProps, VStack} from '@chakra-ui/react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import { useContext, useMemo } from 'react';


const NAV_LINKS = [
    { title: "Rent", value: "rent", href: "/search" },
    { title: "Buy", value: "sale", href: "/search" },
    { title: "Commercial", value: "commercial", href: "/search" },
    { title: "Snagging", value: "", href: "/#snagging-card" },
];

export const NavbarMenu = ({...rest}: ChakraProps) => {
  const router = useRouter();
  const { type: transactionType, changeCustomerType } = useContext(CustomerContext);
  const initialTransactionType = useMemo(() => transactionType, []);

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

  const navigateToLink: React.MouseEventHandler<HTMLElement> = (event) => {
    event.preventDefault();
    const value = (event.target as HTMLAnchorElement).dataset.value;
    if (Boolean(value)) changeCustomerType(value as PropertyOccupationType);
    router.push((event.target as HTMLAnchorElement).href);
  }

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
      {
        NAV_LINKS.map(({ title, href, value }) => (
          <Text
            key={title}
            as={Link}
            onClick={navigateToLink}
            data-value={value}
            href={href}
            {...underlineAnimation}
            fontWeight={initialTransactionType === value ? `600` : `400`}
            _after={initialTransactionType === value ? activeLink : underlineAnimation._after}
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