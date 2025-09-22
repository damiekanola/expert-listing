import { Center, Checkbox, Flex, Heading, HStack, Modal, ModalBody, ModalContent, ModalHeader, Radio, Text, VStack } from "@chakra-ui/react";
import SignUpHeader from "../Header";
import InputField from "../InputField";
import { useState } from "react";
import { AssetProps } from "@/components/assets/types";
import { CraneIcon, UsersIcon } from "@/components/assets";
import { AuthOptions, ProceedButton } from "../User";


const INDUSTRY_OPTIONS = [
    {
        title: "Development Company",
        value: "dev-company",
        id: "dev-company-radio-option",
        name: "industry",
        Icon: CraneIcon
    },
    {
        title: "Agent",
        value: "agent",
        id: "agent-radio-option",
        name: "industry",
        Icon: UsersIcon
    },
    {
        title: "Brokerage Company",
        value: "brokerage-company",
        id: "brokerage-company-radio-option",
        name: "industry",
        Icon: CraneIcon
    },
]

export default function ProfessionalSignUp({ handleScreen, isOpen, onClose }: { handleScreen: (scrn: string) => () => void; isOpen: boolean; onClose: () => void }) {

    const [values, setValues] = useState<{ firstName: string; lastName: string; email: string; industry: string; }>({ firstName: "", lastName: "", email: "", industry: "" });

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        const fieldName = event.target.name as keyof typeof values;
        setValues((prev) => ({ ...prev, [fieldName]: event.target.value }));
    };

    const handleIndustryChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setValues((prev) => ({ ...prev, industry: event.target.value === prev.industry ? "" : event.target.value }));
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalContent p="0" m="0" w="100%" maxWidth="none" minHeight="100dvh" bg="background.2" border="none" outline="none" rounded="none">
                <ModalHeader p="0" m="0" position="sticky" top="0" zIndex="1">
                    <SignUpHeader closeModal={handleScreen("")} />
                </ModalHeader>
                <ModalBody width="100%" maxWidth="500px" mx="auto" py="63" display="flex" flexDirection="column" gap="24px">
                    <HStack width="100%" minHeight="38px">
                        <Heading fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">{`We'd love to know who you are`}</Heading>
                    </HStack>

                    <VStack gap="24px">
                        <InputField 
                            name="firstName" 
                            id="sign-up-first-name" 
                            inputType="text" 
                            placeholder="First Name" 
                            value={values.firstName} 
                            onChange={handleChange} 
                        />
                        <InputField 
                            name="lastName" 
                            id="sign-up-last-name" 
                            inputType="text" 
                            placeholder="Last Name" 
                            value={values.lastName} 
                            onChange={handleChange} 
                        />
                        <InputField 
                            name="email" 
                            id="sign-up-email" 
                            inputType="email" 
                            placeholder="Email Address" 
                            value={values.email} 
                            onChange={handleChange} 
                        />
                        <VStack width="100%" align="flex-start" gap="8px">
                            <Text fontSize="16px" fontWeight="500" lineHeight="140%" color="Grey.2">Select your industry</Text>
                            <HStack justify="stretch" gap="8px" width="100%" align="stretch">
                                {
                                    INDUSTRY_OPTIONS.map((option) => (
                                        <IndustryRadio key={option.title} selectedValue={values.industry} {...option} onChange={handleIndustryChange} />
                                    ))
                                }
                            </HStack>
                        </VStack>
                    </VStack>
                    <VStack width="100%" gap="10px">
                        <ProceedButton onClick={handleScreen("")} />
                        <HStack width="100%" gap="12px" align="flex-start">
                            <Center height="14px">
                                <Checkbox size="md" />
                            </Center>
                            <Text flex="1" fontSize="14px" fontWeight="400" lineHeight="120%">I agree to the <Text as="span" fontWeight="600" color="Green.2">Terms of Service</Text> and <Text as="span" fontWeight="600" color="Green.2">Privacy Policy</Text> of Expert Listings.</Text>
                        </HStack>
                        <AuthOptions />
                    </VStack>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
};

function IndustryRadio ({ id, name, value, selectedValue, title, Icon, onChange }: { id: string; name: string; value: string; selectedValue: string; title: string; onChange: React.ChangeEventHandler<HTMLInputElement>; Icon: (props: AssetProps) => JSX.Element; }) {
    return (
        <Flex flex="1" justify="stretch" align="stretch" position="relative">
            <Radio isChecked={value === selectedValue} className="peer" name={name} id={id} value={value} onChange={onChange} position="absolute" display="none" width="100%" height="100%" opacity="0" />
            <VStack 
                as="label" 
                align="center" 
                justify="center" 
                cursor="pointer"
                htmlFor={id} 
                flex="1"
                border="1px solid" 
                borderColor="border_color.1" 
                rounded="8px" 
                gap="8px" 
                p="12px 4px" 
                minHeight='88px'
                _hover={{ bg: "#DFF2ED", borderColor: "#DFF2ED" }} 
                _peerChecked={{ bg: "#DFF2ED", borderColor: "#DFF2ED" }}
            >
                <Icon boxSize="24px" baseColor="Green.2" />
                <Text fontSize="13px" fontWeight="500" lineHeight="120%" textAlign="center">{title}</Text>
            </VStack>
        </Flex>
    )
}