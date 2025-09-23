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

export default function HomePageComponent() {

  return (
    <Box color={`text.1`} background={`background.2`}>
      <HomeHeader />
      <HomeHero />
      <ListingsYoullLove />
      <FeaturedProperties />
      <MapPoweredProprtySection />
      <PropertiesNewToTheMarket />
      <WhyExpertListingMobile />
      <WhyExpertListing />
      <TrendingProperties />
      <SnaggingServiceCard />
      <Footer />
    </Box>
  );
}
