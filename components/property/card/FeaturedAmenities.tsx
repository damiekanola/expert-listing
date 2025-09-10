import {BathsIcon, BedsIcon, PropertySizeIcon} from '@/components/assets/property/amenities';
import {PropertyType} from '@/utils/types/property';
import {Flex, HStack, Text} from '@chakra-ui/react';

export const FeaturedAmenities = ({property}: {property: PropertyType}) => {
  return (
    <Flex
      align={`center`}
      wrap="wrap"
      color={`text.3`}
      fontWeight={`400`}
      fontSize={`13px`}
      lineHeight={`100%`}
      letterSpacing={`2%`}
      gap={`8px`}
    >
      {property?.beds || property?.bedrooms ? (
        <HStack
          p={`4px 9px`}
          gap={`6px`}
          borderRadius={`6px`}
          border={`1px solid`}
          borderColor={`#E7E7E7`}
          minHeight="28px"
        >
          <BedsIcon baseColor={`text.3`} />
          <Text whiteSpace="nowrap">
            {property?.beds || property?.bedrooms} Bed{property?.beds == '1' || property?.bedrooms == '1' ? '' : 's'}
          </Text>
        </HStack>
      ) : null}
      {property?.baths || property?.bathrooms ? (
        <HStack
          p={`4px 9px`}
          gap={`6px`}
          borderRadius={`6px`}
          border={`1px solid`}
          borderColor={`#E7E7E7`}
          minHeight="28px"
        >
          <BathsIcon baseColor={`text.3`} />
          <Text whiteSpace="nowrap">
            {property?.baths || property?.bathrooms} Bath{property?.baths == '1' || property?.bathrooms == '1' ? '' : 's'}
          </Text>
        </HStack>
      ) : null}
      {property?.size ? (
        <HStack
          p={`4px 9px`}
          gap={`6px`}
          borderRadius={`6px`}
          border={`1px solid`}
          borderColor={`#E7E7E7`}
          minHeight="28px"
        >
          <PropertySizeIcon baseColor={`text.3`} />
          <Text  whiteSpace="nowrap">{property?.size}</Text>
        </HStack>
      ) : null}
    </Flex>
  );
};
