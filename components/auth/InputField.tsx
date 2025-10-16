import { Button, ChakraProps, HStack, Icon, Input, InputProps, Text, VStack } from "@chakra-ui/react";
import { IoAlertCircleOutline } from "react-icons/io5";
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
    containerStyling?: ChakraProps;
    inputStyling?: InputProps;
    isInvalid?: boolean;
    errorMessage?: string;
}

export default function InputField({ id, name, placeholder, inputType, value, onChange, onKeyDown, isPassword, isInvalid, errorMessage, isShowingPassword, showPassword, hidePassword, inputStyling = {}, containerStyling = {}, ...wrapperStyling }: InputFieldProps) {
    return (
        <VStack gap="6px" width="100%" {...containerStyling}>
            <HStack width="100%" gap="0" border="1px solid" bg={isInvalid ? "Red.12" : "#FAFAFA"} borderColor={isInvalid ? "Red.9" : "border_color.1"} rounded="8px" overflow="hidden" {...wrapperStyling}>
                <Input 
                    id={id} 
                    name={name} 
                    placeholder={placeholder} 
                    value={value} 
                    onChange={onChange} 
                    onKeyDown={onKeyDown}
                    type={inputType} 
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
            {
                isInvalid && errorMessage ?
                    <HStack width="100%" gap="4px" color="Red.6">
                        <IoAlertCircleOutline size={16} width="16px" />
                        <Text fontSize="12px" fontWeight="400" lineHeight="150%">{errorMessage}</Text>
                    </HStack> :
                    null
            }
        </VStack>
    )
};