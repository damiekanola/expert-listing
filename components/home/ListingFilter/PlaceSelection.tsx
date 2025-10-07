
import React, {useState, useEffect, useCallback, useRef, useMemo} from 'react';
import {Input, List, ListItem, Box, Text, Stack, HStack, Center, ChakraProps, useDisclosure, Popover, PopoverTrigger, PopoverContent, Button} from '@chakra-ui/react';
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
    handleInputChange: (event: React.ChangeEvent<HTMLInputElement>, callback?: () => void) => void;
    removeLocation: () => void;
    handleSuggestionClick: (place: PlacePrediction, callback?: () => void) => void;
}

const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
    id,
    isHeaderFilter,
    inputValue,
    coordinates,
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
    const containerRef = useRef<HTMLDivElement>(null);
    const [placeSuggestionsContainerWidth, setPlaceSuggestionsContainerWidth] = useState(0);

    const { isOpen, onOpen, onClose } = useDisclosure();
    
    useEffect(() => {
        if (!containerRef.current) return;
        setPlaceSuggestionsContainerWidth(containerRef.current.offsetWidth);
    }, [containerRef, setPlaceSuggestionsContainerWidth]);

    return (
        <Box id={id ? `${id}_listing_place_selection` : undefined} flex="1" {...wrapperStyling}>
            <Popover isOpen={isOpen && isSugOpen} placement="bottom-start" onOpen={onOpen} onClose={onClose}>
                 <PopoverTrigger>
                    {
                        children ?
                            children :
                            <Stack width="100%" ref={containerRef} direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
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
                                        onChange={(event) => handleInputChange(event, onOpen)}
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
                </PopoverTrigger>
                <PopoverContent 
                    zIndex={2} 
                    bg="transparent" 
                    m="0" 
                    outline="0" 
                    border="0" 
                    width="fit-content" 
                    boxShadow="none" 
                    dropShadow="none" 
                    _focus={{ boxShadow: 'none', outline: 'none' }}
                >
                    <List
                        width={{ md: "320px", base: `${placeSuggestionsContainerWidth}px` }}
                        overflowY="auto"
                        overflowX="hidden"
                        bg="background.2"
                        shadow="lg"
                        transition="0.3s ease-in-out"
                        zIndex={1}
                        boxShadow="md"
                        borderRadius="16px"
                        borderWidth="0.5px"
                        borderColor="border_color.1"
                        {...suggestionWrapperStyling}
                    >
                        {results.map(place => (
                            <ListItem
                                key={place.place_id}
                                width="100%"
                                borderTop="1px solid"
                                borderColor="border_color.1"
                                _first={{ borderTop: "0" }}
                                {...suggestionStyling}
                            >
                                <Button
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="flex-start"
                                    variant="unstyled"
                                    p="8px 24px"
                                    width="100%"
                                    height="fit-content"
                                    minHeight="48px"
                                    maxHeight="max-content"
                                    color="Grey.2"
                                    rounded="none"
                                    _hover={{ bg: "background.1" }}
                                    onClick={() => handleSuggestionClick(place, onClose)}
                                >
                                    <Text fontSize="13px" fontWeight="500" whiteSpace="wrap" textAlign="left">{place.description}</Text>
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                </PopoverContent>
            </Popover>
        </Box>
    );
};

export default AddressAutocomplete;

interface PlaceSuggestionParams { 
    selectLocation: (value: string) => void; 
    selectCoordinates?: (value: {lat: number; lng: number;}|null) => void;
}

export function useGetAddressAutoComplete({
    selectLocation,
    selectCoordinates,
}: PlaceSuggestionParams) {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [results, setResults] = useState<PlacePrediction[]>([]);
    const placesLibrary = useMapsLibrary('places');
    const [autocompleteService, setAutocompleteService] = useState<google.maps.places.AutocompleteSuggestion| null>(null);
    const isSugOpen = useMemo(() => results.length > 0, [results]);

    const clearResults = () => {
        setResults([]);
    }

    useEffect(() => {
        if (!placesLibrary) return;
        setAutocompleteService(new placesLibrary.AutocompleteSuggestion);
    }, [placesLibrary]);
    
    const fetchSuggestions = useCallback(
        async (input: string, successCallback?: () => void) => {
            try {
                if (!autocompleteService || !placesLibrary || input.length < 3) throw new Error("");

                setIsLoading(true);

                // const { AutocompleteSuggestion } = await (window as any).google.maps.importLibrary('places');
                const { AutocompleteSuggestion } = placesLibrary;
                // const request: google.maps.places.AutocompleteRequest = { input };

                const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({input});
                const transformedResults: PlacePrediction[] = suggestions
                    .map((suggestion) => (
                        suggestion?.placePrediction?.placeId && suggestion.placePrediction?.text?.text ?
                            ({
                                place_id: suggestion.placePrediction.placeId,
                                description: suggestion.placePrediction.text.text,
                            }) :
                            null
                    ))
                    .filter((suggestion) => suggestion !== null);
                setResults(transformedResults);
                if (successCallback) successCallback()
            } catch (error) {
                if ((error as Error).message) setError((error as Error).message);
                clearResults();
            } finally {
                setIsLoading(false);
            }
        },
        [autocompleteService, placesLibrary]
    );
    
    const handlePlaceSelect = useCallback(async (place: PlacePrediction) => {
        if (!place.place_id) return;

        try {
            if (!placesLibrary) return;
            const { Place } = placesLibrary;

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
                if (selectCoordinates) selectCoordinates({lat, lng});
                selectLocation(place.description);
            } else {
                console.error('No location data found for place');
            }
        } catch (error) {
            console.error('Error with new Places API:', error);
        }
    }, [placesLibrary]);

    const removeLocation = () => {
        selectLocation("");
        if (selectCoordinates) selectCoordinates(null);
    };

    const handleSuggestionClick = (place: PlacePrediction, closeCallback?: () => void) => {
        selectLocation(place.description);
        handlePlaceSelect(place);
        clearResults();
        if (closeCallback) closeCallback();
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>, successCallback?: () => void) => {
        const value = (event?.target as HTMLInputElement)?.value || '';
        selectLocation(value)
        fetchSuggestions(value, successCallback);
        if (!value) removeLocation();
    };
    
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