import {Box, Flex, Image, Text, VStack} from '@chakra-ui/react';

const Nigeria = () => {
  return (
    <Box
      bg="#105B48"
      px={{base: '24px', md: '80px'}}
      pt={{base: '40px', md: '80px'}}
      pb={{base: '40px', md: '120px'}}
    >
      <Flex
        direction={{base: 'column', md: 'row'}}
        align={{base: 'stretch', md: 'center'}}
        justify={'space-between'}
        maxW={'2000px'}
        w="100%"
        mx="auto"
        gap={{base: '24px', md: '64px'}}
      >
        <VStack spacing={{base: '18px', md: '32px'}} align={'stretch'}>
          <Text
            maxW="613px"
            fontSize={{base: '23px', md: '48px'}}
            fontWeight={600}
            lineHeight={{base: '29.9px', md: '62.4px'}}
            color={'#fff'}
          >
            {`Nigeria's Most Innovative Property Snagging Company`}
          </Text>
          <Text
            maxW="613px"
            fontSize={'16px'}
            fontWeight={400}
            lineHeight={'22.4px'}
            color={'#E4E4E7'}
            letterSpacing={'0.16px'}
          >
            {`We offer Nigeria's most comprehensive property snagging services to protect homeowners
            and investors throughout their property journey. `}
          </Text>
        </VStack>
        <Image
          alt="nigeria"
          w={{base: 'full', md: '601px'}}
          h={{base: 'auto', md: '522px'}}
          src="/images/snagging/nigeria.png"
        />
      </Flex>
    </Box>
  );
};

export default Nigeria;
