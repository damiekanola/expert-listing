import { ChakraProps, Heading, List, ListItem, Text, useToast, VStack } from "@chakra-ui/react";
import InputField from "./InputField";
import { useEffect, useMemo, useState } from "react";
import { FaCircle } from "react-icons/fa6";
import { AuthScreensProps } from "@/utils/types/general";
import { ProceedButton } from "./User";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { getAuthHeaders, getAuthVariable } from ".";


interface PasswordSetupProps extends AuthScreensProps {
    title?: string;
    containerStyling?: ChakraProps;
    isProfessional?: boolean;
    nextScreen: string;
};

export default function PasswordHandler({selectScreen, screen, nextScreen, title, isProfessional, containerStyling = {}}: PasswordSetupProps) {
    const toast = useToast();

    const isResettingPassword = useMemo(() => screen === "password-setup" && getAuthVariable("isResettingPassword", "boolean"), [screen]);
    const [validationErrors, setValidationErrors] = useState<string[]>([]);
    const [isShowingPassword, setIsShowingPassword] = useState(false);

    const showPassword = () => {
        setIsShowingPassword(true);
    };
    const hidePassword = () => {
        setIsShowingPassword(false);
    };

    const validationSchema = Yup.object({
        email: Yup.string()
            .email("Please use a valid email address")
            .required("An email address is required"),
        oldPassword: Yup.string()
            .nullable()
            .required("Password is required")
            .min(8, "At least 8 characters")
            .matches(/^(?=.*[a-zA-Z])(?=.*[0-9])/, "Mix of letters and numbers")
            .matches(/(?=.*[a-z])(?=.*[A-Z])/, "At least one lowercase letter and one uppercase letter")
            .matches(/[^a-zA-Z0-9]/, "At least one special character"),
        newPassword: Yup.string()
            .oneOf([Yup.ref('oldPassword')], 'Passwords must match')
            .required("Please confirm your password")
    });

    const formik = useFormik({
        validationSchema,
        initialValues: {
            email: "",
            oldPassword: "",
            newPassword: ""
        },
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();

                if(!formik.isValid) return;
                
                const body = { email: values.email, password1: values.oldPassword, password2: values.newPassword };
                mutateAsync(body);
            } catch (error) {
                console.error("Form submission error:", error);
            }
        }
    });

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setValidationErrors([]);

        const fieldName = event.target.name == "oldPassword" ? "oldPassword" : "newPassword";
        formik.setFieldValue(fieldName, event.target.value);
    };
    
    const { isPending, mutateAsync } = useMutation({
        mutationFn: setUpPassword,
        onSuccess: () => {
            const goToNextScreen = selectScreen(nextScreen);
            goToNextScreen();

            const title = isResettingPassword ? 
                "Password reset successful" : 
                "Password setup successful";
            const description = 
                isProfessional ?
                    "Just a few more steps and you're done" :
                    isResettingPassword ?
                        "You can now sign in with your new password." : 
                        "You can now sign in with your password.";

            toast({
                title,
                description,
                status: 'success',
                duration: 4000,
                isClosable: true,
            })
        },
        onError: () => {
            const description = isResettingPassword ? "Could not reset password" : "Could not set up password";

            toast({
                title: "Something went wrong.",
                description,
                status: 'error',
                duration: 4000,
                isClosable: true,
            })
        },
    });

    const isLoading = isPending || formik.isSubmitting;

    useEffect(() => {
        formik.resetForm();
        
        const email = getAuthVariable("registrationEmail");
        if (!email) return;
        formik.setFieldValue("email", email);
    }, [screen]);

    useEffect(() => {
        const oldPassword = formik.values.oldPassword;
        const newPassword = formik.values.newPassword;
        const email = formik.values.email;

        validationSchema
            .validate({ oldPassword, newPassword, email }, { abortEarly: false })
            .catch((error) => {
                if (Yup.ValidationError.isError(error)) {
                    const allErrorMessages = error.inner.map((err) => err.message);
                    setValidationErrors(allErrorMessages);
                }
            });
    }, [formik.values]);

    return (
        <VStack width="100%" gap="24px" pt={{ md: "32px", base: "24px" }} {...containerStyling}>
            {title ? <Heading width="100%" py="10px" fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{title}</Heading> : null}
            <VStack width="100%" gap="16px" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                <InputField 
                    id="create-password"
                    name="oldPassword"
                    inputType="password"
                    value={formik.values.oldPassword}
                    placeholder="Create Password"
                    onChange={handleChange}
                    isPassword
                    isShowingPassword={isShowingPassword}
                    showPassword={showPassword}
                    hidePassword={hidePassword}
                />
                <VStack width="100%" gap="10px">
                    <InputField 
                        id="confirm-password"
                        name="newPassword"
                        inputType="password"
                        value={formik.values.newPassword}
                        placeholder="Confirm Password"
                        onChange={handleChange}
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
                                        <ListItem  key={key} width="100%" display="flex" justifyContent="flex-start" alignItems="center" gap="8px" pl="8px" color="Grey.20">
                                            <FaCircle size={4} width="4px" />
                                            <Text flex="1" fontSize="12px" fontWeight="400" lineHeight="130%">{constraint}</Text>
                                        </ListItem>
                                    ))
                                }
                            </List> :
                            null
                    }
                </VStack>
            </VStack>
            <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} />
        </VStack>
    )
};

const setUpPassword = (values: { email: string; password1: string; password2: string; }) => new Promise<{ message: string }>(async (resolve, reject) => {
    try {
        const url = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/set-password/"
        const response = await axios.post(url, values, {
            headers: getAuthHeaders(),
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});