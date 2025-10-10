import { Center, HStack, Text, useToast } from "@chakra-ui/react";
import React, { useCallback, useEffect, useState } from "react";
import { DocumentIcon } from "../assets";
import { IoIosCheckmarkCircle, IoIosCloseCircle } from "react-icons/io";

import {useDropzone, FileRejection, DropzoneInputProps, DropzoneRootProps} from 'react-dropzone';

import axios, {AxiosProgressEvent} from 'axios';
import { BASE_URL, FileResult } from "@/app/api/auth";
import { changeDateFormat } from "@/utils/formatting/date";


export function DefaultFileInput({ isInvalid, placeholder, isUploading, uploadProgress, getRootProps, getInputProps}: DefaultFileStateProps) {
    return (
            <HStack 
                position="relative"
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
                {...getRootProps()}
            >
                <input {...getInputProps()} />
                <HStack align="center" gap="8px">
                    <DocumentIcon boxSize="24px" baseColor={isInvalid ? "Red.6" : "Green.1"} />
                    <Text fontSize="16px" fontWeight="500" lineHeight="24px" color={isInvalid ? "Red.6" : "#3F3F46"}>{placeholder}</Text>
                </HStack>
                <Center px="16px" height="34px" rounded="full" bg={isInvalid ? "Red.6" : "Green.1"} color="White" _hover={{ bg: isInvalid ? "Red.5" : "Green.1" }}>
                    <Text fontSize="14px" fontWeight="500" lineHeight="100%">{isUploading ? Math.round(uploadProgress) >= 100 ? "Uploaded!" : `${Math.round(uploadProgress)}%` : "Upload"}</Text>
                </Center>
            </HStack>
    )
};


export function SelectedFileInput({ files, isInvalid, isUploading, isUploaded, uploadProgress, removeFile }: SelectedFileStateProps) {
    const file = files[0];
    
    return (
        <HStack 
            position="relative"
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
            <HStack align="center" gap="8px">
                <DocumentIcon boxSize="24px" baseColor={isInvalid ? "Red.6" : "Green.1"} />
                <Text fontSize="16px" fontWeight="500" lineHeight="24px" color={isInvalid ? "Red.6" : "#3F3F46"}>{file.file.name}{`| ${formatFileSize(file.file.size)}`}</Text>
            </HStack>
            {
                isUploading ?
                    <Center px="16px" height="34px" rounded="full" bg={isInvalid ? "Red.6" : "Green.1"} color="White" _hover={{ bg: isInvalid ? "Red.5" : "Green.1" }}>
                        <Text fontSize="14px" fontWeight="500" lineHeight="100%">{`${Math.round(uploadProgress)}%`}</Text>
                    </Center> :
                    isUploaded ?
                        <Center width="32px" height="32px" color="Green.3">
                            <IoIosCheckmarkCircle size={26} />
                        </Center> :
                        <Center as="button" onClick={() => removeFile(file.id)} width="32px" height="32px" color="#F87171">
                            <IoIosCloseCircle size={26} />
                        </Center>
            }
        </HStack>
    );
};


const formatFileSize = (sizeInBytes: number): string => {
    if (sizeInBytes >= 1024 * 1024 * 1024) {
        return `${(sizeInBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
    } else if (sizeInBytes >= 1024 * 1024) {
        return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
    } else if (sizeInBytes >= 1024) {
        return `${(sizeInBytes / 1024).toFixed(2)} KB`;
    } else {
        return `${sizeInBytes} Bytes`;
    }
};

export interface CustomFile {
    id: string;
    preview?: string;
    link?: string;
    file: File;
    type: string;
    name: string;
    category: string;
    date: string;
}

export interface UploadedFileLink {
    id: string;
    link: string;
    type: string;
    name: string;
    category: string;
    date: string;
};

interface FileUploadComponentProps {
    isInvalid: boolean;
    uploadUrl?: string;
    placeholder: string;
    handleFileChange: (file: CustomFile[]) => void;
    handleFileError: (errorMessage: string) => void;
    onUploadFailed?: (errorMessage: string) => void;
    onUploadSuccess: (files: UploadedFileLink[]) => void;
    category: string;
    allowMultiple?: boolean;
    acceptedFileTypes?: string;
    maxFileSize?: number;
    renderDefaultState?: (props: DefaultFileStateProps) => JSX.Element;
    renderSelectedState?: (props: SelectedFileStateProps) => JSX.Element;
    defaultValue?: (CustomFile & UploadedFileLink)[];
    autoUpload?: boolean;
    parentIsUploading?: boolean;
    name?: string;
    fileSubtext?: string;
    maxFiles?: number;
    errorMessage?: string;
};

export interface DefaultFileStateProps {
    placeholder: string;
    isDragActive?: boolean;
    isInvalid: boolean;
    isUploading: boolean;
    uploadProgress: number;
    errorMessage?: string;
    open: () => void;
    getInputProps: (props?: DropzoneInputProps) => DropzoneInputProps;
    getRootProps: (props?: DropzoneRootProps) => DropzoneRootProps;
}

export interface SelectedFileStateProps {
    files: CustomFile[];
    uploadedLinks: UploadedFileLink[];
    isInvalid: boolean;
    isUploaded: boolean;
    isUploading: boolean;
    uploadProgress: number;
    errorMessage?: string;
    removeFile: (field: string) => void;
    openFileDialog: () => void;
    getInputProps: (props?: DropzoneInputProps) => DropzoneInputProps;
    getRootProps: (props?: DropzoneRootProps) => DropzoneRootProps;
};

export default function FileInput({
    isInvalid,
    errorMessage,
    placeholder,
    uploadUrl = `${BASE_URL}/storage/upload/`,
    handleFileChange,
    handleFileError,
    onUploadFailed,
    onUploadSuccess,
    category,
    allowMultiple = false,
    acceptedFileTypes = 'text/csv',
    maxFileSize = 104857600000, // 100MB
    renderDefaultState,
    renderSelectedState,
    defaultValue,
    autoUpload = false,
    parentIsUploading = false,
    name = 'file',
    maxFiles = 1,
}: FileUploadComponentProps) {

    const toast = useToast();
    const [selectedFiles, setSelectedFiles] = useState<CustomFile[]>(defaultValue || []);
    const [uploadedLinks, setUploadedLinks] = useState<UploadedFileLink[]>(defaultValue || []);
    const [isUploading, setIsUploading] = useState<boolean>(false);
    const [uploadProgress, setUploadProgress] = useState<number>(0);

    useEffect(() => {
        return () => {
            selectedFiles.forEach(file => {
                if (file.preview) {
                    URL.revokeObjectURL(file.preview);
                }
            });
        };
    }, [selectedFiles]);

    const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {
        setUploadedLinks([]);
        setUploadProgress(0);
        setIsUploading(false);

        if (fileRejections.length > 0) {
            fileRejections.forEach(({file, errors}) => {
                errors.forEach(err => {
                    toast({
                        title: 'Could not add file.',
                        description: `${file.name}: ${err.message}`,
                        status: 'error',
                        position: "top-right"
                    });

                    handleFileError(err.message);
                });
            });
        }

        if (acceptedFiles.length > 0) {
            const newFilesWithPreviews: CustomFile[] = acceptedFiles.map(file => {
                const id = `${file.name}-${file.size}-${Date.now()}`;
                let preview: string | undefined;

                if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
                    preview = URL.createObjectURL(file);
                }

                return {id, file, preview} as CustomFile;
            });

            if (!allowMultiple) {
                setSelectedFiles((prev) => {
                    prev.forEach((file) => file.preview && URL.revokeObjectURL(file.preview));
                    const newFiles = newFilesWithPreviews.slice(0, 1);
                    handleFileChange(newFiles)
                    return newFiles;
                });
            } else {
                setSelectedFiles((prevFiles) => {
                    const newFiles = [...prevFiles, ...newFilesWithPreviews];
                    handleFileChange(newFiles);
                    return newFiles;
                });
            }
        }
    }, [allowMultiple, toast, setSelectedFiles]);

    const {getRootProps, getInputProps, isDragActive, open} = useDropzone({
        onDrop,
        multiple: allowMultiple,
        maxFiles: maxFiles,
        maxSize: maxFileSize,
        accept: acceptedFileTypes ? 
            acceptedFileTypes
                .split(',')
                .reduce((acc, type) => {
                    acc[type.trim()] = [];
                    return acc;
                }, {} as {[key: string]: string[]}) : 
            undefined,
    });

    const uploadFiles = useCallback(async (): Promise<void> => {
        if (selectedFiles.length === 0) {
            toast({
                title: 'No files selected.',
                description: 'Please select files to upload.',
                status: 'warning',
                position: "top-right"
            });
            return;
        }

        setIsUploading(true);
        setUploadProgress(0);
        const uploadedLinksArray: UploadedFileLink[] = [];

        try {
            for (const selectedFile of selectedFiles) {
                if (!selectedFile?.link) {
                    const formData = new FormData();
                    formData.append(name, selectedFile.file, selectedFile.name);

                    const response = await axios.post<FileResult>(uploadUrl, formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data',
                        },
                        onUploadProgress: (progressEvent: AxiosProgressEvent) => {
                            const percentCompleted = Math.round(
                                (progressEvent.loaded * 100) / (progressEvent.total || 1)
                            );
                            setUploadProgress(percentCompleted);
                        },
                    });

                    const link = response.data.file_url;

                    if (link) {
                        uploadedLinksArray.push({
                            link,
                            type: selectedFile.file.type,
                            id: selectedFile.id,
                            name: selectedFile.file.name,
                            category,
                            date: changeDateFormat((new Date).toISOString(), 'yyyy-mm-dd'),
                        });
                    } else {
                        throw new Error('missing file url.');
                    }
                } else {
                    uploadedLinksArray.push(selectedFile as UploadedFileLink);
                }
            }

            setUploadedLinks(uploadedLinksArray);
            onUploadSuccess(uploadedLinksArray);
        } catch (error: any) {
            if (onUploadFailed) onUploadFailed((error.mesage));
            else toast({
                title: 'Upload failed.',
                description: error.response?.data?.message || error.message || 'An unknown error occurred.',
                status: 'error',
            });

            setUploadProgress(0);
            setSelectedFiles([]);
            setUploadedLinks([]);
        } finally {
            setIsUploading(false);
        }
    }, [selectedFiles, uploadUrl, name, onUploadSuccess, allowMultiple, toast]);

    useEffect(() => {
        if (parentIsUploading || (autoUpload && selectedFiles.length > 0 && !isUploading && uploadedLinks.length === 0)) {
            uploadFiles();
        }
    }, [parentIsUploading, autoUpload, selectedFiles, isUploading, uploadedLinks.length, uploadFiles]);

    const removeFile = useCallback((fileId: string) => {
        setSelectedFiles(prevFiles => {
            const fileToRemove = prevFiles.find(f => f.id === fileId);
            if (fileToRemove && fileToRemove.preview) {
                URL.revokeObjectURL(fileToRemove.preview);
            }
            const newFiles = prevFiles.filter(f => f.id !== fileId);
            handleFileChange(newFiles);
            return newFiles;
        });

        const newLinkArray = uploadedLinks.filter(link => link.id !== fileId);
            setUploadedLinks(newLinkArray);
            onUploadSuccess(newLinkArray);
    }, [uploadedLinks, onUploadSuccess, allowMultiple]);

  const isSelectedState = selectedFiles.length > 0;

    return (
        isSelectedState ? 
            renderSelectedState ? 
            renderSelectedState({
                errorMessage,
                files: selectedFiles,
                uploadedLinks,
                isUploading,
                isInvalid,
                uploadProgress,
                isUploaded: Math.round(uploadProgress) >= 100,
                removeFile,
                openFileDialog: open,
                getInputProps,
                getRootProps
            }) : 
                SelectedFileInput({
                    errorMessage,
                    files: selectedFiles,
                    uploadedLinks,
                    isUploading,
                    uploadProgress,
                    isInvalid,
                    isUploaded: Math.round(uploadProgress) >= 100,
                    removeFile,
                    openFileDialog: open,
                    getInputProps,
                    getRootProps
                }) : 
            renderDefaultState ? 
                renderDefaultState({
                    errorMessage,
                    placeholder,
                    isDragActive,
                    open,
                    getInputProps,
                    getRootProps,
                    isUploading,
                    uploadProgress,
                    isInvalid,
                }) :
                DefaultFileInput({
                    errorMessage,
                    placeholder,
                    isDragActive,
                    open,
                    getInputProps,
                    getRootProps,
                    isUploading,
                    uploadProgress,
                    isInvalid,
                })
    );

};