'use client';

import {Box} from '@chakra-ui/react';
import {Footer} from '../layout/Footer';
import {useEffect, useState} from 'react';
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
  const [stickyNav, setStickyNav] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    window.addEventListener(`scroll`, () => {
      const scrollThreshold = document.getElementById('listings-filter')?.offsetTop || (window.innerWidth / 2);

      if (window.scrollY > scrollThreshold) {
        setStickyNav(true);
      } else {
        setStickyNav(false);
      }
    });

  }, []);

  return (
    <Box color={`text.1`} background={`background.2`}>
      <HomeHeader stickyNav={stickyNav} />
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
