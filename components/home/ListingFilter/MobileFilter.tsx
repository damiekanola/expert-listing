import { FilterIcon } from "@/components/assets";
import { Box, Button, Center, Flex, Grid, Heading, HStack, Input, List, ListItem, Popover, PopoverContent, PopoverTrigger, Switch, Text, useDisclosure, VStack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { BiSearch } from "react-icons/bi";
import { IoCloseCircleOutline } from "react-icons/io5";
import { PriceFiltersForm } from "./Price";
import { MobileAllFilterProps, MobileFilterPropsWithLocation } from "@/utils/types/general";
import { BedsAndBathsFilter } from "./BedsAndBaths";
import { PropertyTypeFilterForm } from "./PropertyType";
import { MobileListingTypeFilterForm } from "./ListingType";

export default function MobileFilter({ 
    id, 
    isShowingAllFilters,
    displayAllFilters,
    hideAllFilters,
    inputValue,
    results,
    isSugOpen,
    handleInputChange,
    removeLocation,
    handleSuggestionClick,
    submitFilters,
}: MobileFilterPropsWithLocation) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [placeSuggestionsContainerWidth, setPlaceSuggestionsContainerWidth] = useState(0);

    const { isOpen, onOpen, onClose } = useDisclosure();

    useEffect(() => {
        if (!containerRef.current) return;
        setPlaceSuggestionsContainerWidth(containerRef.current.offsetWidth);
    }, [containerRef, setPlaceSuggestionsContainerWidth]);

    return (
        <Box ref={containerRef} id={id ? `${id}_mobile_filter` : undefined} width="100%" display={{ md: "none", base: isShowingAllFilters ? "none" : "flex" }}>
            <Popover isOpen={isOpen && isSugOpen} onOpen={onOpen} onClose={onClose}>
                <PopoverTrigger>
                    <HStack bg="background.2" gap="8px" borderBottom="1px solid" borderColor="border_color.1" px="21px" py="13px">
                        <HStack flex="1" gap="0" pr="3px" pl="4px" height="44px" rounded="full" border="1px solid" borderColor="border_color.1" bg="background.1">
                            <Input 
                                variant="unstyled" 
                                flex="1" 
                                placeholder="Location"
                                value={inputValue} 
                                onChange={(event) => handleInputChange(event, onOpen)} 
                                fontSize="16px" 
                                px="16px" 
                                color="#1E1E1E" 
                                bg="transparent" 
                                border="none" 
                                outline="0" 
                                _focus={{ outline: "0" }} 
                            />
                            {
                                inputValue ?
                                    <Center onClick={removeLocation} role="button" width="24px" height="24px" mr="12px" color="#343330">
                                        <IoCloseCircleOutline size={20} />
                                    </Center> :
                                    null
                            }
                            <Center onClick={submitFilters} role="button" width="36px" height="36px" rounded="full" bg="Green.2" color="White">
                                <BiSearch size={20} />
                            </Center>
                        </HStack>
                        <Center 
                            onClick={isShowingAllFilters ? hideAllFilters : displayAllFilters} 
                            role="button" 
                            width="42px" 
                            height="42px" 
                            rounded="full" 
                            border="1px solid" 
                            borderColor="border_color.1"
                        >
                            <FilterIcon boxSize={"18px"} />
                        </Center>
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
                    _focus={{ outline: "none", boxShadow: "none" }}
                >
                    <List
                        mt="-8px"
                        width={`${placeSuggestionsContainerWidth}px`}
                        maxHeight="400px"
                        overflowX="hidden"
                        overflowY="auto"
                        bg="background.2"
                        transition="0.3s ease-in-out"
                        zIndex={1}
                        boxShadow="0 16px 16px rgba(0, 0, 0, 0.05)"
                    >
                        {results.map(place => (
                            <ListItem
                                key={place.place_id}
                                borderBottom="1px solid"
                                borderColor="border_color.1"                       
                            >
                                <Button 
                                    onClick={() => handleSuggestionClick(place, onClose)}
                                    variant="unstyled"
                                    rounded="0"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="flex-start"
                                    p="8px 24px"
                                    width="100%"
                                    minHeight="48px"
                                    maxHeight="none"
                                    color="Grey.2"
                                    textAlign="left"
                                    _hover={{ bg: "background.1" }}
                                >
                                    <Text fontSize="13px" fontWeight="500" whiteSpace="wrap">{place.description}</Text>
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                </PopoverContent>
            </Popover>
        </Box>
    );
};

export function AllFilters({ id, isShowingAllFilters, price, bathrooms, bedrooms, propertyType, listingType, transactionType, selectPrice, selectBathrooms, selectBedrooms, selectPropertyTypes, selectListingType, selectTransactionType, hideAllFilters, submitFilters }: MobileAllFilterProps) {
    const [allReset, setAllReset] = useState({ transactionType: true, price: true, bathsAndBeds: true, propertyType: true, listingType: true });
    const [allSubmit, setAllSubmit] = useState({ transactionType: false, price: false, bathsAndBeds: false, propertyType: false, listingType: false, global: false });

    const stopResetByFieldName = (field: string) => {
        return () => setAllReset((prev) => ({ ...prev, [field]: false }));
    };
    const submitAll = () => {
        hideAllFilters();
        setAllSubmit({ transactionType: true, price: true, bathsAndBeds: true, propertyType: true, listingType: true, global: true });
    };
    const stopSubmittingByFieldName = (field: keyof typeof allSubmit) => {
        return () => setAllSubmit((prev) => ({ ...prev, [field]: false }));
    };

    const resetFilters = () => {
        selectPrice(0, 0);
        selectBathrooms();
        selectBedrooms();
        selectPropertyTypes([]);
        selectListingType([]);
        resetAllFilters();
    };
    const resetAllFilters = () => {
        setAllReset({ transactionType: true, price: true, bathsAndBeds: true, propertyType: true, listingType: true });
    }

    const closeFilters = () => {
        hideAllFilters();
        resetAllFilters();
    };

    useEffect(() => {
        const canSubmit = Object.entries(allSubmit).every(([key, value]) => key === 'global' ? value : !value);

        if (!canSubmit) return;
        submitFilters();
        stopSubmittingByFieldName('global');
    }, [allSubmit]);

    return (
        <VStack display={{ md: "none", base: isShowingAllFilters ? "flex" : "none" }} zIndex={isShowingAllFilters ? 3 : 0} position="fixed" top="0" left="0" width="100%" height="100dvh" overflowY="auto" bg="background.2">
            <Grid width="100%" height="74px" px="24px" py="16px" borderBottom="1px solid" borderColor="border_color.1" gridTemplateColumns="1fr auto 1fr" bg="background.2" position="sticky" zIndex={2} top="0">
                <Flex justify="flex-start" align="center">
                    <Center onClick={closeFilters} role="button" width="42px" height="42px" rounded="full" color="Grey.2" border="1px solid" borderColor="border_color.1" dropShadow="2px 3px 12px rgba(0, 0, 0, 0.08)">
                        <AiOutlineClose size={12} />
                    </Center>
                </Flex>
                <Center>
                    <Heading fontSize="24px" fontWeight="600" color="Grey.2">Filters</Heading>
                </Center>
                <Flex justify="flex-end" align="center">
                    <Center onClick={resetFilters} role="button" width="fit-content" height="36px">
                        <Text color="Green.2" fontSize="16px" fontWeight="700" lineHeight="24px">Reset</Text>
                    </Center>
                </Flex>
            </Grid>
            <VStack width="100%" flex="1">
                <TransactionTypeFilter 
                    id={id} 
                    transactionType={transactionType}
                    changeTransactionType={selectTransactionType}
                    isResetting={allReset.transactionType}
                    stopReset={stopResetByFieldName('transactionType')}
                    isSubmitting={allSubmit.transactionType}
                    stopSubmitting={stopSubmittingByFieldName('transactionType')} 
                />
                <HStack width="100%" justify="space-between" align="center" gap="24px" px="20px" pt="16px" pb="24px">
                    <Text fontSize="16px" fontWeight="500" color="#A1A1AA" lineHeight="140%">Show commercial propertyies only</Text>
                    <Switch size="md" />
                </HStack>
                <PriceFiltersForm 
                    id={id || "mobile-price-filter"} 
                    isMobileFilter 
                    isSubmittingAllFilters
                    isResetting={allReset.price} 
                    stopReset={stopResetByFieldName('price')} 
                    price={price} 
                    selectPrice={selectPrice} 
                    isSubmitting={allSubmit.price}
                    stopSubmitting={stopSubmittingByFieldName('price')}
                />
                <BedsAndBathsFilter 
                    id={id || "mobile-beds-baths-filter"} 
                    isMobileFilter 
                    isResetting={allReset.bathsAndBeds} 
                    stopReset={stopResetByFieldName('bathsAndBeds')} 
                    bathrooms={bathrooms}
                    beds={bedrooms}
                    selectBathrooms={selectBathrooms}
                    selectBedrooms={selectBedrooms}
                    isSubmitting={allSubmit.bathsAndBeds}
                    stopSubmitting={stopSubmittingByFieldName('bathsAndBeds')} 
                />
                <PropertyTypeFilterForm 
                    isMobileFilter
                    isResetting={allReset.propertyType}
                    stopReset={stopResetByFieldName('propertyType')}
                    value={propertyType} 
                    selectPropertyTypes={selectPropertyTypes} 
                    isSubmitting={allSubmit.propertyType} 
                    stopSubmitting={stopSubmittingByFieldName('propertyType')} 
                    submitAllFilters={submitAll}
                />
                <MobileListingTypeFilterForm
                    id={id || "mobile-listing-filter"} 
                    isResetting={allReset.listingType} 
                    stopReset={stopResetByFieldName('listingType')} 
                    value={listingType} 
                    selectListingType={selectListingType}
                    isSubmitting={allSubmit.listingType} 
                    stopSubmitting={stopSubmittingByFieldName('listingType')} 
                />
            </VStack>
            <HStack position="sticky" bottom="0" left="0" width="100%" p="24px 20px" bg="background.2" borderTop="1px solid" borderColor="border_color.1">
                <Center role="button" onClick={submitAll} width="100%" height="50px" border="1px solid" borderColor="Green.2" bg="Green.2" color="White" px="24px" rounded="full">
                    <Text fontSize="16px" fontWeight="600">See 1,200 Homes</Text>
                </Center>
            </HStack>
        </VStack>
    );
};


type TransactionTypeFilterProps = {
    id?: string;
    transactionType: string;
    changeTransactionType: (value: string) => void;
    isResetting: boolean; stopReset: () => void;
    isSubmitting: boolean; stopSubmitting: () => void;
};

function TransactionTypeFilter({ id, transactionType, changeTransactionType, isResetting, stopReset, isSubmitting, stopSubmitting }: TransactionTypeFilterProps) {
    const [initialTransactionType, setInitialTransactionType] = useState(transactionType);
    const selectInitialTransactionType = (value: string) => {
        setInitialTransactionType(value);
    }

    useEffect(() => {
        if (isResetting) {
            setInitialTransactionType(transactionType)
            stopReset();
        };
    }, [isResetting, stopReset]);

    useEffect(() => {
        if (isSubmitting) {
            changeTransactionType(initialTransactionType);
            stopSubmitting();
        };
    }, [isSubmitting, stopSubmitting])

    return (
        <Box width="100%" p="16px 20px">
            <HStack p="4px" border="1px solid" borderColor="border_color.1" gap="8px" rounded="full">
                {
                    [
                        {title: "For sale", value: "sale"},
                        {title: "For rent", value: "rent"}
                    ].map(({ title, value }) => (
                        <Button
                            id={id ? `transaction_type_selection_button_${id}` : undefined}
                            key={title}
                            variant="unstyled"
                            flex="1" 
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            height="40px" 
                            rounded="full"
                            px="24px" 
                            bg={value === initialTransactionType ? "Green.2" : "transparent"} 
                            color={value === initialTransactionType ? "White" : "#3F3F46"}
                            onClick={() => selectInitialTransactionType(value)}
                        >
                            <Text fontSize="16px" fontWeight="500" lineHeight="140%">{title}</Text>
                        </Button>
                    ))
                }
            </HStack>
        </Box>
    )
}