import { FilterIcon } from "@/components/assets";
import { Center, HStack, Input } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";
import { IoCloseCircleOutline } from "react-icons/io5";



export default function MobileFilter() {

    return (
        <HStack display={{ xl: "none", base: "flex" }} bg="background.2" gap="8px" borderBottom="1px solid" borderColor="border_color.1" px="21px" py="13px">
            <HStack flex="1" gap="0" px="4px" height="44px" rounded="full" border="1px solid" borderColor="border_color.1" bg="background.1">
                <Input flex="1" placeholder="Lagos" fontSize="16px" px="16px" color="#1E1E1E" />
                <Center role="button" width="24px" height="24px" mr="12px" color="#343330">
                    <IoCloseCircleOutline size={20} />
                </Center>
                <Center role="button" width="36px" height="36px" rounded="full" bg="Green.2" color="White">
                    <BiSearch size={20} />
                </Center>
            </HStack>
            <Center role="button" width="42px" height="42px" rounded="full" border="1px solid" borderColor="border_color.1">
                <FilterIcon boxSize={"18px"} />
            </Center>
        </HStack>
    )
}