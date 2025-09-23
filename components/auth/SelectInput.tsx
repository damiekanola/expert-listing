
import { Button, ChakraProps, HStack, Input } from "@chakra-ui/react";
import { IoChevronDown } from "react-icons/io5";

interface Props extends ChakraProps { 
    id: string; 
    name: string;
    placeholder?: string;
    value: string; 
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    optionsStyling?: ChakraProps;
    options: {value: string; title: string}[];
    selectOption: (value: string) => void;
};

export default function SelectInput({ id, name, placeholder, value, onChange, ...wrapperStyling }: Props) {
    return (
        <HStack width="100%" gap="0" border="1px solid" bg="#FAFAFA" borderColor="border_color.1" rounded="8px" overflow="hidden" {...wrapperStyling}>
            <Input 
                id={id} 
                name={name} 
                placeholder={placeholder} 
                value={value} 
                onChange={onChange} 
                bg="transparent" 
                variant="unstyled" 
                flex="1" 
                height="55px" 
                textAlign="inherit" 
                px="12px" 
                fontSize="16px"
                color="Grey.2"
                _placeholder={{ color: "Grey.20" }}
                {...wrapperStyling} 
            />
            <Button 
                variant="unstyled" 
                display="flex" alignItems="center" 
                justifyContent="center" 
                minWidth="none" 
                mr="12px" 
                width="16px" 
                height="16px"
                color="#343330"
            >
                <IoChevronDown size={14} />
            </Button>
        </HStack>
    )
};