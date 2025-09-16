import { CustomerContext } from "@/app/context";
import { FilterIcon } from "@/components/assets";
import { Box, Center, Flex, Grid, Heading, HStack, Input, Switch, Text, VStack } from "@chakra-ui/react";
import { useContext, useRef } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { BiSearch } from "react-icons/bi";
import { IoCloseCircleOutline } from "react-icons/io5";
import { PriceFiltersForm } from "./Price";
import { MobileAllFilterProps, MobileFilterPropsWithLocation } from "@/utils/types/general";
import { BedsAndBathsFilter } from "./BedsAndBaths";
import { PropertyTypeFilterForm } from "./PropertyType";
import { ListingTypeFilterForm } from "./ListingType";
import { PropertyOccupationType } from "@/utils/types/property";
import AddressAutocomplete from "./PlaceSelection";


export default function MobileFilter({ isShowingAllFilters, displayAllFilters, hideAllFilters, inputValue, setInputValue, onPlaceSelect, removeLocation }: MobileFilterPropsWithLocation) {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <AddressAutocomplete
            inputValue={inputValue}
            setInputValue={setInputValue}
            wrapperStyling={{ width: "100%", height: "46px" }}
            suggestionWrapperStyling={{ width: "100%", borderRadius: "0", border: "0 0 1px solid", boxShadow: "0 10px 10px rgba(0, 0, 0.05)" }}
            inputRef={inputRef}
            onPlaceSelect={onPlaceSelect}
            removeLocation={removeLocation}
        >
            <HStack display={{ xl: "none", base: isShowingAllFilters ? "none" : "flex" }} bg="background.2" gap="8px" borderBottom="1px solid" borderColor="border_color.1" px="21px" py="13px">
                <HStack flex="1" gap="0" px="4px" height="44px" rounded="full" border="1px solid" borderColor="border_color.1" bg="background.1">
                    <Input ref={inputRef} flex="1" placeholder="Location" value={inputValue} fontSize="16px" px="16px" color="#1E1E1E" bg="transparent" border="none" outline="0" _focus={{ outline: "0" }} />
                    {
                        inputValue ?
                            <Center onClick={removeLocation} role="button" width="24px" height="24px" mr="12px" color="#343330">
                                <IoCloseCircleOutline size={20} />
                            </Center> :
                            null
                    }
                    <Center role="button" width="36px" height="36px" rounded="full" bg="Green.2" color="White">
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
        </AddressAutocomplete>
    );
};

export function AllFilters({ isShowingAllFilters, price, bathrooms, bedrooms, propertyType, listingType, selectPrice, selectBathrooms, selectBedrooms, selectPropertyTypes, selectListingType, hideAllFilters }: MobileAllFilterProps) {
    const { type: transactionType , changeCustomerType} = useContext(CustomerContext);

    const resetFilters = () => {
        selectPrice(0, 0);
        selectBathrooms();
        selectBedrooms();
        selectPropertyTypes([]);
        selectListingType([]);
        hideAllFilters();
    };

    const allFormSubmission = useRef<{[field: string]: () => void}>({});
    const handleSubmit = () => {
        for (const submit of Object.values(allFormSubmission.current)) submit();
        hideAllFilters();
    };

    return (
        <VStack display={{ xl: "none", base: isShowingAllFilters ? "flex" : "none" }} zIndex={100} position="fixed" top="0" left="0" width="100%" height="100dvh" overflowY="auto" bg="background.2">
            <Grid width="100%" height="74px" px="24px" py="16px" borderBottom="1px solid" borderColor="border_color.1" gridTemplateColumns="1fr auto 1fr" bg="background.2">
                <Flex justify="flex-start" align="center">
                    <Center onClick={hideAllFilters} role="button" width="42px" height="42px" rounded="full" color="Grey.2" border="1px solid" borderColor="border_color.1" dropShadow="2px 3px 12px rgba(0, 0, 0, 0.08)">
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
                                    onClick={() => changeCustomerType((value as PropertyOccupationType))}
                                >
                                    <Text fontSize="16px" fontWeight="500" lineHeight="140%">{title}</Text>
                                </Center>
                            ))
                        }
                    </HStack>
                </Box>
                <HStack width="100%" justify="space-between" align="center" gap="24px" px="20px" pt="16px" pb="24px">
                    <Text fontSize="16px" fontWeight="500" color="#A1A1AA" lineHeight="140%">Show commercial propertyies only</Text>
                    <Switch size="md" />
                </HStack>
                <PriceFiltersForm isMobileFilter price={price} selectPrice={selectPrice} />
                <BedsAndBathsFilter isMobileFilter bathrooms={bathrooms} beds={bedrooms} selectBathrooms={selectBathrooms} selectBedrooms={selectBedrooms} />
                <PropertyTypeFilterForm isMobileFilter value={propertyType} selectPropertyTypes={selectPropertyTypes} />
                <ListingTypeFilterForm isMobileFilter value={listingType} selectListingType={selectListingType} />
            </VStack>
            <HStack position="sticky" bottom="0" left="0" width="100%" p="24px 20px" bg="background.2" borderTop="1px solid" borderColor="border_color.1">
                <Center role="button" onClick={handleSubmit} width="100%" height="50px" border="1px solid" borderColor="Green.2" bg="Green.2" color="White" px="24px" rounded="full">
                    <Text fontSize="16px" fontWeight="600">See 1,200 Homes</Text>
                </Center>
            </HStack>
        </VStack>
    )
}