import { Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { AuthScreensProps } from "@/utils/types/general";
import { GoogleAndAppleAuth, ProceedButton } from ".";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";

export default function SignUp({ screen, selectScreen, handleGlobalScreen }: AuthScreensProps) {
    const [accessToken, setAccessToken] = useState("");

    const handleAccessToken = (value: string) => {
        setAccessToken(value);
    }

    const validationSchema = Yup.object({
        firstName: Yup.string().required("First name is required"),
        lastName: Yup.string().required("Last name is required"),
        email: Yup.string().email("Invalid email address").required("Email is required"),   
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            firstName: "",
            lastName: "",
            email: ""
        },
        validateOnMount: true,
        onSubmit: async (values) => {
              try {
                await formik.validateForm();
        
                if(!formik.isValid) return;

                const body = {
                  email: values.email,
                  first_name: values.firstName,
                  last_name: values.lastName,
                }
        
                await mutateAsync(body);
              } catch (error) {
                console.error("Form submission error:", error);
              }

        }
    });

    const { isPending, mutateAsync } = useMutation({
        mutationFn: registerUser,
        onSuccess: (result) => {
            localStorage.setItem("registrationEmail", result.email);
            localStorage.setItem("lastPage", screen);
            
            const navigateToOtp = selectScreen("otp");
            navigateToOtp();
        },
        onError: (err) => {
            console.error('Mutation error:', err.message);
        },
    });

    useEffect(() => {
        if (!accessToken) return;
        submitGoogleAccessToken(accessToken)
            .then((result) => {
                console.log(result);
                // formik.setValues({
                //     firstName: result.user.first_name,
                //     lastName: result.user.last_name,
                //     email: result.user.email
                // }).then(() => formik.submitForm());
            })
            .catch((error) => {
                console.error(error)
            });
    }, [accessToken])

    const isLoading = formik.isSubmitting || isPending;
    
    return (
        <VStack width="100%" pt={{ md: "32px", base: "25px" }} gap="24px">
            <VStack width="100%" gap="24px" pointerEvents={isLoading ? "none" : "auto"} opacity={isLoading ? 0.6 : 1}>
                <InputField 
                    name="firstName" 
                    id="sign-up-first-name" 
                    inputType="text" 
                    placeholder="First Name" 
                    value={formik.values.firstName} 
                    onChange={formik.handleChange} 
                />
                <InputField 
                    name="lastName" 
                    id="sign-up-last-name" 
                    inputType="text" 
                    placeholder="Last Name" 
                    value={formik.values.lastName} 
                    onChange={formik.handleChange} 
                />
                <InputField 
                    name="email" 
                    id="sign-up-email" 
                    inputType="email" 
                    placeholder="Email Address" 
                    value={formik.values.email} 
                    onChange={formik.handleChange} 
                />
            </VStack>
            <VStack width="100%" gap="10px">
                <ProceedButton onClick={formik.submitForm} isLoading={isLoading} isDisabled={!formik.isValid} />
                <VStack alignItems="flex-start" gap="16px" width="100%" py="6px" fontSize="14px" fontWeight="500" lineHeight="130%">
                    <Text color="Grey.20">
                        <Text as="span">Have an Expert Listing account? </Text>
                        <Text as="button" onClick={selectScreen("sign-in")} color="Green.2" textDecoration="underline">Sign In</Text>
                    </Text>
                    <Text as="button" onClick={handleGlobalScreen("professional")} color="Green.2" textDecoration="underline">I am a professional</Text>
                </VStack>
            </VStack>
            <GoogleAndAppleAuth handleAccessToken={handleAccessToken} />
        </VStack>
    );
};

type User = {first_name: string; last_name: string; email: string; };

const registerUser = (values: User) => new Promise<User>(async (resolve, reject) => {
    try {
        const url = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/register/"
        const response = await axios.post(url, values, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

type Result = {
    access: string;
    refresh: string;
    user: {
        id: string;
        email: string;
        first_name: string;
        last_name: string;
        phone_number: string;
        is_email_verified: boolean;
        is_phone_verified: boolean;
        two_factor_enabled: boolean;
        profile_image: string | null;
        date_of_birth: string | null;
        created_at: string;
        updated_at: string;
    }
}

const submitGoogleAccessToken = (token: string) => new Promise<Result>(async (resolve, reject) => {
    try {
        const response = await axios.post("https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/google/", { token }, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
})