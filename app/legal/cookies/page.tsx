'use client';

import {SnaggingLogo} from '@/components/assets/snagging';
import {Box, Flex, HStack, Text, VStack} from '@chakra-ui/react';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import sections from '@/utils/data/cookie';

const Page = () => {
  const router = useRouter();
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      {
        rootMargin: `-${88 + 88 + 52}px 0px -30% 0px`,
        threshold: 0.3,
      }
    );

    sections.forEach(({id}) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const scrollMT = {base: 'calc(70px + 70px + 13px)', md: 'calc(88px + 88px + 52px)'};

  return (
    <Box position={'relative'}>
      <Box position="sticky" top="0" right="0" left="0" zIndex={10}>
        <HStack
          h={{base: '70px', md: '88px'}}
          px={{base: '24px', md: '80px'}}
          bg="#105B48"
          w="full"
        >
          <SnaggingLogo cursor={'pointer'} onClick={() => router.push('/')} baseColor={'#fff'} />
        </HStack>
        <HStack
          h={{base: '70px', md: '88px'}}
          px={{base: '24px', md: '80px'}}
          bg="#fff"
          w="full"
          border={'1px solid #E4E4E7'}
        >
          <Text
            cursor={'pointer'}
            onClick={() => window.scrollTo(0, 0)}
            fontSize={'18px'}
            fontWeight={500}
            color={'#27272A'}
            lineHeight={'21.6px'}
            letterSpacing={'0.18px'}
          >
            Legal{' '}
            <Text as="span" color={'#71717A'}>
              | Cookie Policy
            </Text>
          </Text>
        </HStack>
      </Box>

      <Flex
        direction={{base: 'column', md: 'row'}}
        my={{base: '13px', md: '52px'}}
        px={{base: '24px', md: '80px'}}
        gap={0}
        align={'flex-start'}
      >
        <Box
          w={{base: 'full', md: '370px'}}
          position={{base: 'unset', md: 'sticky'}}
          top="calc(88px + 88px)"
          borderBottom={{base: '1px solid #E4E4E7', md: 'none'}}
          paddingBottom={{base: '20px', md: 'none'}}
        >
          <Text fontSize={'16px'} fontWeight={600} color={'#27272A'} py="10px">
            Table of Contents
          </Text>
          <VStack mt="7px" align={'stretch'} spacing={0}>
            {sections.map((section, idx) => (
              <Text
                cursor={'pointer'}
                key={section.id}
                onClick={() => {
                  handleScrollTo(section.id);
                  console.log('clicked');
                }}
                px={{base: '0', md: '16px'}}
                py="8px"
                borderLeft={{base: 'none', md: '3px solid'}}
                borderColor={activeId == section.id ? '#105B48' : '#E4E4E7 !important'}
                fontWeight={500}
                fontSize={'14px'}
                color={activeId == section.id ? '#105B48' : '#A1A1AA'}
              >{`${idx + 1}. ${section.title}`}</Text>
            ))}
          </VStack>
        </Box>

        <Box mb={'30px'} w={{base: 'full', md: 'calc(100% - 370px)'}} mt={{base: '36px', md: '0'}}>
          {sections.map(section => (
            <Box key={section.id} scrollMarginTop={scrollMT} id={section.id}>
              {section.comp}
            </Box>
          ))}
        </Box>
      </Flex>
    </Box>
  );
};

export default Page;
