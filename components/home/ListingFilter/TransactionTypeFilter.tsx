
import { Box, Button, Checkbox, HStack, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { FilterInput } from "./FilterInput";
import React, { forwardRef, useEffect, useState } from "react";

const FILTERS = [
    {
        id: "for-sale-selector",
        title: "For Sale",
        value: "sale"
    },
    {
        id: "for-rent-selector",
        title: "For Rent",
        value: "rent"
    },
    {
        id: "commercial-selector",
        title: "Commercial",
        value: "commercial"
    },
];


type TransactionTypeFilterProps = {
    id?: string;
    value: string;
    selectTransactionType: (value: string) => void;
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

const TransactionTypeFilter = forwardRef(function ForwardedRefFilter({ id, value, selectTransactionType, isSearchFilter, isSubmittingAllFilters, submitAllFilters }: TransactionTypeFilterProps, ref) {
    const [isResetting, setIsResetting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const transactionType =  (FILTERS.find((filter) => filter.value === value) || FILTERS[0])?.title;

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
            placement="bottom-start"
            Trigger={
                <Box position="relative" height={isSearchFilter ? "fit-content" : "100%"} flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height={isSearchFilter ? "fit-content" : "100%"} direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        {!isSearchFilter ? <Text fontSize={{ xl: "13px", base: "12px" }} fontWeight="400" color="Grey.20" lineHeight="150%">Transaction Type</Text> : null}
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
                                        {transactionType}
                                    </Text>
                                </Box>
                            </Box>
                            <FiChevronDown />
                        </Button>
                    </Stack>
                </Box>
            }
        >
            <TransactionTypeFilterForm id={id} value={value} selectTransactionType={selectTransactionType} isResetting={isResetting} isSubmitting={isSubmitting} startSubmitting={startSubmitting} stopSubmitting={stopSubmitting} stopReset={stopReset} isSubmittingAllFilters={isSubmittingAllFilters} submitAllFilters={submitAllFilters} />
        </FilterInput>
    )
});

export default TransactionTypeFilter;

export function TransactionTypeFilterForm({ id, value, selectTransactionType, isResetting, stopReset, isSubmitting, stopSubmitting, startSubmitting, isSubmittingAllFilters, submitAllFilters}: TransactionTypeFilterProps) {
    const [initialValue, setInitialValue] = useState("rent");

    const selectValue = (value: string) => {
        setInitialValue(value)
    };
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        if (startSubmitting) startSubmitting();
    };
    const revert = () => {
        setInitialValue(value);
    };

    useEffect(() => {
        if (isResetting && stopReset) {
            revert();
            stopReset();
        }
    }, [isResetting, value, stopReset, revert]);
    useEffect(() => {
        if (isSubmitting && stopSubmitting) {
            selectTransactionType(initialValue);
            stopSubmitting();

            if (isSubmittingAllFilters && submitAllFilters) submitAllFilters();
        };
    }, [isSubmitting, stopSubmitting, selectTransactionType, initialValue, isSubmittingAllFilters, submitAllFilters]);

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
                        <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Transaction Type</Text>
                    </HStack>
                    <Box 
                        width="100%" 
                        overflow="hidden" 
                    >
                        <List width="100%" display="flex" flexDirection="column" gap="8px" pt={{ xl: "0", base: "24px" }}>
                            {
                                FILTERS.map(({ id: itemId, title, value: itemValue }) => (
                                    <ListItem key={itemId} width="100%" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                        <Box as="label" htmlFor={`${id ? id : ''}_${itemId}`} width="100%" height="48px" cursor="pointer" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                            <Text fontSize="16px" fontWeight="500" color="Grey.2">{title}</Text>
                                            <Checkbox 
                                                onChange={() => selectValue(itemValue)} 
                                                isChecked={initialValue === itemValue}
                                                id={`${id ? id : ''}_${itemId}`}
                                                value={itemValue} 
                                                size="lg" 
                                                rounded="4px" 
                                                _checked={{ "& .chakra-checkbox__control": { background: "Green.1", borderRadius: "4px", borderColor: "Green.1" } }}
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