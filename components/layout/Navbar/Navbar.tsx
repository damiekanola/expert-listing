import {ExpertListingLogo} from '@/components/assets';
import {Box, Center, Flex, FlexProps, Grid, GridItem, Text} from '@chakra-ui/react';
import Link from 'next/link';
import {NavbarMenu} from './NavbarMenu';

interface NavbarProps extends FlexProps {
  stickyNav?: boolean;
}

export const Navbar = ({
  color = `text.2`,
  background = `background.2`,
  stickyNav = true,
}: NavbarProps) => {
  return (
    <>
      <Flex
        position={stickyNav ? `sticky` : `static`}
        top="0"
        left="0"
        zIndex="12"
        width="100%"
        px="80px"
        borderBottom="1px solid"
        borderColor="border_color.1"
        background={background}
        color={color}
      >
        <Grid
          gridTemplateColumns="1fr auto 1fr"
          gap="24px"
          width="100%"
          maxWidth="1360px"
          mx="auto"
          py="20px"
          transition=".5s"
        >
          <GridItem display="flex" alignItems="center">
            <Box as={Link} href={`/`}>
              <ExpertListingLogo height={`17px`} />
            </Box>
          </GridItem>
          <GridItem display="flex" alignItems="center">
            <NavbarMenu />
          </GridItem>
          <GridItem display="flex" gap="0" alignItems="center" justifyContent="flex-end">
            <Center px="12px" height="40px" rounded="full">
              <Text fontSize="16px" fontWeight="500" color="#1E1E1E">List your Property</Text>
            </Center>
            <Center px="18px" height="40px" rounded="full" bg="Green.2">
              <Text fontSize="16px" fontWeight="500" color="#FFFFFF">Sign In</Text>
            </Center>
          </GridItem>
        </Grid>
      </Flex>
      {/* {stickyNav && <Box h={`100px`} w={`100%`} />} */}
    </>
  );
};
