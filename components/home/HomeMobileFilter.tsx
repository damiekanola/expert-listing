
import { useRef } from "react";

import { Box, Button, HStack, Input, List, ListItem, Text } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";
import { useFilters } from "@/utils/hooks/useFilters";


export function HomeMobileFilter() {
    const wrapperRef = useRef<HTMLElement>(null);
    
    const {
        location,
        submitFilters,
        isSuggestionsOpen,
        suggestionFetchError,
        locationSuggestions,
        handleSuggestionClick,
        handleLocationInputChange,
    } = useFilters({ wrapperRef })

    const handleSubmit: React.FormEventHandler<HTMLElement> = (event) => {
        event.preventDefault();
        submitFilters();
    };

    return (
        <Box width="100%" position="relative">
            <HStack as="form" onSubmit={handleSubmit} w="full" h="46px" rounded="full" bg="background.2" px="8px">
                <Input 
                    value={location} 
                    onChange={handleLocationInputChange}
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
                    placeholder="City, Address, Neightbourhood"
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
                display={suggestionFetchError ? "none" : "block"}
                pointerEvents={isSuggestionsOpen ? 'initial' : 'none'}
                opacity={isSuggestionsOpen ? 1 : 0}
                transform={`translateY(${isSuggestionsOpen ? '0px' : '10px'})`}
                transition="0.3s ease-in-out"
                zIndex={1}
                boxShadow="md"
                borderRadius="16px"
                borderWidth="0.5px"
                borderColor="border_color.1"
                overflow="hidden"
                mt={1}
            >
                {locationSuggestions.map(place => (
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