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
  [
    {title: 'Rent', href: '/'},
    {title: 'Buy', href: '/'},
    {title: 'Shortlet', href: '/'},
  ],
  [
    {title: 'Privacy Policy', href: '/legal/privacy'},
    {title: 'Terms & Conditions', href: '/legal/terms'},
    {title: 'Subscription Agreement', href: '/legal/subscription'},
    {title: 'Cookie Policy', href: '/legal/cookie'},
  ],
];

const FOOTER_SOCIALS = [
  {SocialIcon: InstagramOutlineIcon, title: 'Instagram', href: '/'},
  {SocialIcon: LinkedInOutlineIcon, title: 'LinkedIn', href: '/'},
  {SocialIcon: FacebookOutlineIcon, title: 'Facebook', href: '/'},
  {SocialIcon: TwitterOutlineIcon, title: 'Twitter', href: '/'},
];

export const Footer = ({
  descriptionText,
  hideNavLinks,
}: {
  descriptionText?: string;
  hideNavLinks?: boolean;
}) => {
  return (
    <Box
      bg={`#0F1010`}
      color="White"
      p={{xl: '80px 80px 32px', lg: '80px 40px 32px', base: '32px 24px'}}
    >
      <Stack w="full" maxWidth="1360px" mx="auto" gap={{md: `40px`, base: '24px'}}>
        <Flex
          direction={{base: `column`, md: `row`}}
          justify="space-between"
          alignItems="flex-start"
          fontWeight={`400`}
          fontSize={`19px`}
          lineHeight={`130%`}
          letterSpacing={`0%`}
          gap={{lg: '20px', base: '24px'}}
        >
          <ExpertListingLogo
            height={{lg: '33px', base: hideNavLinks ? '28px' : '20px'}}
            width="auto"
          />
          {!hideNavLinks ? (
            <HStack
              width={{base: '100%', md: 'fit-content'}}
              align="flex-start"
              justify="stretch"
              gap={{base: `22px`, lg: '80px'}}
            >
              {FOOTER_LINKS.map((links, index) => (
                <VStack
                  key={index}
                  width={{lg: 'auto', base: 'full'}}
                  flex={{lg: 'auto', base: '1'}}
                  justify="flex-start"
                  align="flex-start"
                  gap={`22px`}
                >
                  {links.map(({title, href}) => (
                    <Link key={title} href={href}>
                      <Text
                        fontSize={{lg: '16px', base: '13px'}}
                        fontWeight="400"
                        color="#94998D"
                        whiteSpace={{sm: 'nowrap', base: 'wrap'}}
                        _hover={{color: 'Grey.22'}}
                      >
                        {title}
                      </Text>
                    </Link>
                  ))}
                </VStack>
              ))}
            </HStack>
          ) : null}
        </Flex>
        <VStack
          alignItems="flex-start"
          gap={{lg: '40px', base: '24px'}}
          borderTop="1px solid"
          borderColor={`rgba(255, 255, 255, .10)`}
          pt={{lg: '24px', base: '12px'}}
        >
          <Text fontSize={{lg: '16px', base: '13px'}} fontWeight="400" color="#798070">
            <Text as="span">
              By using this site you agree to our{' '}
              <Text
                as={Link}
                textDecoration="underline"
                href="/legal/terms"
                _hover={{color: 'White'}}
              >
                Terms of service
              </Text>
              ,{' '}
              <Text
                as={Link}
                href="/legal/privacy"
                textDecoration="underline"
                _hover={{color: 'White'}}
              >
                Privacy policy
              </Text>
              ,{' '}
              <Text
                as={Link}
                href="/legal/subscription"
                textDecoration="underline"
                _hover={{color: 'White'}}
              >
                Subscription Agreement
              </Text>{' '}
              and{' '}
              <Text
                as={Link}
                textDecoration="underline"
                href="/legal/cookies"
                _hover={{color: 'White'}}
              >
                Cookies.
              </Text>
            </Text>
            <Box as="br" />
            <Box as="br" />
            <Text as="span">
              {descriptionText ||
                `Recommendations may use your activity to personalize results. Listings, availability and prices may change; restrictions may apply. Verification and inspections are informational only and not guarantees. Expert Listing is not a broker or party to transactions. External links are third-party; we're not responsible for their content. Payments are processed by third-party providers; review their terms/fees.`}
            </Text>
          </Text>
          <Flex
            width="100%"
            justifyContent="space-between"
            alignItems={{base: `flex-start`, lg: `center`}}
            gap={{lg: '20px', base: '24px'}}
            flexDir={{base: `column`, lg: `row`}}
          >
            <Text
              fontWeight={`400`}
              fontSize={{lg: '16px', base: '13px'}}
              lineHeight={`140%`}
              letterSpacing={`1%`}
              textAlign={`right`}
              color="#94998D"
            >
              © {new Date().getFullYear()} Expert Listing. All rights reserved.
            </Text>
            <HStack gap={{lg: '12px', base: '8px'}}>
              {FOOTER_SOCIALS.map(({SocialIcon, title, href}) => (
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
                  width={{lg: '48px', base: '32px'}}
                  aspectRatio="1"
                  cursor={`pointer`}
                  transition={`.3s`}
                  transform={`translate(0px)`}
                  _hover={{transform: `translate(5px, -5px) scale(1.1)`}}
                >
                  <Icon as={SocialIcon} boxSize={{lg: '24px', base: '20px'}} />
                </Center>
              ))}
            </HStack>
          </Flex>
        </VStack>
      </Stack>
    </Box>
  );
};
