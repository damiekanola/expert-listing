import { Box, Button, Center, Checkbox, HStack, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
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
    value: string[];
    selectListingType: (value: string[]) => void;
    setHandlePopoverClose?: React.Dispatch<React.SetStateAction<() => void>>;
    setHandleSubmit?: (key: string, callback: () => void) => void;
    isMobileFilter?: boolean;
};

const MotionBox = motion.create(Box);

export default function ListingTypeFilter({ value, selectListingType }: ListingTypeFilterProps) {
    const listingDetail =  FILTERS
        .filter((filter) => filter.value && value.includes(filter.value))
        .map(({ title }) =>  title)
        .join(", ") || 
            "All";

    const handleClose = () => {};
    const [handlePopoverClose, setHandlePopoverClose] = useState(() => handleClose);

    return (
        <FilterInput
            isDisabled
            handleOpen={handlePopoverClose}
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
            <ListingTypeFilterForm value={value} selectListingType={selectListingType} setHandlePopoverClose={setHandlePopoverClose} />
        </FilterInput>
    )
};

export function ListingTypeFilterForm({ value, isMobileFilter, selectListingType, setHandlePopoverClose, setHandleSubmit }: ListingTypeFilterProps) {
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
        selectListingType(initialValues);
    };
    const revert = () => {
        setInitialValues(value);
    };

    useEffect(() => {
        if (setHandlePopoverClose) setHandlePopoverClose(revert);
    }, []);
    useEffect(() => {
        if (setHandleSubmit) setHandleSubmit('listing_type', () => selectListingType(initialValues));
    }, [setHandleSubmit, initialValues])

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