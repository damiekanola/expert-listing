
import { Button, ChakraProps, HStack, Input, List, ListItem, Popover, PopoverCloseButton, PopoverContent, PopoverTrigger, Text, useDisclosure, VStack } from "@chakra-ui/react";
import React, { useEffect, useRef, useState } from "react";
import { IoChevronDown } from "react-icons/io5";

interface Props extends ChakraProps { 
    id: string; 
    name: string;
    placeholder?: string;
    value: string; 
    isInvalid?: boolean;
    errorMessage?: string;
    onBlur: React.FocusEventHandler<HTMLInputElement>;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    optionsStyling?: ChakraProps;
    options: any[];
    handleClick: (...value: any) => void;
};

export default function SelectInput({ id, name, placeholder, value, options, isInvalid, errorMessage, handleClick, onBlur, onChange, ...wrapperStyling }: Props) {
    const [containerWidth, setContainerWidth] = useState(0);
    const inputRef = useRef<HTMLDivElement>(null);
    const { onOpen, onClose, isOpen } = useDisclosure();

    useEffect(() => {
        if (!inputRef.current) return;
        setContainerWidth(inputRef.current.offsetWidth);
    }, [inputRef, setContainerWidth]);

    return (
        <Popover placement="top" isOpen={isOpen && Boolean(options.length)} onOpen={onOpen} onClose={onClose}>
            <PopoverTrigger>
                <VStack width="100%" gap="6px">
                    <HStack ref={inputRef} width="100%" gap="0" border="1px solid" bg={isInvalid ? "Red.12" : "#FAFAFA"} borderColor={isInvalid ? "Red.9" : "border_color.1"} rounded="8px" overflow="hidden" {...wrapperStyling}>
                        <Input 
                            id={id} 
                            name={name} 
                            placeholder={placeholder} 
                            value={value} 
                            onBlur={onBlur}
                            onChange={onChange} 
                            bg="transparent" 
                            variant="unstyled" 
                            flex="1" 
                            height="55px" 
                            textAlign="inherit" 
                            px="12px" 
                            fontSize="16px"
                            color={isInvalid ? "Red.6" : "Grey.2"}
                            _placeholder={{ color: isInvalid ? "Red.7" : "Grey.20" }}
                            {...wrapperStyling} 
                        />
                        {
                            Boolean(options?.length) ?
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
                                </Button> :
                                null
                        }
                    </HStack>
                    {
                        isInvalid && errorMessage ?
                            <Text width="100%" fontSize="12px" fontWeight="500" lineHeight="120%" color="Red.6">{errorMessage}</Text> :
                            null
                    }
                </VStack>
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
                _focus={{ boxShadow: 'none', outline: 'none' }}
            >
                <List
                    width={`${containerWidth}px`}
                    overflowY="auto"
                    overflowX="hidden"
                    bg="background.2"
                    shadow="lg"
                    transition="0.3s ease-in-out"
                    zIndex={1}
                    boxShadow="md"
                    borderRadius="8px"
                    borderWidth="0.5px"
                    borderColor="border_color.1"
                >
                    {
                        options.map((option) => (
                            <ListItem
                                key={(option).place_id}
                                width="100%"
                                borderTop="1px solid"
                                borderColor="border_color.1"
                                _first={{ borderTop: "0" }}
                            >
                                <PopoverCloseButton
                                    position="relative"
                                    top="0"
                                    left="0"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="flex-start"
                                    variant="unstyled"
                                    p="8px 24px"
                                    width="100%"
                                    height="fit-content"
                                    minHeight="48px"
                                    maxHeight="max-content"
                                    color="Grey.2"
                                    rounded="none"
                                    _hover={{ bg: "background.1" }}
                                    onClick={() => {
                                        onClose();
                                        handleClick(option.description);
                                    }}
                                >
                                    <Text fontSize="13px" fontWeight="500" whiteSpace="wrap" textAlign="left">{option.description}</Text>
                                </PopoverCloseButton>
                            </ListItem>
                    ))}
                </List>
            </PopoverContent>
        </Popover>
    )
};