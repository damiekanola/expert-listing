import {BathsIcon, BedsIcon, PropertySizeIcon} from '@/components/assets/property/amenities';
import {PropertyType} from '@/utils/types/property';
import {Flex, HStack, Text} from '@chakra-ui/react';

export const FeaturedAmenities = ({property, isMapInfoWindow}: {property: PropertyType, isMapInfoWindow?: boolean;}) => {
  const amenities = [
    { Icon: BedsIcon, value: property?.beds || property?.bedrooms, metric: ` Bed${property?.beds == '1' || property?.bedrooms == '1' ? '' : 's'}`},
    { Icon: BathsIcon, value: property?.baths || property?.bathrooms, metric: ` Bath${property?.baths == '1' || property?.bathrooms == '1' ? '' : 's'}`},
    { Icon: PropertySizeIcon, value: property?.size, metric: "" },
  ];

  return (
    <Flex
      align={`center`}
      wrap="wrap"
      color={`text.3`}
      fontWeight={`400`}
      fontSize={`13px`}
      lineHeight={`100%`}
      letterSpacing={`2%`}
      gap={isMapInfoWindow ? "4px" : `8px`}
    >
      {
        amenities.map(({ Icon, value, metric }, index) => (
          value ?
            <HStack
              key={index}
              px="9px"
              gap={`6px`}
              borderRadius={`6px`}
              border="1px solid"
              borderColor="border_color.1"
              minHeight={isMapInfoWindow ? "20px" : "28px"}
            >
              <Icon baseColor={`text.3`} />
              <Text whiteSpace="nowrap" fontSize={isMapInfoWindow ? "12px" : "13px"} fontWeight="400" lineHeight="150%">
                {value}{metric}
              </Text>
            </HStack> :
            null
        ))
      }
    </Flex>
  );
};
