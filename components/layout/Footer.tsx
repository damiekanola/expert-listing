'use client';

import {Box, Center, Flex, HStack, Icon, Stack, Text, VStack} from '@chakra-ui/react';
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
  {SocialIcon: InstagramOutlineIcon, title: "Instagram", href: "/"},
  {SocialIcon: LinkedInOutlineIcon, title: "LinkedIn", href: "/"},
  {SocialIcon: FacebookOutlineIcon, title: "Facebook", href: "/"},
  {SocialIcon: TwitterOutlineIcon, title: "Twitter", href: "/"},
];

export const Footer = () => {
  return (
    <Box bg={`#0F1010`} color="White" mb="-400px" p={{ xl: "80px 80px 32px", base: "32px 24px" }} _after={{ content: "''", position: "relative", left: "0", width: "100%", height: "400px", bg: "#0F1010" }}>
      <Stack w="full" maxWidth="2000px" mx="auto" gap={`40px`}>
        <Flex
          direction={{base: `column`, md: `row`}}
          justify="space-between"
          alignItems="flex-start"
          fontWeight={`400`}
          fontSize={`19px`}
          lineHeight={`130%`}
          letterSpacing={`0%`}
          gap={{ xl: "20px", base: "24px" }}
        >
          <ExpertListingLogo height={{ xl: "33px", base: "20px" }} width={{ xl: `250px`, base: "auto" }} />
          <HStack
            width={{ base: "100%", md: "fit-content" }}
            align="flex-start"
            justify="stretch"
            gap={{base: `22px`, lg: "40px", xl: `80px`}}
          >
            {
              FOOTER_LINKS.map((links, index) => (
                <VStack key={index} width={{ xl: "auto", base: "full" }} flex={{ xl: "auto", base: "1" }} justify="flex-start" align="flex-start" gap={`22px`}>
                  {
                    links.map(({ title, href }) => (
                      <Link key={title} href={href}>
                        <Text fontSize={{ xl: "16px", base: "13px" }} fontWeight="400" color="#94998D" whiteSpace={{ sm: "nowrap", base: "wrap" }} _hover={{ color: "Grey.22" }}>{title}</Text>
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
          gap={{ xl: "40px", base: "24px" }}
          borderTop="1px solid"
          borderColor={`rgba(255, 255, 255, .10)`}
          pt={{ xl: "24px", base: "12px" }}
        >
          <Text fontSize={{ xl: "16px", base: "13px" }} fontWeight="400" color="#798070">
            <Text as="span">By using this site you agree to our <Text as={Link} textDecoration="underline" href="/" _hover={{ color: "White" }}>Terms of service</Text>, <Text as={Link} href="/" textDecoration="underline" _hover={{ color: "White" }}>Privacy policy</Text> and <Text as={Link} textDecoration="underline" href="/" _hover={{ color: "White" }}>Cookies.</Text></Text><Box as="br" />
            <Text as="span">{`Recommendations may use your activity to personalize results. Listings, availability and prices may change; restrictions may apply. Verification and inspections are informational only and not guarantees. Expert Listing is not a broker or party to transactions. External links are third-party; we're not responsible for their content. Payments are processed by third-party providers; review their terms/fees.`}</Text>
          </Text>
          <Flex
            width="100%"
            justifyContent="space-between"
            alignItems={{base: `flex-start`, xl: `center`}}
            gap={{ xl: "20px", base: "24px" }}
            flexDir={{base: `column`, xl: `row`}}
          >
            <HStack gap={{ xl: "12px", base: "8px" }  }>
              {
                FOOTER_SOCIALS.map(({ SocialIcon, title, href }) => (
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
                    width={{ xl: "48px", base: "32px" }}
                    aspectRatio="1"
                    cursor={`pointer`}
                    transition={`.3s`}
                    transform={`translate(0px)`}
                    _hover={{transform: `translate(5px, -5px) scale(1.1)`}}
                  >
                    <Icon as={SocialIcon} boxSize={{ xl: "24px", base: "20px" }} />
                  </Center>
                ))
              }
            </HStack>
            <Text
              fontWeight={`400`}
              fontSize={{ xl: "16px", base: "13px" }}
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
