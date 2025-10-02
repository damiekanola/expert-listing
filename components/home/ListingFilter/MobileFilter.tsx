import { FilterIcon } from "@/components/assets";
import { Box, Center, Flex, Grid, Heading, HStack, Input, List, ListItem, Switch, Text, VStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { BiSearch } from "react-icons/bi";
import { IoCloseCircleOutline } from "react-icons/io5";
import { PriceFiltersForm } from "./Price";
import { MobileAllFilterProps, MobileFilterPropsWithLocation } from "@/utils/types/general";
import { BedsAndBathsFilter } from "./BedsAndBaths";
import { PropertyTypeFilterForm } from "./PropertyType";
import { ListingTypeFilterForm } from "./ListingType";

export default function MobileFilter({ id, isShowingAllFilters, displayAllFilters, hideAllFilters, inputValue, error, results, isSugOpen, handleInputChange, removeLocation, handleSuggestionClick, submitFilters }: MobileFilterPropsWithLocation) {

    return (
        <Box id={id ? `${id}_mobile_filter` : undefined} position="relative" width="100%" display={{ md: "none", base: isShowingAllFilters ? "none" : "flex" }}>
            <HStack bg="background.2" gap="8px" borderBottom="1px solid" borderColor="border_color.1" px="21px" py="13px">
                <HStack flex="1" gap="0" pr="3px" pl="4px" height="44px" rounded="full" border="1px solid" borderColor="border_color.1" bg="background.1">
                    <Input variant="unstyled" flex="1" placeholder="Location" value={inputValue} onChange={handleInputChange} fontSize="16px" px="16px" color="#1E1E1E" bg="transparent" border="none" outline="0" _focus={{ outline: "0" }} />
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
            <List
                position="absolute"
                top="calc(100% + 10px)"
                left="0"
                width="100%"
                maxHeight="400px"
                overflowX="hidden"
                overflowY="auto"
                bg="background.2"
                shadow="lg"
                display={error ? "none" : "block"}
                pointerEvents={isSugOpen ? 'initial' : 'none'}
                opacity={isSugOpen ? 1 : 0}
                transform={`translateY(${isSugOpen ? '0px' : '10px'})`}
                transition="0.3s ease-in-out"
                zIndex={1}
                boxShadow="0 10px 16px rgba(0, 0, 0, 0.08)"
                borderBottom="1px solid"
                borderColor="border_color.1"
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
    );
};

export function AllFilters({ id, isShowingAllFilters, price, bathrooms, bedrooms, propertyType, listingType, transactionType, selectPrice, selectBathrooms, selectBedrooms, selectPropertyTypes, selectListingType, selectTransactionType, hideAllFilters, submitFilters }: MobileAllFilterProps) {
    const [allReset, setAllReset] = useState({ transactionType: true, price: true, bathsAndBeds: true, propertyType: true, listingType: true });
    const [allSubmit, setAllSubmit] = useState({ transactionType: false, price: false, bathsAndBeds: false, propertyType: false, listingType: false });

    const startReset = () => {
        setAllReset({ transactionType: true, price: true, bathsAndBeds: true, propertyType: true, listingType: true });
    };
    const stopResetByFieldName = (field: string) => {
        return () => setAllReset((prev) => ({ ...prev, [field]: false }));
    };
    const startSubmitting = (field: string) => {
        return () => setAllSubmit((prev) => ({ ...prev, [field]: true }));
    };
    const submitAll = () => {
        hideAllFilters();
        submitFilters();
        setAllSubmit({ transactionType: false, price: false, bathsAndBeds: false, propertyType: false, listingType: false });
    };
    const stopSubmitting = (field: string) => {
        return () => setAllSubmit((prev) => ({ ...prev, [field]: false }));
    };

    const resetFilters = () => {
        selectPrice(0, 0);
        selectBathrooms();
        selectBedrooms();
        selectPropertyTypes([]);
        selectListingType([]);
        startReset();
    };

    const closeFilters = () => {
        hideAllFilters();
    };

    return (
        <VStack display={{ md: "none", base: isShowingAllFilters ? "flex" : "none" }} zIndex={isShowingAllFilters ? 3 : 0} position="fixed" top="0" left="0" width="100%" height="100dvh" overflowY="auto" bg="background.2">
            <Grid width="100%" height="74px" px="24px" py="16px" borderBottom="1px solid" borderColor="border_color.1" gridTemplateColumns="1fr auto 1fr" bg="background.2">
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
                <TransactionTypeFilter transactionType={transactionType} changeTransactionType={selectTransactionType} isResetting={allReset.transactionType} stopReset={stopResetByFieldName('transactionType')} isSubmitting={allSubmit.transactionType} stopSubmitting={stopSubmitting('transactionType')} />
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
                    startSubmitting={startSubmitting('price')} 
                    stopSubmitting={stopSubmitting('price')}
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
                    startSubmitting={startSubmitting('bathsAndBeds')} 
                    stopSubmitting={stopSubmitting('bathsAndBeds')} 
                />
                <PropertyTypeFilterForm 
                    isMobileFilter
                    isResetting={allReset.propertyType}
                    stopReset={stopResetByFieldName('propertyType')}
                    value={propertyType} 
                    selectPropertyTypes={selectPropertyTypes} 
                    isSubmitting={allSubmit.propertyType} 
                    startSubmitting={startSubmitting('propertyType')} 
                    stopSubmitting={stopSubmitting('propertyType')} 
                    submitAllFilters={submitAll}
                />
                <ListingTypeFilterForm  
                    isMobileFilter 
                    id={id || "mobile-listing-filter"} 
                    isResetting={allReset.listingType} 
                    stopReset={stopResetByFieldName('listingType')} 
                    value={listingType} 
                    selectListingType={selectListingType}
                    isSubmitting={allSubmit.listingType} 
                    startSubmitting={startSubmitting('listingType')} 
                    stopSubmitting={stopSubmitting('listingType')} 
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
    transactionType: string;
    changeTransactionType: (value: string) => void;
    isResetting: boolean; stopReset: () => void;
    isSubmitting: boolean; stopSubmitting: () => void;
};

function TransactionTypeFilter({ transactionType, changeTransactionType, isResetting, stopReset, isSubmitting, stopSubmitting }: TransactionTypeFilterProps) {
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
            <HStack role="button" p="4px" border="1px solid" borderColor="border_color.1" gap="8px" rounded="full">
                {
                    [
                        {title: "For sale", value: "sale"},
                        {title: "For rent", value: "rent"}
                    ].map(({ title, value }) => (
                        <Center
                            key={title} 
                            flex="1" 
                            role="button" 
                            height="40px" 
                            rounded="full" 
                            px="24px" 
                            bg={value === transactionType ? "Green.2" : "transparent"} 
                            color={value === transactionType ? "White" : "#3F3F46"}
                            onClick={() => selectInitialTransactionType(value)}
                        >
                            <Text fontSize="16px" fontWeight="500" lineHeight="140%">{title}</Text>
                        </Center>
                    ))
                }
            </HStack>
        </Box>
    )
}