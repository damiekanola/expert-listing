
import { shortenPrice } from '@/utils/formatting/amount';
import { PropertyType } from '@/utils/types/property';
import {Center, Text, VStack} from '@chakra-ui/react';
import {AdvancedMarker} from '@vis.gl/react-google-maps';

const CustomMarker = ({longitude, latitude, photos, price}: PropertyType) => {
  return (
    <AdvancedMarker position={{lng: longitude, lat: latitude}}>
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
            color="#FFFFFF"
          >
            <Text>{photos?.length > 1 ? `${photos?.length > 1 ? photos.length : '3'} unit${photos?.length > 1 ? 's' : ''}` : shortenPrice(Number(price))}</Text>
          </Center>
        </VStack>
    </AdvancedMarker>
  );
};

export default CustomMarker;