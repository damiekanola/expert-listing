import { Center, HStack, Input, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { DocumentIcon } from "../assets";
import { IoIosCloseCircle } from "react-icons/io";


interface Props {
    id: string;
    name: string; 
    placeholder?: string;
    removeFile: () => void; 
    onBlur: React.FocusEventHandler<HTMLInputElement>;
    handleFile: (file: File, base64File?: string) => void; 
    handleError: (errorMessage?: string) => void;
    file?: File | null;
    isConvertingToBase64?: boolean;
    accept?: string;
    maxFileSize?: number; // File size in Bytes
    isShowingProgress?: boolean;
    progress?: number;
    isInvalid?: boolean;
};

export default function FileInput({ id, name, file, placeholder, onBlur, removeFile, handleFile, handleError, accept, isConvertingToBase64, isInvalid, isShowingProgress: isShowingParentProgress, progress: parentProgress }: Props) {
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
        try {
            setProgress(0);
            setIsUploading(true);

            if (!event.target?.files?.[0]) {
                setIsUploading(false);
                return;
            };

            const inputFile = event.target.files[0];

            await validateFile(inputFile);

            const fileReader = new FileReader();

            fileReader.addEventListener('progress', (e) => {
                if (e.lengthComputable) {
                    const percentLoaded = (e.loaded / e.total) * 100;
                    setProgress(percentLoaded);
                }
            });
            fileReader.addEventListener('load', () => {
                const base64File = isConvertingToBase64 && fileReader.result ?
                    String(fileReader.result) :
                    undefined;
                setProgress(0)
                setIsUploading(false);
                handleFile(inputFile, base64File);
            });
        
            fileReader.readAsDataURL(inputFile);
        } catch (error) {
            setProgress(0);
            setIsUploading(false);
            handleError((error as Error)?.message)
        };
    };

    useEffect(() => {
        if (isShowingParentProgress && typeof parentProgress == 'number') {
            setIsUploading(true);
            setProgress(parentProgress)
        } else {
            setIsUploading(false)
            setProgress(0);
        }
    }, [isShowingParentProgress, parentProgress])
    
    return (
            <HStack 
                position="relative"
                as="label"
                htmlFor={!file ? id : undefined}
                width="100%"
                p="16px" 
                bg="background.2" 
                justify="space-between" 
                align="center" 
                gap="24px"
                border="1px solid"
                borderColor={isInvalid ? "Red.9" : "border_color.1"}
                mt="-1px"
                zIndex={isInvalid ? 1 : undefined}
                cursor="pointer"
                _first={{
                    roundedTopLeft: "16px",
                    roundedTopRight: "16px"
                }}
                _last={{
                    roundedBottomLeft: "16px",
                    roundedBottomRight: "16px"
                }}
            >
                {<Input type="file" id={!file ? id : undefined} name={name} accept={accept} onBlur={onBlur} onChange={handleFileChange} display="none" />}
                <HStack align="center" gap="8px">
                    <DocumentIcon boxSize="24px" baseColor={isInvalid ? "Red.6" : "Green.2"} />
                    <Text fontSize="16px" fontWeight="500" lineHeight="24px" color={isInvalid ? "Red.6" : "#3F3F46"}>{file?.name ? file?.name : placeholder}</Text>
                </HStack>
                {
                    file && !isUploading ?
                        <Center onClick={removeFile} width="32px" height="32px" color="#F87171">
                            <IoIosCloseCircle size={26} />
                        </Center> :
                        <Center px="16px" height="34px" rounded="full" bg={isInvalid ? "Red.6" : "Green.1"} color="White" _hover={{ bg: isInvalid ? "Red.5" : "Green.2" }}>
                            <Text fontSize="14px" fontWeight="500" lineHeight="100%">{isUploading ? Math.round(progress) >= 100 ? "Uploaded!" : `${Math.round(progress)}%` : "Upload"}</Text>
                        </Center>
                }
            </HStack>
    )
};

export const validateFile = (file: File, options = { size: 10 * 1024 * 1024, mimeTypes: [] as string[] }) => new Promise((resolve, reject) => {
    try {
        if (file.size > options.size) throw new Error("File is too large");
        else if (options.mimeTypes.length && !options.mimeTypes.includes(file.type)) throw new Error("File type is invalid")
        else resolve(null);
    } catch (error) {
        reject(error);
    }
})