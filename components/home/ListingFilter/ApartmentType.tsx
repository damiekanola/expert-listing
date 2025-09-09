import { PropertyTypeIcon } from "@/components/assets/home/filter";
import { Box, Button, Center, Checkbox, Image, List, ListItem, PopoverCloseButton, Stack, Text, VStack } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { FilterInput } from "./FilterInput";
import { useState } from "react";

const FILTERS = [
    {
        id: "house-label",
        title: "House",
        value: "house",
        imageSrc: "/images/icons/HouseLine.svg"
    },
    {
        id: "apartment-label",
        title: "Apartment",
        value: "apartment",
        imageSrc: "/images/icons/Warehouse.svg"
    },
    {
        id: "detached-label",
        title: "Detached",
        value: "terraces",
        imageSrc: "/images/icons/Buildings-2.svg"
    },
    {
        id: "land-label",
        title: "Land",
        value: "parcel_of_land",
        imageSrc: "/images/icons/MapPin.svg"
    },
];


export default function ApartmentTypeFilter({ value, selectApartmentTypes }: { value: string[], selectApartmentTypes: (value: string[]) => void }) {
    const [initialValues, setInitialValues] = useState<string[]>([]);
    const apartmentType = FILTERS.filter((filter) => value.includes(filter.value)).map(({ title }) =>  title).join(", ") || "Apartment";

    const selectValue = (value: string) => {
        if (initialValues.includes(value)) setInitialValues((prev) => prev.filter((item) => item !== value));
        else setInitialValues((prev) => [...prev, value]);
    };
    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        selectApartmentTypes(initialValues);
    };
    const revert = () => {
        setInitialValues(value);
    };

    return (
        <FilterInput
            handleOpen={revert}
            Trigger={
                <Box position="relative" height="100%" flex="1" display="flex" alignItems="center" justifyContent="center">
                    <Stack width="100%" height="100%" direction="column" gap="8px" alignItems="flex-start" justifyContent="center">
                        <Text fontSize="13px" fontWeight="400" color="Grey.20" lineHeight="150%">Property Type</Text>
                        <Button variant="unstyled" display="flex" width="100%" height="24px" alignItems="center" justifyContent="center" gap={`8px`}>
                            <PropertyTypeIcon boxSize="24px" color="text.2" />
                                <Box position="relative" flex="1">
                                    <Box position="absolute" top="0" left="0" width="100%" height="100%" display="flex" alignItems="center" justifyContent="flex-start">
                                        <Text display="block" width="100%" isTruncated fontWeight="400" fontSize="19px" textAlign="left">
                                            {apartmentType}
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
                <VStack position="relative" justifyContent="flex-start" gap="0" width="100%" rounded="24px" border="1px solid" borderColor="border_color.1" bg="background.2" boxShadow="0 4px 6px -2px rgba(0, 0, 0, 0.05)">
                    <VStack alignItems="flex-start" gap="16px" width="100%" padding='20px 16px'>
                        <Text fontSize="19px" fontWeight="600" lineHeight="130%" color="#1E1E1E">Property Type</Text>
                        <List width="100%" display="flex" flexDirection="row" gap="8px">
                            {
                                FILTERS.map(({ id, title, imageSrc, value }) => (
                                    <ListItem key={id} flex="1" position="relative">
                                        <Checkbox onChange={() => selectValue(value)} isChecked={initialValues.includes(value)} id={id} className="peer" value={value} position="absolute" width="100%" height="100%" display="block" opacity="0" />
                                        <Center
                                            as="label" 
                                            htmlFor={id} 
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
                                                bg: "background.1",
                                                borderColor: "Green.2"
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
                    <Box width="100%" padding="0 16px 12px">
                        <PopoverCloseButton variant="unstyled" type="submit" position="relative" left="0" top="0" width="100%" height="46px" display="flex" alignItems="center" justifyContent="center" bg="Green.2" color="#FFFFFF" rounded="full">
                            <Text fontSize="16px" fontWeight="500">Apply Filter</Text>
                        </PopoverCloseButton>
                    </Box>
                </VStack>
            </Box>
        </FilterInput>
    )
}