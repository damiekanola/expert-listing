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
import {useRouter} from 'next/navigation';

const SnaggingFooter = ({}) => {
  const router = useRouter();
  return (
    <Box
      bg={`#0F1010`}
      color={`#ffffff`}
      px={{base: '24px', md: '80px'}}
      pt={{base: '32px', md: '80px'}}
      pb="32px"
    >
      <Stack maxW={'2000px'} w="100%" mx="auto">
        <Flex
          borderBottom={`1px solid`}
          borderColor={`rgba(255, 255, 255, .10)`}
          direction={{base: `column`, md: `row`}}
          justify={`space-between`}
          fontWeight={`400`}
          fontSize={`19px`}
          lineHeight={`130%`}
          letterSpacing={`0%`}
          gap={`20px`}
          pb={{base: '24px', md: '24px'}}
        >
          <ExpertListingLogo height={`33px`} width={`250px`} />
          <Flex
            flexDir={{base: `row`, md: `row`}}
            justify={{base: 'space-between', md: 'flex-start'}}
            align={{base: `flex-start`, md: `stretch`}}
            gap={{base: `22px`, md: `80px`}}
          >
            <VStack align={{base: `flex-start`, md: `stretch`}} gap={`22px`}>
              <Text
                fontSize={'16px'}
                fontWeight={400}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
                color="#94998D"
              >
                Rent
              </Text>
              <Text
                fontSize={'16px'}
                fontWeight={400}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
                color="#94998D"
              >
                Buy
              </Text>
              <Text
                fontSize={'16px'}
                fontWeight={400}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
                color="#94998D"
              >
                Shortlet
              </Text>
            </VStack>
            <VStack align={{base: `flex-start`, md: `stretch`}} gap={`22px`}>
              <Text
                as={Link}
                href="/legal/privacy"
                fontSize={'16px'}
                fontWeight={400}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
                color="#94998D"
                target="_blank"
                rel="norefferer noopener"
              >
                Privacy Policy
              </Text>
              <Text
                as={Link}
                href="/legal/terms"
                fontSize={'16px'}
                fontWeight={400}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
                color="#94998D"
                target="_blank"
                rel="norefferer noopener"
              >
                Terms & Conditions
              </Text>
            </VStack>
          </Flex>
        </Flex>
        <Text
          mt={`24px`}
          fontSize={'16px'}
          fontWeight={400}
          lineHeight={'22.4px'}
          letterSpacing={'0.16px'}
          color="#94998D"
        >
          By using this site you agree to our 
          <Text as="span" onClick={() => router.push('/legal/terms')}>
            Terms of service
          </Text>
          , 
          <Text as="span" onClick={() => router.push('/legal/privacy')}>
            Privacy policy
          </Text>,
          <Text as="span" onClick={() => router.push('/legal/subscription')}>
            Subscription Agreement
          </Text>
          and <Text as="span" onClick={() => router.push('/legal/cookies')}> Cookies</Text>.
          <Text mt="20px">
            {`Recommendations may use your activity to personalize results. Listings, availability and
            prices may change; restrictions may apply. Verification and inspections are
            informational only and not guarantees. Expert Listing is not a broker or party to
            transactions. External links are third-party; we're not responsible for their content.
            Payments are processed by third-party providers; review their terms/fees.`}
          </Text>
        </Text>
        <Flex
          mt={`40px`}
          align={{base: `center`, md: `baseline`}}
          gap={`20px`}
          justify={`space-between`}
          flexDir={{base: `column`, md: `row`}}
        >
          <Text
            fontSize={'16px'}
            fontWeight={400}
            lineHeight={'22.4px'}
            letterSpacing={'0.16px'}
            color="#94998D"
          >
            © {new Date().getFullYear()} Expert Listing. All rights reserved.
          </Text>

          <HStack gap={`12px`}>
            <Center
              as={Link}
              href={`/`}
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
              <InstagramOutlineIcon />
            </Center>
            <Center
              as={Link}
              href={`/`}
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
              <LinkedInOutlineIcon />
            </Center>{' '}
            <Center
              as={Link}
              href={`/`}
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
              <FacebookOutlineIcon />
            </Center>{' '}
            <Center
              as={Link}
              href={`/`}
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
              <TwitterOutlineIcon />
            </Center>
          </HStack>
        </Flex>
      </Stack>
    </Box>
  );
};

export default SnaggingFooter;
