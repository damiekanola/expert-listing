import {PropertyType} from '@/utils/types/property';
import {Box, Button, Heading, HStack, Stack} from '@chakra-ui/react';
import { CarouselPages, ListingsCarousel } from '../home/TrendingProperties';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { useMemo } from 'react';
import { useGetScrollPages } from '@/utils/hooks/useGetScrollPages';

export const AvailableUnits = ({properties}: {properties?: PropertyType[]}) => {
  const { pages, page, nextPage, prevPage, selectPage } = useGetScrollPages('#available-listing-units-container', '#available-listing-units', properties);
  const translateX = useMemo(() => pages[page], [page, pages]);

  return (
    <Stack 
      rounded={{ xl: "16px", base: "0" }} 
      mb={{ xl: "40px", base: "0" }} 
      gap="40px" 
      border={{ xl: "1px solid", base: "1px 0 1px 0 solid" }} 
      borderColor={{ xl: "border_color.1", base: "border_color.1" }}
      bg="background.2"
    >
      <Box width="100%" px="24px">
        <Heading width="100%" py="24px" fontSize={{ xl: "28px", base: "20px" }} fontWeight="600" color="#1E1E1E" lineHeight="130%" borderBottom="1px solid" borderColor="border_color.1" letterSpacing={`0%`}>
          Available Units
        </Heading>
      </Box>
      <ListingsCarousel isUnit properties={properties} translateX={translateX} wrapperStyling={{ px: "24px", gap: "16px" }} cardStyling={{ minWidth: "372px" }} containerId='available-listing-units-container' listsId='available-listing-units' />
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
