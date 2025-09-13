import { Center, HStack, Input } from "@chakra-ui/react";
import { BiSearch } from "react-icons/bi";



export function HomeMobileFilter() {

    return (
        <HStack w="full" h="46px" rounded="full" bg="background.2" px="8px">
            <Input flex="1" px="8px" fontSize="13px" fontWeight="400" name="address" border="none" outline="none" bg="transparent" _focus={{ outline: "noone" }} placeholder="Lagos" />
            <Center role="button" width="30px" height="30px" rounded="full" bg="brand_color" color="Grey.2">
                <BiSearch size={12} />
            </Center>
        </HStack>
    )
}