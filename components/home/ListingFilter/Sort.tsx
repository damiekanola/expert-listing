import { Box, Center, Icon, List, ListItem, Popover, PopoverCloseButton, PopoverContent, PopoverTrigger, Radio, Text, useDisclosure, VStack } from "@chakra-ui/react";
import React, { useMemo } from "react";
import { LiaAngleDownSolid } from "react-icons/lia";


const SORT_OPTIONS = [
    {
        title: "Recommeded for you",
        inputId: "recommended-for-you-radio-input",
        value: "",
    },
    {
        title: "Price (High to Low)",
        inputId: "price-high-to-low-radio-input",
        value: "price_high_to_low"
    },
    {
        title: "Price (Low to High)",
        inputId: "price-low-to-high-radio-input",
        value: "price_low_to_high"
    },
    {
        title: "Newest Properties",
        inputId: "new-properties-radio-input",
        value: "newest"
    }
];

interface SortProps {
    id?: string;
    selectSort: (value: string) => void;
    value: string;
    submitFilters: () => void;
}

export default function Sort({ id, selectSort, value, submitFilters }: SortProps) {
    const {onOpen, onClose, isOpen} = useDisclosure();
    const firstFieldRef = React.useRef(null);

    const sortValue = useMemo(() => SORT_OPTIONS.find((sortOption) => sortOption.value === value) || SORT_OPTIONS[0], [value]);

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        selectSort(event.target.value);
        submitFilters();
    }

    return (
        <Popover
            isOpen={isOpen}
            initialFocusRef={firstFieldRef}
            onOpen={onOpen}
            onClose={onClose}
            closeOnBlur={true}
            placement="bottom-end"
        >
          <PopoverTrigger>
            <Center 
                cursor="pointer"
                fontSize="16px" 
                fontWeight="500" 
                px={{ xl: "10px", base: "0" }} 
                gap={{ xl: "4px", base: "8px" }} 
                height={{ xl: "24px", base: "36px" }} 
                width="fit-content"
                lineHeight="140%"
            >
                <Text display={{ xl: "block", base: "none" }} color="Grey.2" whiteSpace="nowrap">Sort:</Text>
                <Text fontSize="16px" whiteSpace="nowrap" color="Green.2">{sortValue?.title || "Recommended for you"}</Text>
                <Icon display={{ xl: "none", base: "block" }} as={LiaAngleDownSolid} color="Green.2" size={14} width="14px" />
            </Center>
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
            <Box width={{ xl: "270px", base: "100%" }} maxWidth="270px">
                <VStack rounded="24px" overflow="hidden" bg="background.2" border="1px solid" borderColor="border_color.1" boxShadow="0 4px 6px -2px rgba(0, 0, 0, 0.05)">
                    <List display="flex" flexDirection="column" gap="0" width="100%">
                        {
                            SORT_OPTIONS.map((sortOption) => (
                                <ListItem key={sortOption.title} width="100%">
                                    <PopoverCloseButton 
                                        variant="unstyled" 
                                        position="relative" 
                                        top="0" 
                                        left="0" 
                                        m="0" 
                                        as="label" 
                                        htmlFor={id ? `${id}_${sortOption.inputId}` : sortOption.inputId} 
                                        width="100%" 
                                        rounded="none" 
                                        height="48px" 
                                        px="16px" 
                                        py="8px" 
                                        _hover={{ bg: "background.1" }} 
                                        display="flex" 
                                        gap="20px" 
                                        alignItems="center" 
                                        justifyContent="space-between"
                                    >
                                        <Text fontSize="16px" fontWeight="500" color="Grey.2">{sortOption.title}</Text>
                                        <Radio 
                                            size="md"
                                            id={id ? `${id}_${sortOption.inputId}` : sortOption.inputId}
                                            value={sortOption.value}
                                            onChange={handleChange}
                                            isChecked={sortOption?.value === value}
                                            opacity="0"
                                            borderWidth="4px"
                                            _checked={{ 
                                                opacity: "1",
                                                borderColor: 'brand_color',
                                            }}
                                        />
                                    </PopoverCloseButton>
                                </ListItem>
                            ))
                        }
                    </List>
                </VStack>
            </Box>
          </PopoverContent>
        </Popover>
    );
}