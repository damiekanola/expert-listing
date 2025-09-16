import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Text,
} from '@chakra-ui/react';

const faqs = [
  {title: 'What is a snagging inspection?', desc: 'What is a snagging inspection?'},
  {title: 'Who conducts the inspection?', desc: 'Who conducts the inspection?'},
  {
    title: 'What kind of issues are usually identified?',
    desc: 'What kind of issues are usually identified?',
  },
  {title: 'How long does the inspection take?', desc: 'How long does the inspection take?'},
  {
    title: 'Can I book an inspection if I haven’t moved in yet?',
    desc: 'Can I book an inspection if I haven’t moved in yet?',
  },
  {
    title: 'What if I need help or want to speak to someone?',
    desc: 'What if I need help or want to speak to someone?',
  },
];

const SnaggingFaq = () => {
  return (
    <Box
      bg="#F3FEE5"
      px={{base: '24px', md: '80px'}}
      pt={{base: '40px', md: '64px'}}
      pb={{base: '40px', md: '100px'}}
    >
      <Box maxW={'2000px'} w="100%" mx="auto">
        <Text
          fontSize={{base: '23px', md: '48px'}}
          fontWeight={600}
          lineHeight={{base: '29.9px', md: '57.6px'}}
          letterSpacing={{base: 'normal', md: '-0.48px'}}
          color={'#191919'}
        >
          FAQs
        </Text>
        <Accordion allowMultiple mt={{base: '24px', md: '40px'}}>
          {faqs.map((faq, i) => (
            <AccordionItem key={i}>
              <AccordionButton p="0 !important">
                <Box
                  py="16px"
                  px={{base: '0', md: '16px'}}
                  as="span"
                  flex="1"
                  textAlign="left"
                  fontSize={'16px'}
                  fontWeight={500}
                  lineHeight={'22.4px'}
                  letterSpacing={'0.16px'}
                  color="#27272A"
                >
                  {faq.title}
                </Box>
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel
                py="16px"
                px={{base: '0', md: '16px'}}
                fontSize={'16px'}
                fontWeight={500}
                lineHeight={'22.4px'}
                letterSpacing={'0.16px'}
                color="#27272A"
              >
                {faq.desc}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Box>
    </Box>
  );
};

export default SnaggingFaq;
