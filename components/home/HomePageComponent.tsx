'use client';

import {Box} from '@chakra-ui/react';
import {Footer} from '../layout/Footer';
import {ListingsYoullLove} from './ListingsYoullLove';
import {SnaggingServiceCard} from './SnaggingServiceCard';
import WhyExpertListing from './WhyExpertListing';
import TrendingProperties from './TrendingProperties';
import HomeHero from './HomeHero';
import HomeHeader from './HomeHeader';
import MapPoweredProprtySection from './MapPoweredPropertySection';
import PropertiesNewToTheMarket from './PropertiesNewToTheMarket';
import WhyExpertListingMobile from './WhyExpertListingMobile';
import FeaturedProperties from './FeaturedProperties';
import { PropertyOccupationType } from '@/utils/types/property';
import { useState } from 'react';

export default function HomePageComponent() {
  const [transactionType, setTransactionType] = useState<PropertyOccupationType>('sale');

  const changeTransactionType = (value: string) => {
    setTransactionType(value as PropertyOccupationType);
  };

  return (
    <Box color={`text.1`} background={`background.2`}>
      <HomeHeader />
      <HomeHero transactionType={transactionType} changeTransactionType={changeTransactionType} />
      <ListingsYoullLove transactionType={transactionType} />
      <FeaturedProperties transactionType={transactionType} />
      <MapPoweredProprtySection />
      <PropertiesNewToTheMarket transactionType={transactionType} />
      <WhyExpertListingMobile />
      <WhyExpertListing />
      <TrendingProperties transactionType={transactionType} />
      <SnaggingServiceCard />
      <Footer />
    </Box>
  );
}
