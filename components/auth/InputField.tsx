import { Button, ChakraProps, HStack, Icon, Input, InputProps } from "@chakra-ui/react";
import { LuEye, LuEyeClosed } from "react-icons/lu";

interface InputFieldProps extends ChakraProps { 
    id: string; 
    name: string;
    placeholder?: string;
    inputType?: string;
    value: string; 
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
    isPassword?: boolean;
    isShowingPassword?: boolean;
    showPassword?: () => void;
    hidePassword?: () => void;
    inputStyling?: InputProps;
    isInvalid?: boolean;
}

export default function InputField({ id, name, placeholder, inputType, value, onChange, onKeyDown, isPassword, isInvalid, isShowingPassword, showPassword, hidePassword, inputStyling = {}, ...wrapperStyling }: InputFieldProps) {
    return (
        <HStack width="100%" gap="0" border="1px solid" bg={isInvalid ? "Red.11" : "#FAFAFA"} borderColor={isInvalid ? "Red.9" : "border_color.1"} rounded="8px" overflow="hidden" {...wrapperStyling}>
            <Input 
                id={id} 
                name={name} 
                placeholder={placeholder} 
                value={value} 
                onChange={onChange} 
                onKeyDown={onKeyDown}
                type={!isShowingPassword ? inputType : "text"} 
                bg="transparent" 
                variant="unstyled" 
                flex="1" 
                height="55px" 
                textAlign="inherit" 
                px="12px" 
                fontSize="16px"
                color={isInvalid ? "Red.1" : "Grey.2"}
                _placeholder={{ color: isInvalid ? "Red.5" : "Grey.20" }}
                {...inputStyling} 
            />
            {
                isPassword ?
                    <Button 
                        variant="unstyled" 
                        onClick={isShowingPassword ? hidePassword : showPassword} 
                        display="flex" alignItems="center" 
                        justifyContent="center" 
                        minWidth="none" 
                        mr="12px" 
                        width="20px" 
                        height="20px" 
                        color="#343330"
                    >
                        <Icon as={isShowingPassword ? LuEye : LuEyeClosed} boxSize="16px" size={16} />
                    </Button> :
                    null
            }
        </HStack>
    )
};