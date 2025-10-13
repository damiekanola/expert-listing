import { AuthScreenModalProps } from "@/utils/types/general";
import { Box, Heading, Modal, ModalContent, ModalOverlay, useToast, VStack } from "@chakra-ui/react";
import { ProceedButton } from "../User";

import { string as YupString, object as YupObject } from "yup";
import { useFormik } from "formik";
import InputField from "../InputField";
import { updateProfile } from "@/app/api/auth";
import { useMutation } from "@tanstack/react-query";


export default function EditFullName({ isOpen, onClose, resetProfile }: AuthScreenModalProps) {
    const toast = useToast();

    const validationSchema = YupObject().shape({
        firstName: YupString().when('lastName', {
            is: (lastName: string) => !lastName || lastName.length === 0,
            then: (schema) => schema.required("First name is required")
        }),
        lastName: YupString().when('firstName', {
            is: (firstName: string) => !firstName || firstName.length === 0,
            then: (schema) => schema.required("Last name is required")
        }),
    }, [['firstName', 'lastName']]);
    const formik = useFormik({
        validationSchema,
        initialValues: {
            firstName: "",
            lastName: "",
        },
        validateOnMount: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
                if(!formik.isValid) return;
                const body: { first_name?: string; last_name?: string } = {};
                if (values.firstName) body.first_name = values.firstName;
                if (values.lastName) body.last_name = values.lastName;
        
                mutateChangeDisplayName(body)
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
            <ModalContent p="0" m="0" w="100%" maxWidth={{ md: "488px", base: "none" }} height="fit-content" bg="transparent" border="none" outline="none" rounded="none">
                <VStack width="100%" gap="0" p="0" rounded="24px" bg="background.2">
                    <Box p="22px 24px" width="100%" borderBottom="1px solid" borderColor="border_color.1">
                        <Heading width="100%" fontSize="17px" fontWeight="700" lineHeight="100%" color="text.1">Edit Name</Heading>
                    </Box>
                    <VStack width="100%" gap="24px" p="20px 24px 32px">
                        <VStack width="100%" gap="16px" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                            <InputField 
                                name="firstName" 
                                id="edit-input-first-name" 
                                inputType="text" 
                                placeholder="First Name" 
                                value={formik.values.firstName} 
                                onChange={formik.handleChange} 
                                inputStyling={{ onBlur: formik.handleBlur }}
                            />
                            <InputField 
                                name="lastName" 
                                id="edit-input-last-name" 
                                inputType="text" 
                                placeholder="Last Name" 
                                value={formik.values.lastName} 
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