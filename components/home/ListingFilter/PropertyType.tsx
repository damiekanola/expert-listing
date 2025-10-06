import { PropertyTypeIcon } from "@/components/assets/home/filter";
import { Box, Button, Center, Checkbox, Image, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { FilterInput } from "./FilterInput";
import React, { useEffect, useState } from "react";
import { FaAngleDown } from "react-icons/fa";

const FILTERS = [
    {
        id: "house-label",
        title: "House",
        value: "mixed_use",
        imageSrc: "/images/icons/HouseLine.svg"
    },
    {
        id: "apartment-label",
        title: "Apartment",
        value: "apartment_complex",
        imageSrc: "/images/icons/Warehouse.svg"
    },
    {
        id: "detached-label",
        title: "Detached",
        value: "detached",
        imageSrc: "/images/icons/Buildings-2.svg"
    },
    {
        id: "land-label",
        title: "Land",
        value: "land",
        imageSrc: "/images/icons/MapPin.svg"
    },
];

type PropertyTypeFilter = {
    id?: string;
    value: string[];
    selectPropertyTypes: (value: string[]) => void;
    isSubmitting?: boolean;
    stopSubmitting?: () => void;
    startSubmitting?: () => void;
    isMobileFilter?: boolean;
    isResetting?: boolean;
    startReset?: () => void;
    stopReset?: () => void;
    isHeaderFilter?: boolean;
    isSearchFilter?: boolean;
    isSubmittingAllFilters?: boolean;
    submitAllFilters?: () => void;
}

export default function PropertyTypeFilter({ id, value, selectPropertyTypes, isHeaderFilter, isSearchFilter, isSubmittingAllFilters, submitAllFilters }: PropertyTypeFilter) {
    const propertyType = FILTERS.filter((filter) => value.includes(filter.value)).map(({ title }) =>  title).join(", ") || "Apartment";

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isResetting, setIsResetting] = useState(false);

    const startReset = () => {
        setIsResetting(true);
    };
    const stopReset = () => {
        setIsResetting(false);
    };
    const startSubmitting = () => {
        setIsSubmitting(true);
    };
    const stopSubmitting = () => {
        setIsSubmitting(false);
    }

    return (
        <FilterInput
            handleOpen={startReset}
            Trigger={
                <Box position="relative" height={isHeaderFilter || isSearchFilter ? "fit-content" : "100%"} flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height={isHeaderFilter || isSearchFilter ? "fit-content" : "100%"} direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        {!isHeaderFilter && !isSearchFilter ? <Text fontSize={{ lg: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%">Property Type</Text> : null}
                        <Button 
                            variant="unstyled" 
                            display="flex" 
                            width="100%" 
                            bg={isSearchFilter ? "background.2" : "transparent"}
                            height={isHeaderFilter ? "40px" : isSearchFilter ? "50px" : "24px"} 
                            rounded={isSearchFilter ? "16px" : "none"} 
                            border={isSearchFilter ? "1px solid" : "none"} 
                            borderColor={isSearchFilter ? "border_color.1" : "transparent"}
                            alignItems="center" 
                            justifyContent="center" 
                            gap={isHeaderFilter ? "8px" : isSearchFilter ? "4px" : { xl: "8px", base: "4px" }}
                            px={isHeaderFilter ? "16px" : isSearchFilter ? "12px" : "0"}
                        >
                            <PropertyTypeIcon boxSize={{ xl: "24px", base: isHeaderFilter ? "20px" : "16px" }} color="text.2" />
                            <Box position="relative" flex="1">
                                <Box position="absolute" top="0" left="0" width="100%" height="100%" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text display="block" width="100%" isTruncated fontWeight="400" color={isHeaderFilter && !Boolean(value.length) ? "Grey.20" : "text.1"} fontSize={isSearchFilter || isHeaderFilter ? "16px" : { xl: "19px", base: "14px" }} textAlign="left">
                                        {propertyType}
                                    </Text>
                                </Box>
                            </Box>
                            {
                                isHeaderFilter ?
                                <Center boxSize="20px" color="#98A2B3">
                                    <FaAngleDown size={12} />
                                </Center> :
                                <FiChevronDown size={18} width="18px" />
                            }
                        </Button>
                    </Stack>
                </Box>
            }
            >
            <PropertyTypeFilterForm id={id} value={value} selectPropertyTypes={selectPropertyTypes} isResetting={isResetting} stopReset={stopReset} isSubmittingAllFilters={isSubmittingAllFilters} submitAllFilters={submitAllFilters} isSubmitting={isSubmitting} startSubmitting={startSubmitting} stopSubmitting={stopSubmitting} />
        </FilterInput>
    )
};

export function PropertyTypeFilterForm({ id, value, selectPropertyTypes, isResetting, stopReset, isMobileFilter, isSubmitting, startSubmitting, stopSubmitting, isSubmittingAllFilters, submitAllFilters }: PropertyTypeFilter) {
    const [initialValues, setInitialValues] = useState<string[]>([]);

    const selectValue = (value: string) => {
        if (initialValues.includes(value)) setInitialValues((prev) => prev.filter((item) => item !== value));
        else setInitialValues((prev) => [...prev, value]);
    };
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        if (startSubmitting) startSubmitting();
    };
    const revert = () => {
        setInitialValues(value);
    };

    useEffect(() => {
        if (isResetting && stopReset) {
            revert();
            stopReset();
        };
    }, [isResetting, stopReset, value, revert]);
    useEffect(() => {
        if (isSubmitting) {
            selectPropertyTypes(initialValues);
            if (stopSubmitting) stopSubmitting();

            if (isSubmittingAllFilters && submitAllFilters) submitAllFilters();
        }
    }, [isSubmitting, selectPropertyTypes, initialValues, isSubmittingAllFilters, submitAllFilters]);

    return (
        <Box as="form" onSubmit={handleSubmit} width={isMobileFilter ? "100%" : "375px"}>
            <VStack 
                position="relative" 
                justifyContent="flex-start" 
                gap="0" 
                width="100%" 
                rounded={isMobileFilter ? "0" : "24px"}
                border={isMobileFilter ? "1px 0 1px 0 solid" : "1px solid"}
                borderColor={isMobileFilter ? "transparent" : "border_color.1"}
                bg={isMobileFilter ? "transparent"  : "background.2"}
                boxShadow={isMobileFilter ? "none" : "0 4px 6px -2px rgba(0, 0, 0, 0.05)"}
            >
                <VStack alignItems="flex-start" gap="16px" width="100%" padding={{ xl: "20px 16px", base: "40px 20px 24px" }}>
                    <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">{isMobileFilter ? "Home Type" : "Property Type"}</Text>
                    <List width="100%" display="flex" flexDirection="row" gap="8px">
                        {
                            FILTERS.map(({ id: itemId, title, imageSrc, value }) => (
                                <ListItem key={itemId} flex="1" position="relative">
                                    <Checkbox 
                                        id={`${itemId}_${id}`} 
                                        value={value} 
                                        onChange={() => selectValue(value)} 
                                        isChecked={initialValues.includes(value)} 
                                        className="peer" 
                                        position="absolute" 
                                        width="100%" 
                                        height="100%" 
                                        display="block" 
                                        opacity="0" 
                                    />
                                    <Center
                                        as="label" 
                                        htmlFor={`${itemId}_${id}`} 
                                        width="100%" 
                                        height="90px" 
                                        cursor="pointer"
                                        flexDirection="column"
                                        gap="8px"
                                        rounded="8px"
                                        border="1px solid"
                                        borderColor="border_color.1"
                                        _peerHover={{
                                            borderColor: "border_color.2"
                                        }}
                                        _peerChecked={{
                                            bg: "#105B4833",
                                            borderColor: "Green.1",
                                            color: "Green.1"
                                        }}
                                    >
                                        <Image src={imageSrc} alt={`${title} icon`} width="20px" height="20px" />
                                        <Text textAlign="center" lineHeight="100%" fontSize="13px" fontWeight="400" color="Grey.19">{title}</Text>
                                    </Center>
                                </ListItem>
                            ))
                        }
                    </List>
                </VStack>
                {
                    !isMobileFilter ?
                        <Box width="100%" padding="0 16px 12px">
                            <PopoverCloseButton variant="unstyled" type="submit" position="relative" left="0" top="0" width="100%" height="46px" display="flex" alignItems="center" justifyContent="center" bg="Green.1" color="White" rounded="full">
                                <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                            </PopoverCloseButton>
                        </Box> :
                        null
                }
            </VStack>
        </Box>
    )
}