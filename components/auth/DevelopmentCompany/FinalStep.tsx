import { LightbulbIcon, UserIcon } from "@/components/assets";
import { Box, Center, Flex, Heading, HStack, List, ListItem, Text, VStack } from "@chakra-ui/react";
import FileInput from "../FileInput";
import { useState } from "react";
import { ProceedButton } from "../User";
import { GoCheckCircleFill, GoXCircleFill } from "react-icons/go";
import { FaCircle } from "react-icons/fa6";
import { AuthScreensProps } from "@/utils/types/general";

type Document = {file: File; base64String?: string} | null;


const TIPS = [
    {
        title: "Use",
        Icon: GoCheckCircleFill,
        tips: [
            "Business Professional Attire", 
            "Friendly, confident expression",
            "Well-lit and clear image",
            "Direct eye contact"
        ]
    },
    {
        title: "Don't Use",
        Icon: GoXCircleFill,
        tips: [
            "Business Professional Attire", 
            "Friendly, confident expression",
            "Well-lit and clear image",
            "Direct eye contact"
        ]
    },
]

export default function FinalStep({ handleGlobalScreen }: AuthScreensProps) {
    const [files, setFiles] = useState<{ profilePic: Document; document: Document; companyLogo: Document }>({ profilePic: null, document: null, companyLogo: null });

    const removeFile = (field: string) => {
        return () => {
            setFiles((prev) => ({ ...prev, [field]: null }));
        }
    };
    const selectFile = (field: string) => {
        return (file: File, base64String?: string) => {
            setFiles((prev) => ({ ...prev, [field]: { file, base64String } }));
        }
    };

    return (
        <VStack width="100%" gap="24px">
            <VStack gap={{ md: "24px", base: "16px" }} width="100%" py="10px">
                <Heading width="100%" fontSize="25px" fontWeight="600" lineHeight="130%" color="text.1">{`Let’s Get to Know Your Business More`}</Heading>
                <Text width="100%" fontSize="14px" fontWeight="400" lineHeight="140%" color="Grey.20">Upload your business documents to verify your company and build trust with potential clients.</Text>
            </VStack>
            <VStack gap="20px" width="100%">
                <HStack width="100%" align="center" justify="space-between" gap="24px">
                    <Flex align="center" gap="10px">
                        <Center width="90px" height="90px" border="2px solid" borderColor="border_color.1" rounded="full">
                            <UserIcon boxSize="40px" baseColor="Grey.1" />
                        </Center>
                        <Center height="48px" rounded="full" border="1px solid" borderColor="border_color.1" px="20px">
                            <Text fontSize="16px" fontWeight="500" lineHeight="24px">Upload Photo</Text>
                        </Center>
                    </Flex>
                    <Tips />
                </HStack>
                <Box width="100%">
                    <FileInput
                        isConvertingToBase64
                        id="cac-document-file"
                        name="document"
                        placeholder="CAC Document"
                        file={files.document?.file}
                        handleFile={selectFile('document')}
                        removeFile={removeFile('document')}
                    />
                    <FileInput
                        isConvertingToBase64
                        id="company-logo-file"
                        name="companyLogo"
                        placeholder="Company Logo"
                        file={files.companyLogo?.file}
                        handleFile={selectFile('companyLogo')}
                        removeFile={removeFile('companyLogo')}
                    />
                </Box>
            </VStack>
            <ProceedButton onClick={handleGlobalScreen("")} />
        </VStack>
    )
};

export function Tips() {

    return (
        <Box position="relative">
            <Center className="peer" gap="4px" as="button">
                <LightbulbIcon boxSize="20px" baseColor="Green.2" />
                <Text fontSize="16px" fontWeight="500" lineHeight="100%" color="Green.2" textDecoration="underline">Profile Tips</Text>
            </Center>
            <Box 
                position="absolute"
                zIndex="1"
                display="block"
                top={{ lg: "50%", base: "calc(100% + 8px)" }}
                left={{ lg: "calc(100% + 16px)", base: "auto" }}
                right={{ lg: "auto", md: "calc(100% + 16px)", base: "0" }}
                transform={{ lg: "translateY(-50%)" }}
                boxShadow="none"
                dropShadow="none"
                width={{ sm: "388px", base: "280px" }}
                bg="background.2"
                border="1px solid"
                borderColor="border_color.1"
                rounded="21.5px"
                transition="0.3s"
                opacity="0"
                _peerHover={{ opacity: "1" }}
                _peerFocus={{ opacity: "1" }}
            >
                <Text width="100%" fontSize="17.07px" fontWeight="600" lineHeight="100%" p="20px" borderBottom="1px solid" borderColor="border_color.1">What makes a good profile picture</Text>
                <VStack width="100%" p="20px" gap="28px">
                    {
                        TIPS.map(({ title, Icon, tips }) => (
                            <VStack key={title} width="100%" gap="8px">
                                <HStack width="100%" gap="6px">
                                    <Center width="24px" height="24px" color="Green.2"><Icon size={20} /></Center>
                                    <Text fontSize="20px" fontWeight="500" color="Grey.2">{title}</Text>
                                </HStack>
                                <List width="100%">
                                    {
                                        tips.map((tip) => (
                                            <ListItem key={tip} width="100%" display="flex" alignItems="center" justifyContent="flex-start" gap="6px" color="Grey.19">
                                                <Center width="24px"><FaCircle size={6} width="6px" /></Center>
                                                <Text fontSize="15px" fontWeight="400" lineHeight="21px">{tip}</Text>
                                            </ListItem>
                                        ))
                                    }
                                </List>
                            </VStack>
                        ))
                    }
                    <Text width="100%" fontSize="13px" fontWeight="500" lineHeight="24px" textDecoration="underline" color="Green.2">See more profile building tips →</Text>
                </VStack>
            </Box>
        </Box>
    )
}