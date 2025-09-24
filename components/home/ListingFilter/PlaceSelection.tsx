
import React, {useState, useEffect, useCallback} from 'react';
import {Input, List, ListItem, Box, Text, useOutsideClick, Stack, HStack, Center, ChakraProps} from '@chakra-ui/react';
import {useMapsLibrary} from '@vis.gl/react-google-maps';
import { LocationIcon } from '@/components/assets/home/filter';
import { IoCloseCircleOutline } from 'react-icons/io5';

interface PlacePrediction {
    place_id: string;
    description: string;
}

interface AddressAutocompleteProps {
    id?: string;
    isHeaderFilter?: boolean;
    coordinates?: { lat: number; lng: number } | null;
    inputValue: string;
    children?: JSX.Element;
    wrapperStyling?: ChakraProps;
    suggestionWrapperStyling?: ChakraProps;
    suggestionStyling?: ChakraProps;
    isLoading?: boolean;
    error: string;
    results: PlacePrediction[];
    isSugOpen: boolean; 
    handleInputChange: React.ChangeEventHandler<HTMLInputElement>;
    removeLocation: () => void;
    handleSuggestionClick: (place: PlacePrediction) => void;
}

const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
    id,
    isHeaderFilter,
    inputValue,
    coordinates,
    error,
    results,
    isSugOpen,
    handleInputChange,
    removeLocation,
    handleSuggestionClick,
    children,
    wrapperStyling = {},
    suggestionWrapperStyling = {},
    suggestionStyling = {},
}) => {

    return (
        <Box id={id ? `${id}_listing_place_selection` : undefined} position="relative" height="100%" flex="1" display="flex" alignItems="center" justifyContent="center" {...wrapperStyling}>
            {
                children ?
                    children :
                    <Stack direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        <Text display={isHeaderFilter ? "none" : "block"} fontSize={{ lg: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%">Location</Text>
                        <HStack height={isHeaderFilter ? "40px" : "fit-content"} gap={{ xl: "8px", base: isHeaderFilter ? "8px" : "4px" }} px={isHeaderFilter ? "16px" : "0"}>
                            <LocationIcon width={{ xl: "24px", base: isHeaderFilter ? "20px" : "16px" }} color="Grey.2" />
                            <Input
                                variant="unstyled"
                                border="0" 
                                p="0"
                                fontSize={{ xl: isHeaderFilter ? "16px" : "19px", base: "14px" }}
                                fontWeight="400"
                                color="Gray.2"
                                bg="transparent"
                                flex="1"
                                placeholder="Location"
                                height={isHeaderFilter ? "40px" : "24px"}
                                value={inputValue}
                                onChange={handleInputChange}
                                _placeholder={{ color: "Grey.20" }}
                                _focus={{ outline: "none", outlineColor: "transparent", borderColor: "transparent", bg: "transparent" }}
                            />
                            {
                                typeof coordinates?.lng === 'number' && typeof coordinates?.lat === 'number' ?
                                    <Center role="button" onClick={removeLocation} width="24px" height="24px" rounded="full" _hover={{ bg: "background.1" }}>
                                        <IoCloseCircleOutline size={20} />
                                    </Center> :
                                    null
                            }
                        </HStack>
                    </Stack>
            }
            <List
                position="absolute"
                top="calc(100% + 10px)"
                left="0"
                width="375px"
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
                {...suggestionWrapperStyling}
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
                        {...suggestionStyling}
                    >
                        <Text fontSize="13px" fontWeight="500">{place.description}</Text>
                    </ListItem>
                ))}
            </List>
        </Box>
    );
};

export default AddressAutocomplete;

export function useGetAddressAutoComplete({
    selectLocation,
    selectCoordinates,
    wrapRef
}: { selectLocation: (value: string) => void; selectCoordinates: (value: {lat: number; lng: number;}|null) => void; wrapRef: React.RefObject<HTMLElement> }) {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [results, setResults] = useState<PlacePrediction[]>([]);
    const [isSugOpen, setIsSugOpen] = useState(false);
    const placesLibrary = useMapsLibrary('places');
    const [autocompleteService, setAutocompleteService] = useState<google.maps.places.AutocompleteSuggestion| null>(null);

    useEffect(() => {
        if (placesLibrary) {
            setAutocompleteService(new placesLibrary.AutocompleteSuggestion);
        }
    }, [placesLibrary]);
    
    const fetchSuggestions = useCallback(
        async (input: string) => {
            try {
                if (!autocompleteService || !placesLibrary || input.length < 3) {
                    setResults([]);
                    setIsSugOpen(false);
                    return;
                }
                setIsLoading(true);

                const {AutocompleteSuggestion} = await (window as any).google.maps.importLibrary('places');
                const request: google.maps.places.AutocompletionRequest = {input};

                const {suggestions} = await AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
                const transformedResults: PlacePrediction[] = suggestions.map((suggestion: any) => ({
                    place_id: suggestion.placePrediction.placeId,
                    description: suggestion.placePrediction.text.text,
                }));
                setResults(transformedResults);
                setIsSugOpen(true);
            } catch (error) {
                console.log((error as Error).message);
                setError((error as Error).message);
                setResults([]);
                setIsSugOpen(false);
            } finally {
                setIsLoading(false);
            }
        },
        [autocompleteService]
    );
    
    const handlePlaceSelect = useCallback(async (place: PlacePrediction) => {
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
            selectCoordinates({lat, lng});
            selectLocation(place.description);
        } else {
            console.error('No location data found for place');
        }
        } catch (error) {
        console.error('Error with new Places API:', error);
        }
    }, []);

    const removeLocation = () => {
        selectLocation("");
        selectCoordinates(null);
    };

    const handleSuggestionClick = (place: PlacePrediction) => {
        selectLocation(place.description);
        setResults([]);
        setIsSugOpen(false);
        handlePlaceSelect(place);
    };

    const handleInputChange: React.ChangeEventHandler<HTMLInputElement> & ((event: Event) => void) = (event) => {
        const value = (event?.target as HTMLInputElement)?.value || '';
        selectLocation(value)
        fetchSuggestions(value);
        if (!value) removeLocation();
    };

    useOutsideClick({
        ref: wrapRef,
        handler: () => setIsSugOpen(false),
    });
    
    return {
        error,
        results,
        isSugOpen,
        handleInputChange,
        handleSuggestionClick,
        removeLocation,
        isLoading
    }
}