

import { Box, Button, HStack, Input, List, ListItem, Popover, PopoverContent, PopoverTrigger, Text, useDisclosure } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";
import React, { useEffect, useRef, useState } from "react";


interface HomeMobileFilterProps {
    location: string;
    submitFilters: () => void;
    isSuggestionsOpen: boolean;
    suggestionFetchError: string;
    locationSuggestions: {place_id: string; description: string;}[];
    handleSuggestionClick: (place: {place_id: string; description: string}, callback?: () => void) => void;
    handleLocationInputChange: (event: React.ChangeEvent<HTMLInputElement>, callback?: () => void) => void;
}

export function HomeMobileFilter({
    location,
    submitFilters,
    isSuggestionsOpen,
    locationSuggestions,
    handleSuggestionClick,
    handleLocationInputChange
}: HomeMobileFilterProps) {

    const containerRef = useRef<HTMLDivElement>(null);
    const [placeSuggestionsContainerWidth, setPlaceSuggestionsContainerWidth] = useState(0);
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleSubmit: React.FormEventHandler<HTMLElement> = (event) => {
        event.preventDefault();
        submitFilters();
    };

    useEffect(() => {
        if (!containerRef.current) return;
        setPlaceSuggestionsContainerWidth(containerRef.current.offsetWidth);
    }, [containerRef, setPlaceSuggestionsContainerWidth]);

    return (
        <Box width="100%">
            <Popover isOpen={isSuggestionsOpen && isOpen} onOpen={onOpen} onClose={onClose} placement="bottom-start">
                <PopoverTrigger>
                    <HStack as="form" ref={containerRef} onSubmit={handleSubmit} w="full" h="46px" rounded="full" bg="background.2" px="8px">
                        <Input 
                            value={location} 
                            onChange={(event) => handleLocationInputChange(event, onOpen)}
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
                        width={`${placeSuggestionsContainerWidth}px`}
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
                    >
                        {locationSuggestions.map(place => (
                            <ListItem
                                key={place.place_id}
                                width="100%"
                                borderTop="1px solid"
                                borderColor="border_color.1"
                                _first={{ borderTop: "0" }}
                            >
                                <Button
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="flex-start"
                                    variant="unstyled"
                                    p="8px 24px"
                                    width="100%"
                                    minHeight="48px"
                                    maxHeight="none"
                                    color="Grey.2"
                                    rounded="0"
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
    )
}