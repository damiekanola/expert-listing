import { AuthScreenModalProps } from "@/utils/types/general";
import { Center, List, ListItem, Modal, ModalContent, ModalOverlay, Text, useToast, VStack } from "@chakra-ui/react";
import { ProceedButton } from "../User";
import { changePassword } from "@/app/api/auth";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { ref as YupRef, object as YupObject, string as YupString, ValidationError as YupValidationError } from "yup";
import { useFormik } from "formik";
import InputField from "../InputField";
import { FaCircle } from "react-icons/fa";
import { Header } from ".";


export default function ChangePassword({ isOpen, onClose }: AuthScreenModalProps) {
    const toast = useToast();
    const [validationErrors, setValidationErrors] = useState<string[]>([]);
    const [isShowingPassword, setIsShowingPassword] = useState(false);

    const showPassword = () => {
        setIsShowingPassword(true);
    };
    const hidePassword = () => {
        setIsShowingPassword(false);
    };

    const validationSchema = YupObject({
        oldPassword: YupString()
            .required("Please provide your previous password"),
        newPassword: YupString()
            .required("New password is required")
            .min(8, "At least 8 characters")
            .matches(/^(?=.*[a-zA-Z])(?=.*[0-9])/, "New password must contain a mix of letters and numbers")
            .matches(/(?=.*[a-z])(?=.*[A-Z])/, "New password must contain at least one lowercase letter and one uppercase letter")
            .matches(/[^a-zA-Z0-9]/, "New password muts contain at least one special character")
            .notOneOf([YupRef('oldPassword')], 'New password can\'t has to be different from the old password'),
        confirmPassword: YupString()
            .oneOf([YupRef('newPassword')], 'New passwords must match')
            .required("Please confirm your new password")
    });

    const formik = useFormik({
        validationSchema,
        initialValues: {
            oldPassword: "",
            newPassword: "",
            confirmPassword: ""
        },
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();

                if(!formik.isValid) return;

                const body = {
                    old_password: values.oldPassword,
                    new_password: values.newPassword,
                    new_password_confirm: values.confirmPassword
                };

                mutatePasswordChange(body);
            } catch (error) {
                toast({
                    position: "top-right",
                    title: "Form submission error.",
                    description: (error as Error)?.message || "Your passwords could not be changed, please try again.",
                    status: 'error',
                    duration: 4000,
                    isClosable: true,
                })
            }
        }
    });

    const { isPending, mutate: mutatePasswordChange } = useMutation({
        mutationFn: changePassword,
        onSuccess: () => {
            formik.resetForm();

            toast({
                position: "top-right",
                title: "Password change successful!",
                description: "You can now sign in with your new password.",
                status: 'success',
                duration: 4000,
                isClosable: true,
            });
            onClose();
        },
        onError: (error) => {
            const isPasswordWrong = (error as any)?.response?.data?.old_password?.[0]?.includes('invalid');
            const title = isPasswordWrong ? "Incorrect Password" : "Something went wrong";
            const description = isPasswordWrong ? "Your old password is incorrect" : "Could not change password";

            toast({
                title,
                description,
                position: "top-right",
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        },
    });

    const isLoading = isPending || formik.isSubmitting;

    useEffect(() => {
        const oldPassword = formik.values.oldPassword;
        const newPassword = formik.values.newPassword;
        const confirmPassword = formik.values.confirmPassword;

        validationSchema
            .validate({ oldPassword, newPassword, confirmPassword }, { abortEarly: false })
            .catch((error) => {
                if (YupValidationError.isError(error)) {
                    const allErrorMessages = error.inner.map((err) => err.message);
                    setValidationErrors(allErrorMessages);
                }
            });
    }, [formik.values]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent p="0" m="0" w="100%" maxWidth={{ md: "488px", base: "none" }} height={{ md: "fit-content", base: "100dvh" }} bg={{ md: "transparent", base: "background.2" }} border="none" outline="none" rounded="none">
                <VStack width="100%" gap="0" p="0" rounded={{ md: "24px", base: "none" }} bg={{ md: "background.2", base: "transparent" }}>
                    <Header title="Change Password" closeModal={onClose} />
                    <VStack width="100%" gap="24px" p="20px 24px 32px">
                        <VStack width="100%" gap="16px" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                            <InputField
                                id="previous-password"
                                name="oldPassword"
                                inputType={isShowingPassword ? "text" : "password"}
                                value={formik.values.oldPassword}
                                placeholder="Old Password"
                                onChange={formik.handleChange}
                                isPassword
                                isShowingPassword={isShowingPassword}
                                showPassword={showPassword}
                                hidePassword={hidePassword}
                            />
                            <InputField
                                id="new-password"
                                name="newPassword"
                                inputType={isShowingPassword ? "text" : "password"}
                                value={formik.values.newPassword}
                                placeholder="New Password"
                                onChange={formik.handleChange}
                                isPassword
                                isShowingPassword={isShowingPassword}
                                showPassword={showPassword}
                                hidePassword={hidePassword}
                            />
                            <VStack width="100%" gap="10px">
                                <InputField 
                                    id="confirm-new-password"
                                    name="confirmPassword"
                                    inputType={isShowingPassword ? "text" : "password"}
                                    value={formik.values.confirmPassword}
                                    placeholder="Confirm Password"
                                    onChange={formik.handleChange}
                                    isPassword
                                    isShowingPassword={isShowingPassword}
                                    showPassword={showPassword}
                                    hidePassword={hidePassword}
                                />
                                {
                                    !formik.isValid ?
                                        <List display="flex" flexDirection="column" gap="10px" width="100%">
                                            {
                                                validationErrors.map((constraint, key) => (
                                                    <ListItem  key={key} width="100%" display="flex" justifyContent="flex-start" alignItems="flex-start" gap="8px" pl="8px" color="Grey.20">
                                                        <Center boxSize="15.6px">
                                                            <FaCircle size={4} width="4px" />
                                                        </Center>
                                                        <Text flex="1" fontSize="12px" fontWeight="400" lineHeight="130%">{constraint}</Text>
                                                    </ListItem>
                                                ))
                                            }
                                        </List> :
                                        null
                                }
                            </VStack>
                        </VStack>
                        <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} buttonText="Change Password" />
                    </VStack>
                </VStack>
            </ModalContent>
        </Modal>
    )
}