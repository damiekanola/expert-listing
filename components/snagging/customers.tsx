import {Box, Flex, SimpleGrid, Text, VStack} from '@chakra-ui/react';

const gridData = [
  {
    title: 'Ryan C.',
    desc: 'The team was incredibly knowledgeable and pleasant to work with. Highly recommend their property snagging!',
  },
  {
    title: 'Ryan C.',
    desc: 'The team was incredibly knowledgeable and pleasant to work with. Highly recommend their property snagging!',
  },
  {
    title: 'Ryan C.',
    desc: 'The team was incredibly knowledgeable and pleasant to work with. Highly recommend their property snagging!',
  },
  {
    title: 'Ryan C.',
    desc: 'The team was incredibly knowledgeable and pleasant to work with. Highly recommend their property snagging!',
  },
];

const SnaggingCustomers = () => {
  return (
    <Box
      bg="#FFFFFF"
      px={{base: '24px', md: '80px'}}
      pt={{base: '48px', md: '80px'}}
      pb={{base: '48px', md: '120px'}}
    >
      <Flex
        direction={{base: 'column', md: 'row'}}
        align={{base: 'stretch', md: 'flex-start'}}
        justify={'space-between'}
        maxW={'2000px'}
        w="100%"
        mx="auto"
        gap={{base: '32px', md: '119px'}}
      >
        <VStack spacing={{base: '18px', md: '32px'}} align={'stretch'}>
          <Text
            fontSize={{base: '23px', md: '48px'}}
            fontWeight={600}
            lineHeight={{base: '29.9px', md: '62.4px'}}
            color={'#191919'}
          >
            Why customers love us
          </Text>
          <Text
            maxW="508px"
            fontSize={'16px'}
            fontWeight={400}
            lineHeight={'22.4px'}
            letterSpacing={'0.16px'}
            color={{base: '#52525B', md: '#71717A'}}
          >
            {`Not only have we inspected over 500 properties across Lagos, but we've given homeowners
            complete confidence in their biggest investments. Don't take our word for it—we'll let
            our track record speak for itself.`}
          </Text>
        </VStack>
        <SimpleGrid gap={{base: '16px', md: '8px'}} columns={{base: 1, md: 2}}>
          {gridData.map((data, i) => (
            <VStack
              color={'#fff'}
              borderRadius={'24px'}
              bg="#105B48"
              h={{base: '164px', md: '288px'}}
              w={{base: 'full', md: '322.5px'}}
              p="32px 24px"
              align={'stretch'}
              key={i}
              justify={'space-between'}
            >
              <Text
                fontSize={{base: '19px', md: '23px'}}
                fontWeight={500}
                lineHeight={{base: '24.7px', md: '29.9px'}}
              >
                {data.title}
              </Text>
              <Text
                fontSize={'16px'}
                fontWeight={500}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
              >
                {data.desc}
              </Text>
            </VStack>
          ))}
        </SimpleGrid>
      </Flex>
    </Box>
  );
};

export default SnaggingCustomers;
