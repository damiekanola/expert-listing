import { Box, Button, Center, Checkbox, HStack, Icon, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { PiBuilding } from "react-icons/pi";
import { FilterInput } from "./FilterInput";
import React, { useEffect, useRef, useState } from "react";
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
    isMobileFilter?: boolean;
    isSearchFilter?: boolean;
    isDisabled?: boolean;
    isSubmittingAllFilters?: boolean;
    submitAllFilters?: () => void;
};

const MotionBox = motion.create(Box);

export default function ListingTypeFilter({ id, value, selectListingType, isSearchFilter, isDisabled = true, isSubmittingAllFilters, submitAllFilters }: ListingTypeFilterProps) {
    const [isResetting, setIsResetting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const listingDetail =  FILTERS
        .filter((filter) => filter.value && value.includes(filter.value))
        .map(({ title }) =>  title)
        .join(", ") || 
            "All";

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
            isDisabled={isDisabled}
            handleOpen={startReset}
            placement={isSearchFilter ? "bottom-start" : "bottom-start"}
            Trigger={
                <Box position="relative" height={isSearchFilter ? "fit-content" : "100%"} flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height={isSearchFilter ? "fit-content" : "100%"} direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        {!isSearchFilter ? <Text fontSize={{ xl: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%">Listing Type</Text> : null}
                        <Button 
                            variant="unstyled" 
                            display="flex" 
                            width="100%" 
                            alignItems="center" 
                            justifyContent="center" 

                            bg={isSearchFilter ? "background.2" : "transparent"}
                            height={isSearchFilter ? "50px" : "24px"} 
                            rounded={isSearchFilter ? "8px" : "none"} 
                            border={isSearchFilter ? "1px solid" : "none"} 
                            borderColor={isSearchFilter ? "border_color.1" : "transparent"}

                            gap={isSearchFilter ? "4px" : { xl: "8px", base: "4px" }}
                            px={isSearchFilter ? "12px" : "0"}
                        >
                            <Center width="24px" color="text.2">
                                <Icon as={PiBuilding} width={{ xl: "24px", base: "16px" }} />
                            </Center>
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
};

export function ListingTypeFilterForm({ id, value, isMobileFilter, selectListingType, isResetting, stopReset, isSubmitting, stopSubmitting, startSubmitting, isSubmittingAllFilters, submitAllFilters}: ListingTypeFilterProps) {
    const containerRef = useRef<HTMLUListElement>(null);
    const [initialValues, setInitialValues] = useState<string[]>([]);
    const [isShowingOptions, setIsShowingOptions] = useState(false);

    const displayOptions = () => {
        setIsShowingOptions(true);
    };
    const hideOptions = () => {
        setIsShowingOptions(false);
    }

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
        <MotionBox layout as="form" onSubmit={handleSubmit} width={isMobileFilter ? "100%" : "375px"}>
            <VStack 
                position="relative" 
                justifyContent="flex-start" 
                width="100%" 
                rounded={isMobileFilter ? "0" : "24px"} 
                border={isMobileFilter ? "none" : "1px solid"}
                borderColor={isMobileFilter ? "transparent" : "border_color.1"}
                bg={isMobileFilter ? "transparent" : "background.2"}
                boxShadow={isMobileFilter ? "none" : "0 4px 6px -2px rgba(0, 0, 0, 0.05)"}
            >
                <VStack alignItems="flex-start" gap={{ xl: "16px", base: "0" }} width="100%" padding={{ xl: '20px 16px', base: "24px 20px" }}>
                    <HStack width="100%" onClick={isMobileFilter ? (isShowingOptions ? hideOptions : displayOptions) : undefined} justify="space-between" gap="16px">
                        <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Listing Type</Text>
                        {
                            isMobileFilter ?
                                <Center width="24px" height="24px" transition="0.3s" transform={isShowingOptions ? "rotate(180deg)" : "rotate(0)"}>
                                    <LiaAngleDownSolid size={16} />
                                </Center> :
                                null
                        }
                    </HStack>
                    <MotionBox 
                        layout
                        width="100%" 
                        overflow="hidden" 
                        transition={{ duration: 0.3, ease: "easeInOut" }} 
                        animate={{
                            height: isMobileFilter ?
                                (
                                    isShowingOptions ?
                                        containerRef.current?.offsetHeight :
                                        0
                                ) :
                                "auto"
                        }}
                    >
                        <List ref={containerRef} width="100%" display="flex" flexDirection="column" gap="8px" pt={{ xl: "0", base: "24px" }}>
                            {
                                FILTERS.map(({ id: itemId, title, value }) => (
                                    <ListItem key={id} width="100%" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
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
                    </MotionBox>
                </VStack>
                {
                    !isMobileFilter ?
                        <Box width="100%" padding="12px 16px">
                            <PopoverCloseButton variant="unstyled" type="submit" position="relative" left="0" top="0" width="100%" height="46px" display="flex" alignItems="center" justifyContent="center" bg="Green.2" color="White" rounded="full">
                                <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                            </PopoverCloseButton>
                        </Box> :
                        null
                }
            </VStack>
        </MotionBox>
    )
}