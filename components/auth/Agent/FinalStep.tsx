import { UserIcon } from "@/components/assets";
import { Box, Center, Flex, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import FileInput from "../FileInput";
import { useState } from "react";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";
import { Tips } from "../DevelopmentCompany/FinalStep";


type Document = {file: File; base64String?: string} | null;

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
                            <UserIcon boxSize="40px" baseColor="text.2" />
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
                        file={files.document?.file}
                        handleFile={selectFile('companyLogo')}
                        removeFile={removeFile('companyLogo')}
                    />
                </Box>
            </VStack>
            <ProceedButton onClick={handleGlobalScreen("")} />
        </VStack>
    )
};