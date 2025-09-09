import { Box, Button, Center, Checkbox, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { PiBuilding } from "react-icons/pi";
import { FilterInput } from "./FilterInput";
import React, { useState } from "react";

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
]


export default function ListingTypeFilter({ value, selectListingTypes }: { value: string[], selectListingTypes: (value: string[]) => void }) {
    const [initialValues, setInitialValues] = useState<string[]>([]);
    const listingDetail =  FILTERS
        .filter((filter) => filter.value && value.includes(filter.value))
        .map(({ title }) =>  title)
        .join(", ") || 
        "All"

    const selectValue = (value: string) => {
        if (initialValues.includes(value)) setInitialValues((prev) => prev.filter((item) => item !== value));
        else setInitialValues((prev) => [...prev, value]);
    };
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        selectListingTypes(initialValues);
    };
    const revert = () => {
        setInitialValues(value);
    };

    return (
        <FilterInput
            isDisabled
            handleOpen={revert}
            Trigger={
                <Box position="relative" height="100%" flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height="100%" direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        <Text fontSize="13px" fontWeight="400" color="Grey.20" lineHeight="150%">Listing Type</Text>
                        <Button variant="unstyled" bg="transparent" display="flex" width="100%" height="24px" alignItems="center" justifyContent="center" gap={`8px`}>
                            <Center width="24px" color="text.2">
                                <PiBuilding size={24} width="24px" />
                            </Center>
                            <Box position="relative" flex="1">
                                <Box position="absolute" top="0" left="0" width="100%" height="100%" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text width="100%" isTruncated fontWeight="400" fontSize="19px" textAlign="left">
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
            <Box as="form" onSubmit={handleSubmit} width="375px">
                <VStack position="relative" justifyContent="flex-start" width="100%" rounded="24px" border="1px solid" borderColor="border_color.1" bg="background.2" boxShadow="0 4px 6px -2px rgba(0, 0, 0, 0.05)">
                    <VStack alignItems="flex-start" gap="16px" width="100%" padding='20px 16px'>
                        <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Listing Type</Text>
                        <List width="100%" display="flex" flexDirection="column" gap="8px">
                            {
                                FILTERS.map(({ id, title, value }) => (
                                    <ListItem key={id} width="100%" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                        <Box as="label" htmlFor={id} width="100%" height="48px" cursor="pointer" display="flex" alignItems="center" justifyContent="space-between" gap="24px">
                                            <Text fontSize="16px" fontWeight="500" color="Grey.2">{title}</Text>
                                            <Checkbox 
                                                onChange={() => selectValue(value)} 
                                                isChecked={initialValues?.includes(value)}
                                                id={id} 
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
                    </VStack>
                    <Box width="100%" padding="12px 16px">
                        <PopoverCloseButton variant="unstyled" type="submit" position="relative" left="0" top="0" width="100%" height="46px" display="flex" alignItems="center" justifyContent="center" bg="Green.2" color="#FFFFFF" rounded="full">
                            <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                        </PopoverCloseButton>
                    </Box>
                </VStack>
            </Box>
        </FilterInput>
    )
}