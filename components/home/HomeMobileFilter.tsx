
import { useContext, useRef, useState } from "react";

import { Button, HStack, Input } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";
import { CustomerContext } from "@/app/context";
import { useRouter } from "next/navigation";
import AddressAutocomplete from "./ListingFilter/PlaceSelection";



export function HomeMobileFilter() {
    const router = useRouter();
    const { type: transactionType } = useContext(CustomerContext);
    const inputRef = useRef<HTMLInputElement>(null);
    const [location, setLocation] = useState("");
    const [coordinates, setCoordinates] = useState<{lat: number; lng: number}|null>(null);

    const handleSubmit: React.FormEventHandler<HTMLElement> = (event) => {
        event.preventDefault();
        router.push(`/search/?location=${location || ''}&longitude=${coordinates?.lng || ''}&latitude=${coordinates?.lat || ''}&transaction_type=${transactionType}`);
    };

    const removeLocation = () => {
        setLocation('');
        setCoordinates(null);
    }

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

    return (
        <AddressAutocomplete
            inputValue={location}
            setInputValue={setLocation}
            wrapperStyling={{ width: "100%", height: "46px" }}
            suggestionWrapperStyling={{ width: "100%" }}
            inputRef={inputRef}
            onPlaceSelect={selectPlace}
            removeLocation={removeLocation}
        >
            <HStack as="form" onSubmit={handleSubmit} w="full" h="46px" rounded="full" bg="background.2" px="8px">
                <Input 
                    ref={inputRef}
                    value={location} 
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
        </AddressAutocomplete>
    )
}