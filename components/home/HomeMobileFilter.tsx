
import { useContext, useRef, useState } from "react";

import { Box, Button, HStack, Input, List, ListItem, Text } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";
import { CustomerContext } from "@/app/context";
import { useRouter } from "next/navigation";
import { useGetAddressAutoComplete } from "./ListingFilter/PlaceSelection";



export function HomeMobileFilter() {
    const router = useRouter();
    const { type: transactionType } = useContext(CustomerContext);
    const [location, setLocation] = useState("");
    const [coordinates, setCoordinates] = useState<{lat: number; lng: number}|null>(null);

    const handleSubmit: React.FormEventHandler<HTMLElement> = (event) => {
        event.preventDefault();
        router.push(`/search/?location=${location || ''}&longitude=${coordinates?.lng || ''}&latitude=${coordinates?.lat || ''}&transaction_type=${transactionType}`);
    };

    const removeLocation = () => {
        setLocation('');
        setCoordinates(null);
    };

    const selectPlace = async (place: {place_id: string; description: string}) => {
      if (!place.place_id) return;

      try {
      const {Place} = (await google.maps.importLibrary('places')) as google.maps.PlacesLibrary;

        const placeInstance = new Place({
            id: place.place_id,
            requestedLanguage: 'en',
        });

        await placeInstance.fetchFields({
            fields: ['location', 'displayName'],
        });

        if (placeInstance.location) {
            const lat = placeInstance.location.lat();
            const lng = placeInstance.location.lng();
            setCoordinates({lat, lng});
            setLocation(place.description);
        } else {
            console.error('No location data found for place');
        }
      } catch (error) {
        console.error('Error with new Places API:', error);
      }
    };

    const wrapRef = useRef<HTMLDivElement>(null);
    const { error, results, isSugOpen, handleInputChange, handleSuggestionClick,  } = useGetAddressAutoComplete({setInputValue: setLocation, removeLocation, onPlaceSelect: selectPlace, wrapRef});

    return (
        <Box width="100%" position="relative">
            <HStack as="form" onSubmit={handleSubmit} w="full" h="46px" rounded="full" bg="background.2" px="8px">
                <Input 
                    value={location} 
                    onChange={handleInputChange}
                    variant="unstyled"
                    flex="1" 
                    px="8px" 
                    fontSize="13px" 
                    fontWeight="400" 
                    name="address" 
                    border="none"
                    outline="none"
                    bg="transparent"
                    _focus={{ outline: "none" }} 
                />
                <Button type="submit" variant="unstyled" minWidth="30px" width="30px" height="30px" display="flex" alignItems="center" justifyContent="center" rounded="full" bg="brand_color" color="Grey.2">
                    <BiSearch size={12} />
                </Button>
            </HStack>

            <List
                position="absolute"
                top="calc(100% + 10px)"
                left="0"
                width="100%"
                overflowY="auto"
                bg="background.2"
                shadow="lg"
                display={error ? "none" : "block"}
                pointerEvents={isSugOpen ? 'initial' : 'none'}
                opacity={isSugOpen ? 1 : 0}
                transform={`translateY(${isSugOpen ? '0px' : '10px'})`}
                transition="0.3s ease-in-out"
                zIndex={1}
                boxShadow="md"
                borderRadius="16px"
                borderWidth="0.5px"
                borderColor="border_color.1"
                overflow="hidden"
                mt={1}
            >
                {results.map(place => (
                    <ListItem
                        key={place.place_id}
                        py="8px"
                        px="24px"
                        minH="48px"
                        display="flex"
                        alignItems="center"
                        borderTop="1px solid"
                        borderColor="border_color.1"
                        _first={{ borderTop: "0" }}
                        _hover={{bg: 'background.1'}}
                        color="Grey.2"
                        cursor="pointer"
                        onClick={() => handleSuggestionClick(place)}
                    >
                        <Text fontSize="13px" fontWeight="500">{place.description}</Text>
                    </ListItem>
                ))}
            </List>
        </Box>
    )
}