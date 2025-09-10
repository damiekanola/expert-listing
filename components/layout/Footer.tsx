'use client';

import {Box, Center, Flex, HStack, Stack, Text, VStack} from '@chakra-ui/react';
import {
  ExpertListingLogo,
  FacebookOutlineIcon,
  InstagramOutlineIcon,
  LinkedInOutlineIcon,
  TwitterOutlineIcon,
} from '../assets';
import Link from 'next/link';

const FOOTER_LINKS = [
  [{title: "Rent", href: "/"},{title: "Buy", href: "/"}, {title: "Shortlet", href: "/"}],
  [{title: "Privacy Policy", href: "/"}, {title: "Terms & Conditions", href: "/"}]
];

const FOOTER_SOCIALS = [
  {Icon: InstagramOutlineIcon, title: "Instagram", href: "/"},
  {Icon: LinkedInOutlineIcon, title: "LinkedIn", href: "/"},
  {Icon: FacebookOutlineIcon, title: "Facebook", href: "/"},
  {Icon: TwitterOutlineIcon, title: "Twitter", href: "/"},
];

export const Footer = ({}) => {
  return (
    <Box bg={`#0F1010`} color="White" p={`80px 80px 32px`}>
      <Stack w="full" maxWidth="1360px" mx="auto" gap={`40px`}>
        <Flex
          direction={{base: `column`, md: `row`}}
          justify={`space-between`}
          fontWeight={`400`}
          fontSize={`19px`}
          lineHeight={`130%`}
          letterSpacing={`0%`}
          gap={`20px`}
          align={{base: `center`, md: `flex-start`}}
        >
          <ExpertListingLogo height={`33px`} width={`250px`} />
          <HStack
            flexDir={{base: `column`, md: `row`}}
            align={{base: `center`, md: `stretch`}}
            gap={{base: `22px`, md: `80px`}}
          >
            {
              FOOTER_LINKS.map((links, index) => (
                <VStack key={index} align={{base: `center`, md: `stretch`}} gap={`22px`}>
                  {
                    links.map(({ title, href }) => (
                      <Link key={title} href={href}>
                        <Text fontSize="16px" fontWeight="400" color="#94998D" _hover={{ color: "Grey.22" }}>{title}</Text>
                      </Link>
                    ))
                  }
                </VStack>
              ))
            }
          </HStack>
        </Flex>
        <VStack 
          alignItems="flex-start" 
          gap="40px"
          borderTop={`1px solid`}
          borderColor={`rgba(255, 255, 255, .10)`}
          pt="24px"
        >
          <Text fontSize="16px" fontWeight="400" color="#798070">
            <Text as="span">By using this site you agree to our <Text as={Link} textDecoration="underline" href="/" _hover={{ color: "White" }}>Terms of service</Text>, <Text as={Link} href="/" textDecoration="underline" _hover={{ color: "White" }}>Privacy policy</Text> and <Text as={Link} textDecoration="underline" href="/" _hover={{ color: "White" }}>Cookies.</Text></Text><Box as="br" />
            <Text as="span">{`Recommendations may use your activity to personalize results. Listings, availability and prices may change; restrictions may apply. Verification and inspections are informational only and not guarantees. Expert Listing is not a broker or party to transactions. External links are third-party; we're not responsible for their content. Payments are processed by third-party providers; review their terms/fees.`}</Text>
          </Text>
          <Flex
            width="100%"
            justifyContent="space-between"
            alignItems={{base: `center`, md: `baseline`}}
            gap={`20px`}
            flexDir={{base: `column`, md: `row`}}
          >
            <HStack gap={`12px`}>
              {
                FOOTER_SOCIALS.map(({ Icon, title, href }) => (
                  <Center
                    key={title}
                    as={Link}
                    title={title}
                    href={href}
                    target="_blank"
                    rel="norefferer noopener"
                    border={`0.5px solid`}
                    borderColor={`rgba(255, 255, 255, .12)`}
                    borderRadius={`50%`}
                    bg={`rgba(255, 255, 255, .08)`}
                    boxSize={`48px`}
                    minW={`48px`}
                    p={`10px`}
                    cursor={`pointer`}
                    transition={`.3s`}
                    transform={`translate(0px)`}
                    _hover={{transform: `translate(5px, -5px) scale(1.1)`}}
                  >
                    <Icon />
                  </Center>
                ))
              }
            </HStack>
            <Text
              fontWeight={`400`}
              fontSize={`16px`}
              lineHeight={`140%`}
              letterSpacing={`1%`}
              textAlign={`right`}
              color="#94998D"
            >
              © {new Date().getFullYear()} Expert Listing. All rights reserved.
            </Text>
          </Flex>
        </VStack>
      </Stack>
    </Box>
  );
};
