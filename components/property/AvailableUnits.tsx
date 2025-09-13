import {PropertyType} from '@/utils/types/property';
import {Box, Button, Heading, HStack, Stack} from '@chakra-ui/react';
import { CarouselPages, ListingsCarousel } from '../home/TrendingProperties';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { useEffect, useMemo, useState } from 'react';

export const AvailableUnits = ({properties}: {properties?: PropertyType[]}) => {
  const [pages, setPages] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  const translateX = useMemo(() => pages[page], [page, pages]);
  
  const nextPage = () => {
      if (page < (pages.length - 1)) setPage(page + 1);
  };
  const prevPage = () => {
      if (page > 0) setPage(page - 1);
  };
  const selectPage = (index: number) => {
    setPage(index);
  }

  useEffect(() => {
    const container = document.getElementById('property-cards-container');
    const propertyCardsElement = document.getElementById("property-cards");

    if (!container || !propertyCardsElement) return;

    const containerWidth = container.offsetWidth;
    const propertiesWidth = propertyCardsElement.offsetWidth;

    if (propertiesWidth <= containerWidth) return;
    const widths = Array.from({ length: Math.ceil(propertiesWidth / containerWidth) }, () => containerWidth);
    widths[widths.length - 1] = propertiesWidth % containerWidth || containerWidth;
    widths[0] = 0;
    
    const newPages = widths.reduce((arr, a, i) => [...arr, -a + arr[i]], [0]).slice(1, );
    setPages(newPages);

  }, [properties]);

  return (
    <Stack 
      rounded={{ xl: "16px", base: "0" }} 
      mb={{ xl: "40px", base: "0" }} 
      gap="40px" 
      border={{ xl: "1px solid", base: "1px 0 1px 0 solid" }} 
      borderColor="border_color.1" 
      bg="background.2"
    >
      <Box width="100%" px="24px">
        <Heading width="100%" py="24px" fontSize={{ xl: "28px", base: "20px" }} fontWeight="600" color="#1E1E1E" lineHeight="130%" borderBottom="1px solid" borderColor="border_color.1" letterSpacing={`0%`}>
          Available Units
        </Heading>
      </Box>
      <ListingsCarousel isUnit properties={properties} translateX={translateX} wrapperStyling={{ px: "24px", gap: "16px" }} cardStyling={{ minWidth: "372px" }} />
      <HStack display={{ xl: "flex", base: "none" }} px="24px" pb="40px" width="100%" justifyContent="flex-end" gap="8px">
        <Button onClick={prevPage} variant="unstyled" width="52px" height="52px" display="flex" alignItems="center" justifyContent="center" rounded="full" border="1px solid" borderColor="border_color.1">
          <HiArrowLeft size={20} />
        </Button>
        <Button onClick={nextPage} variant="unstyled" width="52px" height="52px" display="flex" alignItems="center" justifyContent="center" rounded="full" border="1px solid" borderColor="border_color.1">
          <HiArrowRight size={20} />
        </Button>
      </HStack>
      <Box display={{ xl: "none", base: "block" }} width="100%">
        <CarouselPages pages={pages} page={page} selectPage={selectPage} />
      </Box>
    </Stack>
  );
};
