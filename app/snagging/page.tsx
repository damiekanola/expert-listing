'use clients';

import {Box} from '@chakra-ui/react';
import SnaggingEndToEnd from '@/components/snagging/end-to-end';
import SnaggingFeatures from '@/components/snagging/features';
import SnaggingHero from '@/components/snagging/hero';
import SnaggingPackages from '@/components/snagging/packages';
import SnaggingNigeria from '@/components/snagging/nigeria';
import SnaggingCustomers from '@/components/snagging/customers';
import SnaggingFaq from '@/components/snagging/faq';
import SnaggingFooter from '@/components/snagging/footer';

const Snagging = () => {
  return (
    <Box>
      <SnaggingHero />
      <SnaggingFeatures />
      <SnaggingPackages />
      <SnaggingEndToEnd />
      <SnaggingNigeria />
      <SnaggingCustomers />
      <SnaggingFaq />
      <SnaggingFooter />
    </Box>
  );
};

export default Snagging;
