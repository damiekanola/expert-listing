

import { BedsIcon } from "@/components/assets/property/amenities";
import { Box, Button, Center, Checkbox, HStack, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { FilterInput } from "./FilterInput";
import React, { useEffect, useState } from "react";
import { FaAngleDown } from "react-icons/fa";

const FILTERS = [
    {
        title: "Beds",
        name: "beds",
        description: "Tap two numbers to select a range",
        values: [
            { id: "beds-any", text: "Any", value: undefined },
            { id: "beds-sty", text: "Stu.", value: 0.5 },
            { id: "beds-1",text: "1", value: 1 },
            { id: "beds-2", text: "2", value: 2 },
            { id: "beds-3", text: "3", value: 3 },
            { id: "beds-4", text: "4", value: 4 },
            { id: "beds-5+", text: "5+", value: 5 },
        ]
    },
    {
        title: "Baths",
        name: "baths",
        description: "",
        values: [
            { id: "baths-any", text: "Any", value: undefined },
            { id: "baths-1+", text: "1", value: 1 },
            { id: "baths-1.5+", text: "2", value: 2 },
            { id: "baths-2+", text: "3", value: 3 },
            { id: "baths-2.5+", text: "4", value: 4 },
            { id: "baths-3+", text: "5", value: 5 },
            { id: "baths-4+", text: "6+", value: 6 },
        ]
    },
];

type Filter = {min?: number, max?: number};

type BedsAndBathFilterProps = { 
    id?: string;
    beds: Filter; 
    bathrooms: Filter; 
    selectBedrooms: (min?: number, max?: number) => void; 
    selectBathrooms: (min?: number, max?: number) => void;
    setHandlePopoverClose?: React.Dispatch<React.SetStateAction<() => void>>;
    isMobileFilter?: boolean;
    isResetting?: boolean;
    startReset?: () => void;
    stopReset?: () => void;
    isSubmitting?: boolean;
    startSubmitting?: () => void;
    stopSubmitting?: () => void;
    isHeaderFilter?: boolean;
    isSearchFilter?: boolean;
    isSubmittingAllFilters?: boolean;
    submitAllFilters?: () => void;
};

export default function BedsAndBaths({ id, beds, bathrooms, selectBathrooms, selectBedrooms, isHeaderFilter, isSearchFilter, isSubmittingAllFilters, submitAllFilters }: BedsAndBathFilterProps) {
    const [isResetting, setIsResetting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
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
    };

    return (
        <FilterInput
            handleOpen={startReset}
            Trigger={
                <Box position="relative" height={isHeaderFilter || isSearchFilter ? "fit-content" : "100%"} flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height={isHeaderFilter || isSearchFilter ? "fit-content" : "100%"} direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        {!isHeaderFilter && !isSearchFilter ? <Text fontSize={{ xl: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%">Beds & Baths</Text> : null}
                        <Button 
                            variant="unstyled" 
                            display="flex" 
                            width="100%" 
                            alignItems="center" 
                            justifyContent="center" 
                            bg={isSearchFilter ? "background.2" : "transparent"}
                            height={isHeaderFilter ? "40px" : isSearchFilter ? "50px" : "24px"}
                            rounded={isSearchFilter ? "8px" : "none"} 
                            border={isSearchFilter ? "1px solid" : "none"} 
                            borderColor={isSearchFilter ? "border_color.1" : "transparent"}
                            gap={isHeaderFilter ? "8px" : isSearchFilter ? "4px" : { xl: "8px", base: "4px" }}
                            px={isHeaderFilter ? "16px" : isSearchFilter ? "12px" : "0"}
                        >
                            <BedsIcon boxSize={{ xl: "24px", base: isHeaderFilter ? "20px" : "16px" }} baseColor="text.2" />
                            <Box position="relative" flex="1">
                                <Box position="absolute" top="0" left="0" width="100%" height="100%" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text width="100%" 
                                        isTruncated 
                                        color={(isHeaderFilter && !beds.min && !beds.max && !bathrooms.min && !bathrooms.max) ? "Grey.20" : "text.1"} 
                                        fontWeight="400" 
                                        fontSize={isSearchFilter || isHeaderFilter ? "16px" : { xl: "19px", base: "14px" }} 
                                        textAlign="left"
                                    >
                                        {
                                            beds ? 
                                                getFilterText(beds, 'Bed') : 
                                                'Beds'
                                        }
                                        {' / '}
                                        {
                                            bathrooms ? 
                                                getFilterText(bathrooms, 'Bath') : 
                                                'Baths'
                                        }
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
            <BedsAndBathsFilter id={id} beds={beds} bathrooms={bathrooms} selectBathrooms={selectBathrooms} selectBedrooms={selectBedrooms} isResetting={isResetting} stopReset={stopReset} isSubmitting={isSubmitting} startSubmitting={startSubmitting} stopSubmitting={stopSubmitting} isSubmittingAllFilters={isSubmittingAllFilters} submitAllFilters={submitAllFilters} />
        </FilterInput>
    )
};

export function BedsAndBathsFilter({ id, selectBathrooms, selectBedrooms, beds, bathrooms, isMobileFilter, isResetting, stopReset, isSubmitting, startSubmitting, stopSubmitting, isSubmittingAllFilters, submitAllFilters }: BedsAndBathFilterProps) {
    const [initialBedValues, setInitialBedValues] = useState<Filter>({ min: 0, max: 0 })
    const [initialBathValues, setInitialBathValues] = useState<Filter>({ min: 0, max: 0 });

    const selectValue = (value?: number, field?: string) => {
        const setField = field === "beds" ? setInitialBedValues : setInitialBathValues;

        setField((prev) => {
            const minValue = !isNaN(Number(prev.min)) ? Number(prev.min) : 0;
            const maxValue = !isNaN(Number(prev.max)) ? Number(prev.max) : 0;

            if (!value) return { min: undefined, max: undefined };
            else if (!prev.min && !prev.max) return { min: value, max: value };
            else if (prev.min === value || prev.max === value) return { min: prev.max ? (value === prev.min ? prev.max : prev.min) : undefined, max: undefined };
            else if (prev.min === value) return { ...prev, min: undefined };
            else if (prev.max === value) return { ...prev, max: undefined };
            else return { 
                min: value < minValue ? value : minValue,
                max: value > minValue ? value : Math.max(minValue, maxValue)
            }
        });
    };

    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        if (startSubmitting) startSubmitting();
    };

    const reset = () => {
        setInitialBedValues(beds);
        setInitialBathValues(bathrooms);
    };
    useEffect(() => {
        if (isSubmitting && stopSubmitting) {
            selectBathrooms(initialBathValues.min, initialBathValues.max);
            selectBedrooms(initialBedValues.min, initialBedValues.max);
            stopSubmitting();
            if (isSubmittingAllFilters && submitAllFilters) submitAllFilters();
        }
    }, [isSubmitting, stopSubmitting, selectBathrooms, selectBedrooms, initialBedValues, initialBathValues, isSubmittingAllFilters, submitAllFilters]);
    useEffect(() => {
        if (isResetting && stopReset) {
            reset();
            stopReset();
        }
    }, [isResetting, beds, bathrooms, stopReset, reset]);

    return (
        <Box as="form" onSubmit={handleSubmit} width={isMobileFilter ? "100%" : "375px"}>
            <VStack 
                position="relative" 
                justifyContent="flex-start" 
                gap="0" 
                width="100%" 
                rounded={isMobileFilter ? "0" : "24px"}
                border={isMobileFilter ? "none" : "1px solid"}
                borderColor="border_color.1" 
                bg={isMobileFilter ? "transparent" : "background.2"}
                boxShadow={isMobileFilter ? "none" : "0 4px 6px -2px rgba(0, 0, 0, 0.05)"}
            >
                <VStack alignItems="flex-start" gap={{ xl: "16px", base: "24px" }} width="100%" padding={{ xl: '20px 16px', base: "40px 20px 24px" }}>
                    {
                        FILTERS.map(({ title, description, name, values }) => (
                            <VStack key={title} gap="16px" alignItems="flex-start" width="100%">
                                <HStack width="100%" flexWrap="wrap" justifyContent="flex-start" gap="10px">
                                    <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">{title}</Text>
                                    <Text whiteSpace="nowrap" fontSize="13px" lineHeight="150%" color="#A1A1AA">{description}</Text>
                                </HStack>
                                <HStack p="4px" gap="0" border="1px solid" borderColor="border_color.1" rounded="10px" width="100%">
                                    {
                                        values
                                            .map((bedAndBathValues) => ({ ...bedAndBathValues, selectedValue: name === "beds" ? initialBedValues : initialBathValues }))
                                            .map(({ text, value, selectedValue, id: itemId }, index) => (
                                                <Box
                                                    key={text}
                                                    flex="1"
                                                    display="flex"
                                                    alignItems="center"
                                                    _before={{
                                                        content: "''",
                                                        position: "static",
                                                        width: "1px", 
                                                        height: "18px", 
                                                        bg: "border_color.1",
                                                        display: index === 0 || 
                                                            (value == selectedValue.max || value == selectedValue.min) ||
                                                            (values[index - 1]?.value == selectedValue.min || values[index - 1]?.value == selectedValue.max) ||
                                                            ((value && selectedValue.min && selectedValue.max) && (selectedValue.min !== selectedValue.max) && value < selectedValue.max && value > selectedValue.min) ?
                                                            "none" :
                                                            "block"
                                                    }}
                                                >
                                                    <Checkbox 
                                                        id={`${id ? id : ''}_${itemId}`} 
                                                        isChecked={
                                                            (!value && !selectedValue.min && !selectedValue.max) || (Boolean(value) && (selectedValue.min === value || selectedValue.max === value))
                                                        } 
                                                        onChange={() => selectValue(value, name)} 
                                                        className="peer" 
                                                        display="none"
                                                    />
                                                    <Box 
                                                        position="relative"
                                                        cursor="pointer"
                                                        as="label" 
                                                        htmlFor={`${id ? id : ''}_${itemId}`}
                                                        flex="1"
                                                        height="38px" 
                                                        display="flex" 
                                                        alignItems="center" 
                                                        justifyContent="center" 
                                                        border="1px solid" 
                                                        borderColor="transparent"
                                                        textAlign="center"
                                                        borderRightWidth={(value && selectedValue.min && selectedValue.max) && (selectedValue.min !== selectedValue.max) && (value === selectedValue.min) && (Math.ceil(selectedValue.max - selectedValue.min) === 1) ? "0" : "1px"}
                                                        color={((value && selectedValue.min && selectedValue.max) && (selectedValue.min !== selectedValue.max) && value < selectedValue.max && value > selectedValue.min) ? "Green.2" : "Grey.3"}
                                                        bg={((value && selectedValue.min && selectedValue.max) && (selectedValue.min !== selectedValue.max) && value < selectedValue.max && value > selectedValue.min) ? "#105B481A" : "transparent"}
                                                        roundedLeft={((value && selectedValue.min && selectedValue.max) && (selectedValue.min !== selectedValue.max) && value <= selectedValue.max && value > selectedValue.min) ? "0" : "8px"}
                                                        roundedRight={((value && selectedValue.min && selectedValue.max) && (selectedValue.min !== selectedValue.max) && value >= selectedValue.min && value < selectedValue.max) ? "0" : "8px"}
                                                        _hover={{
                                                            bg: "#105B481A"
                                                        }}
                                                        _peerChecked={{
                                                            borderColor: "Green.2",
                                                            color: "Green.2",
                                                            bg: "#105B4833"
                                                        }}
                                                    >
                                                        <Text fontSize="16px" fontWeight="500" lineHeight="140%">{text}</Text>
                                                    </Box>
                                                </Box>
                                        ))
                                    }
                                </HStack>
                            </VStack>
                        ))
                    }
                </VStack>
                {
                    !isMobileFilter ? 
                        <Box width="100%" padding="0 16px 12px">
                            <PopoverCloseButton variant="unstyled" type="submit" position="relative" left="0" top="0" width="100%" height="46px" display="flex" alignItems="center" justifyContent="center" bg="Green.2" color="White" rounded="full">
                                <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                            </PopoverCloseButton>
                        </Box> :
                        null
                }
            </VStack>
        </Box>
    );
}

function getFilterText(values: Filter, field: string) {
    if (!values.min && !values.max) return `${field}s`;

    const filters = field.toLowerCase() === 'bed' ? FILTERS[0] : FILTERS[1];
    const value = Math.max(isNaN(Number(values.min)) ? 0 : Number(values.min), isNaN(Number(values.max)) ? 0 : Number(values.max));
    const foundText = filters?.values?.find((item) => item.value === value)?.text || filters?.values?.[0]?.text;
    return `${foundText} ${field}${value > 1 ? 's' : ''}`;
}