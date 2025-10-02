import { Center, HStack, Input, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { DocumentIcon } from "../assets";
import { IoIosCloseCircle } from "react-icons/io";


interface Props {
    id: string;
    name: string; 
    placeholder?: string;
    removeFile: () => void; 
    handleFile: (file: File, base64File?: string) => void; 
    file?: File | null;
    isConvertingToBase64?: boolean;
    accept?: string;
};

export default function FileInput({ id, name, file, placeholder, removeFile, handleFile, accept, isConvertingToBase64 }: Props) {
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
        try {
            setIsUploading(true)
            if (!event.target?.files?.[0]) return;
            let base64File: string | undefined;
            const inputFile = event.target.files[0];
            if (isConvertingToBase64) base64File = await convertFileToBase64(inputFile);
            handleFile(inputFile, base64File);
        } catch (error) {
            console.error(error);
        } finally {
            setIsUploading(false);
        }
    };
    
    return (
        <HStack 
            as="label"
            htmlFor={!file ? id : undefined}
            p="16px" 
            bg="background.2" 
            justify="space-between" 
            align="center" 
            gap="24px"
            border="1px solid"
            borderColor="border_color.1"
            cursor="pointer"
            _first={{
                borderBottomWidth: "0",
                roundedTopLeft: "16px",
                roundedTopRight: "16px"
            }}
            _last={{
                borderBottomWidth: "1px",
                roundedBottomLeft: "16px",
                roundedBottomRight: "16px"
            }}
        >
            {<Input type="file" id={!file ? id : undefined} name={name} accept={accept} onChange={handleFileChange} display="none" />}
            <HStack align="center" gap="8px">
                <DocumentIcon boxSize="24px" baseColor="Green.2" />
                <Text fontSize="16px" fontWeight="500" lineHeight="24px" color="#3F3F46">{file?.name ? file?.name : placeholder}</Text>
            </HStack>
            {
                file ?
                    <Center onClick={removeFile} width="32px" height="32px" color="#F87171">
                        <IoIosCloseCircle size={26} />
                    </Center> :
                    <Center px="16px" height="34px" rounded="full" bg="Green.2" color="White" _hover={{ bg: "Green.1" }}>
                        <Text fontSize="14px" fontWeight="500" lineHeight="100%">{isUploading ? "20%" : "Upload"}</Text>
                    </Center>
            }
        </HStack>
    )
};


const convertFileToBase64 = (file: File) => new Promise<string>(function (resolve, reject) {
    try {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = () => resolve(String(fileReader.result));
    } catch (error) {
        reject(error);
    }
})