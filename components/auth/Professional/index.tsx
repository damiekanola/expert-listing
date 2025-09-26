import { Box, Center, Checkbox, Grid, GridItem, Heading, HStack, Modal, ModalBody, ModalContent, ModalHeader, Radio, Text, VStack } from "@chakra-ui/react";
import SignUpHeader from "../Header";
import InputField from "../InputField";
import { useState } from "react";
import { AssetProps } from "@/components/assets/types";
import { CraneIcon, UserIcon, UsersIcon } from "@/components/assets";
import { AuthOptions, ProceedButton } from "../User";


const INDUSTRY_OPTIONS = [
    {
        title: "Development Company",
        value: "development-company",
        id: "dev-company-radio-option",
        name: "industry",
        Icon: CraneIcon
    },
    {
        title: "Agent",
        value: "agent",
        id: "agent-radio-option",
        name: "industry",
        Icon: UserIcon
    },
    {
        title: "Brokerage Company",
        value: "brokerage-company",
        id: "brokerage-company-radio-opt",
        name: "industry",
        Icon: UsersIcon
    },
]

export default function ProfessionalSignUp({ handleScreen, isOpen, onClose }: { handleScreen: (scrn: string) => () => void; isOpen: boolean; onClose: () => void }) {

    const [values, setValues] = useState<{ firstName: string; lastName: string; email: string; industry: string; }>({ firstName: "", lastName: "", email: "", industry: "" });

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        const fieldName = event.target.name as keyof typeof values;
        setValues((prev) => ({ ...prev, [fieldName]: event.target.value }));
        console.log(event.target.value);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalContent p="0" m="0" w="100%" maxWidth="none" minHeight="100dvh" bg="background.2" border="none" outline="none" rounded="none">
                <ModalHeader p="0" m="0" position="sticky" top="0" zIndex="1">
                    <SignUpHeader closeModal={handleScreen("")} />
                </ModalHeader>
                <ModalBody width="100%" maxWidth="none" p={{ md: "63px 24px", base: "25px 24px 32px" }}>
                    <Box display="flex" flexDirection="column" gap="24px" width="100%" maxWidth={{ md: "500px", base: "none" }} mx="auto">
                        <HStack width="100%" minHeight="38px">
                            <Heading fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{`We'd love to know who you are`}</Heading>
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
                                <Grid gridTemplateColumns={{ md: "repeat(3, 1fr)", base: "repeat(2, 1fr)" }} gap="8px" width="100%">
                                    {
                                        INDUSTRY_OPTIONS.map((option) => (
                                            <IndustryRadio key={option.title} isSelected={values.industry === option.value} {...option} onChange={handleChange} />
                                        ))
                                    }
                                </Grid>
                            </VStack>
                        </VStack>
                        <VStack width="100%" gap="10px">
                            <HStack width="100%" gap="12px" align="flex-start">
                                <Center height="14px">
                                    <Checkbox size="md" />
                                </Center>
                                <Text flex="1" fontSize="14px" fontWeight="400" lineHeight="120%">I agree to the <Text as="span" fontWeight="600" color="Green.2">Terms of Service</Text> and <Text as="span" fontWeight="600" color="Green.2">Privacy Policy</Text> of Expert Listings.</Text>
                            </HStack>
                            <ProceedButton onClick={handleScreen(values.industry)} />
                            <AuthOptions />
                        </VStack>
                    </Box>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
};

function IndustryRadio ({ id, name, value, isSelected, title, Icon, onChange }: { id: string; name: string; value: string; isSelected: boolean; title: string; onChange: React.ChangeEventHandler<HTMLInputElement>; Icon: (props: AssetProps) => JSX.Element; }) {
    return (
        <GridItem colSpan={{ md: 1, base: value === "brokerage-company" ? 2 : 1 }} display="flex" justifyContent="stretch" alignItems="stretch" position="relative">
            <Radio isChecked={isSelected} className="peer" name={name} id={id} value={value} onChange={onChange} position="absolute" display="none" width="100%" height="100%" opacity="0" />
            <VStack 
                as="label" 
                align="center" 
                justify="center" 
                cursor="pointer"
                htmlFor={id} 
                flex="1"
                border="1px solid" 
                borderColor={isSelected ? "#DFF2ED" : "border_color.1"}
                bg={isSelected ? "#DFF2ED" : "background.2"}
                rounded="8px" 
                gap="8px" 
                p="12px 4px" 
                minHeight='88px'
                _hover={{ bg: "#DFF2ED", borderColor: "#DFF2ED" }} 
                _peerChecked={{ bg: "#DFF2ED", borderColor: "#DFF2ED" }}
            >
                <Icon boxSize="24px" width="24px" height="24px" baseColor="Green.2" />
                <Text fontSize="13px" fontWeight="500" lineHeight="120%" textAlign="center">{title}</Text>
            </VStack>
        </GridItem>
    )
}