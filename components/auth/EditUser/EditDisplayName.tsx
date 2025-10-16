import { AuthScreenModalProps } from "@/utils/types/general";
import { Modal, ModalContent, ModalOverlay, useToast, VStack } from "@chakra-ui/react";
import { ProceedButton } from "../User";

import { string as YupString, object as YupObject } from "yup";
import { useFormik } from "formik";
import InputField from "../InputField";
import { useMutation } from "@tanstack/react-query";
import { updateProfile } from "@/app/api/auth";
import { Header } from ".";


export default function EditDisplayName({ isOpen, onClose, resetProfile }: AuthScreenModalProps) {
    const toast = useToast();

    const validationSchema = YupObject({
        displayName: YupString().required("Display name is required")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            displayName: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
        
                if(!formik.isValid) return;

                const body = {
                    display_name: values.displayName
                }
                
                mutateChangeDisplayName(body);
            } catch (error) {
                toast({
                    title: "Submission failed!",
                    description: (error as Error)?.message || "Could not submit form",
                    position: "top-right",
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                });
            }
        }
    });

    const { isPending, mutate: mutateChangeDisplayName } = useMutation({
        mutationFn: updateProfile,
        onSuccess: () => {
            onClose();
            
            toast({
                    title: "Name change success!",
                    description: "Your display name has been changed successfully",
                    position: "top-right",
                    status: 'success',
                    duration: 4000,
                    isClosable: true,
            });

            if (resetProfile) resetProfile();
        },
        onError: () => {
            toast({
                title: "Name change failed!",
                description: "Your display could not be changed, please try again.",
                position: "top-right",
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        }
    });

    const isLoading = formik.isSubmitting || isPending;

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent p="0" m="0" w="100%" maxWidth={{ md: "488px", base: "none" }} height={{ md: "fit-content", base: "100dvh" }} bg={{ md: "transparent", base: "background.2" }} border="none" outline="none" rounded="none">
                <VStack width="100%" gap="0" p="0" rounded={{ md: "24px", base: "none" }} bg={{ md: "background.2", base: "transparent" }}>
                    <Header closeModal={onClose} title="Edit Screen Name" />
                    <VStack width="100%" gap="24px" p="20px 24px 32px">
                        <VStack width="100%" gap="16px" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                            <InputField 
                                name="displayName" 
                                id="edit-input-screen-name" 
                                inputType="text" 
                                placeholder="Screen Name" 
                                value={formik.values.displayName} 
                                onChange={formik.handleChange} 
                                inputStyling={{ onBlur: formik.handleBlur }}
                            />
                        </VStack>
                        <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} buttonText="Apply" />
                    </VStack>
                </VStack>
            </ModalContent>
        </Modal>
    )
}