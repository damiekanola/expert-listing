
import { shortenPrice } from '@/utils/formatting/amount';
import { PropertyType } from '@/utils/types/property';
import {Center, Text, VStack} from '@chakra-ui/react';
import {AdvancedMarker} from '@vis.gl/react-google-maps';

const CustomMarker = ({property, onMouseEnter, onMouseLeave}: { property: PropertyType, onMouseEnter: () => void; onMouseLeave: () => void }) => {
  return (
    <AdvancedMarker onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} position={{lng: property.longitude, lat: property.latitude}}>
        <VStack 
          gap="0"
          _after={{
            content: '""',
            display: "block",
            position: "relative",
            width: "10px",
            height: "10px",
            roundedBottomRight: "4px",
            transform: "translateY(-50%) rotate(45deg)",
            bg: "Green.2"
          }}
        >
          <Center 
            position="relative" 
            height="20px" 
            rounded="full" 
            px="6px"
            bg="Green.2"
            fontWeight="600"
            fontSize="13px"
            color="White"
          >
            <Text>{!property?.single_unit ? `${Number(property?.units?.length)} unit${Number(property?.units?.length) > 1 ? 's' : ''}` : shortenPrice(Number(property.price))}</Text>
          </Center>
        </VStack>
    </AdvancedMarker>
  );
};

export default CustomMarker;