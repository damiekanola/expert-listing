import { Box, Button, Center, Checkbox, HStack, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { FilterInput } from "./FilterInput";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { LiaAngleDownSolid } from "react-icons/lia";
import { motion } from "framer-motion";

const FILTERS = [
    {
        id: "by-agent",
        title: "By Agent",
        value: "agent"
    },
    {
        id: "by-developer",
        title: "By Developer",
        value: "developer"
    },
    {
        id: "by-owner",
        title: "By Owner",
        value: "owner"
    },
];


type ListingTypeFilterProps = {
    id?: string;
    value: string[];
    selectListingType: (value: string[]) => void;
    isResetting?: boolean;
    stopReset?: () => void;
    startReset?: () => void;
    isSubmitting?: boolean;
    startSubmitting?: () => void;
    stopSubmitting?: () => void;
    isSearchFilter?: boolean;
    isDisabled?: boolean;
    isSubmittingAllFilters?: boolean;
    submitAllFilters?: () => void;
};

const MotionBox = motion.create(Box);

const ListingTypeFilter = forwardRef(function ForwardedRefFilter({ id, value, selectListingType, isSearchFilter, isSubmittingAllFilters, submitAllFilters }: ListingTypeFilterProps, ref) {
    const [isResetting, setIsResetting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const listingDetail =  FILTERS
        .filter((filter) => filter.value && value.includes(filter.value))
        .map(({ title }) =>  title)
        .join(", ") || 
            "More";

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
                <Box position="relative" height={isSearchFilter ? "fit-content" : "100%"} flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height={isSearchFilter ? "fit-content" : "100%"} flexDirection="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        {!isSearchFilter ? <Text fontSize={{ xl: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%">Listing Type</Text> : null}
                        <Button 
                            ref={ref as React.ForwardedRef<HTMLButtonElement>}
                            variant="unstyled" 
                            display="flex" 
                            width="100%" 
                            alignItems="center" 
                            justifyContent="center" 

                            bg={isSearchFilter ? "background.2" : "transparent"}
                            height={isSearchFilter ? "50px" : "24px"} 
                            rounded={isSearchFilter ? "16px" : "none"} 
                            border={isSearchFilter ? "1px solid" : "none"} 
                            borderColor={isSearchFilter ? "border_color.1" : "transparent"}

                            gap={isSearchFilter ? "4px" : { xl: "8px", base: "4px" }}
                            px={isSearchFilter ? "12px" : "0"}
                        >
                            <Box position="relative" flex="1">
                                <Box position="absolute" top="0" left="0" width="100%" height="100%" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text width="100%" isTruncated fontWeight="400" fontSize={isSearchFilter ? "16px" : { xl: "19px", base: "14px" }} textAlign="left">
                                        {listingDetail}
                                    </Text>
                                </Box>
                            </Box>
                            <FiChevronDown />
                        </Button>
                    </Stack>
                </Box>
            }
        >
            <ListingTypeFilterForm id={id} value={value} selectListingType={selectListingType} isResetting={isResetting} isSubmitting={isSubmitting} startSubmitting={startSubmitting} stopSubmitting={stopSubmitting} stopReset={stopReset} isSubmittingAllFilters={isSubmittingAllFilters} submitAllFilters={submitAllFilters} />
        </FilterInput>
    )
});

export default ListingTypeFilter;

export function ListingTypeFilterForm({ id, value, selectListingType, isResetting, stopReset, isSubmitting, stopSubmitting, startSubmitting, isSubmittingAllFilters, submitAllFilters}: ListingTypeFilterProps) {
    const containerRef = useRef<HTMLUListElement>(null);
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
        }
    }, [isResetting, value, stopReset, revert]);
    useEffect(() => {
        if (isSubmitting && stopSubmitting) {
            selectListingType(initialValues);
            stopSubmitting();

            if (isSubmittingAllFilters && submitAllFilters) submitAllFilters();
        };
    }, [isSubmitting, stopSubmitting, selectListingType, initialValues, isSubmittingAllFilters, submitAllFilters]);

    return (
        <Box as="form" onSubmit={handleSubmit} width={"375px"}>
            <VStack 
                position="relative" 
                justifyContent="flex-start" 
                width="100%" 
                rounded={"24px"} 
                border={"1px solid"}
                borderColor={"border_color.1"}
                bg={"background.2"}
                boxShadow={"0 4px 6px -2px rgba(0, 0, 0, 0.05)"}
            >
                <VStack alignItems="flex-start" gap={{ xl: "16px", base: "0" }} width="100%" padding={{ xl: '20px 16px', base: "24px 20px" }}>
                    <HStack width="100%" justify="space-between" gap="16px">
                        <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Listing Type</Text>
                    </HStack>
                    <Box
                        width="100%" 
                        overflow="hidden"
                    >
                        <List ref={containerRef} width="100%" display="flex" flexDirection="column" gap="8px" pt={{ xl: "0", base: "24px" }}>
                            {
                                FILTERS.map(({ id: itemId, title, value }) => (
                                    <ListItem key={itemId} width="100%" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                        <Box as="label" htmlFor={`${id ? id : ''}_${itemId}`} width="100%" height="48px" cursor="pointer" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                            <Text fontSize="16px" fontWeight="500" color="Grey.2">{title}</Text>
                                            <Checkbox 
                                                onChange={() => selectValue(value)} 
                                                isChecked={initialValues?.includes(value)}
                                                id={`${id ? id : ''}_${itemId}`}
                                                value={value} 
                                                size="lg" 
                                                rounded="4px" 
                                                _checked={{ "& .chakra-checkbox__control": { background: "Green.2", borderRadius: "4px", borderColor: "Green.2" } }}
                                            />
                                        </Box>
                                    </ListItem>
                                ))
                            }
                        </List>
                    </Box>
                </VStack>
                <Box width="100%" padding="12px 16px">
                    <PopoverCloseButton variant="unstyled" type="submit" position="relative" left="0" top="0" width="100%" height="46px" display="flex" alignItems="center" justifyContent="center" bg="Green.1" color="White" rounded="full">
                        <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                    </PopoverCloseButton>
                </Box>
            </VStack>
        </Box>
    )
}

export function MobileListingTypeFilterForm({ id, value, selectListingType, isResetting, stopReset, isSubmitting, stopSubmitting, startSubmitting, isSubmittingAllFilters, submitAllFilters}: ListingTypeFilterProps) {
    const containerRef = useRef<HTMLUListElement>(null);
    const [containerHeight, setContainerHeight] = useState<string | number>("auto");
    const [initialValues, setInitialValues] = useState<string[]>([]);
    const [isShowingOptions, setIsShowingOptions] = useState(false);

    const displayOptions = () => {
        setIsShowingOptions(true);
    };
    const hideOptions = () => {
        setIsShowingOptions(false);
    };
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
        }
    }, [isResetting, value, stopReset, revert]);
    useEffect(() => {
        if (isSubmitting && stopSubmitting) {
            selectListingType(initialValues);
            stopSubmitting();

            if (isSubmittingAllFilters && submitAllFilters) submitAllFilters();
        };
    }, [isSubmitting, stopSubmitting, selectListingType, initialValues, isSubmittingAllFilters, submitAllFilters]);
    useEffect(() => {
        if (!containerRef.current) return;
        console.log(containerRef.current.getBoundingClientRect().height, containerRef.current.offsetHeight);
        setContainerHeight(containerRef.current.getBoundingClientRect().height);
    }, [containerRef, setContainerHeight]);

    return (
        <MotionBox layout as="form" onSubmit={handleSubmit} width="100%">
            <VStack 
                position="relative" 
                justifyContent="flex-start" 
                width="100%"
            >
                <VStack alignItems="flex-start" gap={{ xl: "16px", base: "0" }} width="100%" padding={{ xl: '20px 16px', base: "24px 20px" }}>
                    <HStack width="100%" as="button" type="button" onClick={isShowingOptions ? hideOptions : displayOptions} justify="space-between" gap="16px">
                        <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Listing Type</Text>
                        <Center width="24px" height="24px" transition="0.3s" transform={isShowingOptions ? "rotate(180deg)" : "rotate(0)"}>
                            <LiaAngleDownSolid size={16} />
                        </Center>
                    </HStack>
                    <MotionBox 
                        layout
                        width="100%" 
                        overflow="hidden" 
                        transition={{ duration: 0.3, ease: "easeInOut" }} 
                        animate={{
                            height: isShowingOptions ? containerHeight : 0
                        }}
                    >
                        <List ref={containerRef} width="100%" height="fit-content" display="flex" flexDirection="column" gap="8px" pt={{ xl: "0", base: "24px" }}>
                            {
                                FILTERS.map(({ id: itemId, title, value }) => (
                                    <ListItem key={itemId} width="100%" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                        <Box as="label" htmlFor={`${id ? id : ''}_${itemId}`} width="100%" height="48px" cursor="pointer" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                            <Text fontSize="16px" fontWeight="500" color="Grey.2">{title}</Text>
                                            <Checkbox 
                                                onChange={() => selectValue(value)} 
                                                isChecked={initialValues?.includes(value)}
                                                id={`${id ? id : ''}_${itemId}`}
                                                value={value} 
                                                size="lg" 
                                                rounded="4px" 
                                                _checked={{ "& .chakra-checkbox__control": { background: "Green.1", borderRadius: "4px", borderColor: "Green.1" } }}
                                            />
                                        </Box>
                                    </ListItem>
                                ))
                            }
                        </List>
                    </MotionBox>
                </VStack>
            </VStack>
        </MotionBox>
    )
}