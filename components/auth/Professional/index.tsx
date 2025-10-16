import { Box, Center, Checkbox, Grid, GridItem, Heading, HStack, Modal, ModalBody, ModalContent, ModalHeader, Radio, Text, useToast, VStack } from "@chakra-ui/react";
import SignUpHeader from "../Header";
import InputField from "../InputField";
import { AssetProps } from "@/components/assets/types";
import { CraneIcon, IdentificationBadgeIcon, UsersIcon } from "@/components/assets";
import { ProceedButton } from "../User";

import * as Yup from "yup"
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { convertToBusinessAccount, createBusiness } from "@/app/api/auth";
import { AuthScreenModalProps } from "@/utils/types/general";


const INDUSTRY_OPTIONS = [
    {
        title: "Development Company",
        value: "development",
        id: "dev-company-radio-option",
        name: "industry",
        Icon: CraneIcon
    },
    {
        title: "Agent",
        value: "agent",
        id: "agent-radio-option",
        name: "industry",
        Icon: IdentificationBadgeIcon
    },
    {
        title: "Brokerage Company",
        value: "brokerage",
        id: "brokerage-company-radio-opt",
        name: "industry",
        Icon: UsersIcon
    },
]

export default function ProfessionalSignUp({ isEdittingProfessionalDetails, handleGlobalScreen, globalScreen, isOpen, onClose }: AuthScreenModalProps) {
    if (isEdittingProfessionalDetails) return <PartialSignUp handleGlobalScreen={handleGlobalScreen} onClose={onClose} isOpen={isOpen} globalScreen={globalScreen} />;
    else return <FullSignUp handleGlobalScreen={handleGlobalScreen} onClose={onClose} isOpen={isOpen} globalScreen={globalScreen} />;
};

function FullSignUp({ handleGlobalScreen, globalScreen, isOpen, onClose }: AuthScreenModalProps) {
    const toast = useToast();

    const validationSchema = Yup.object({
        firstName: Yup.string().required("First name is required"),
        lastName: Yup.string().required("Last name is required"),
        industry: Yup.string().required("Last name is required"),
        email: Yup.string().email("Invalid email address").required("Email is required"),   
        isTermsAgreed: Yup.boolean().oneOf([true], "You must accept the terms and conditions.")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            firstName: "",
            lastName: "",
            email: "",
            industry: "",
            isTermsAgreed: false
        },
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async (values) => {
              try {
                await formik.validateForm();

                if(!formik.isValid) return;

                const body = {
                  email: values.email,
                  first_name: values.firstName,
                  last_name: values.lastName,
                  user_type: "business_member",
                  business: {
                    industry: values.industry
                  }
                };

                mutateProfessionalRegistration(body);
              } catch (error) {
                console.error("Form submission error:", error);
              }

        }
    });

    const { isPending, mutate: mutateProfessionalRegistration } = useMutation({
        mutationFn: createBusiness,
        onSuccess: (result) => {
            localStorage.setItem("registrationEmail", result?.user?.email);
            localStorage.setItem("authAccessToken", result?.access);
            localStorage.setItem("authRefreshToken", result?.refresh);
            localStorage.setItem("emailShouldPersist", "true");

            const goToScreen = handleGlobalScreen(formik.values.industry);
            
            formik.resetForm();
            goToScreen();
        },
        onError: (err) => {
            const emailAlreadyExists = Boolean((err as unknown as any)?.response?.data?.email?.[0]);
            const title = emailAlreadyExists ?
                "Email already exists" :
                "Something went wrong";
            const description = emailAlreadyExists ?
                "This email address already has an account linked to it. Please use a different email address." :
                    (err as Error).message ?
                    (err as Error).message :
                "Your professional account could not be created. Please try again."
            toast({
                position: "top-right",
                title,
                description,
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        },
    });

    const isLoading = formik.isSubmitting || isPending;

    const [errorMessages, setErrorMessages] = useState<{ firstName?: string; lastName?: string; email?: string; industry?: string; isTermsAgreed?: string; }>({});
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);

    useEffect(() => {
        formik.resetForm();
    }, [globalScreen]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} closeOnEsc={false}>
            <ModalContent p="0" m="0" w="100%" maxWidth="none" minHeight="100dvh" bg="background.2" border="none" outline="none" rounded="none">
                <ModalHeader p="0" m="0" position="sticky" top="0" zIndex="1">
                    <SignUpHeader closeModal={handleGlobalScreen("")} />
                </ModalHeader>
                <ModalBody width="100%" maxWidth="none" p={{ md: "63px 24px", base: "25px 24px 32px" }}>
                    <Box display="flex" flexDirection="column" gap="24px" width="100%" maxWidth={{ md: "500px", base: "none" }} mx="auto">
                        <HStack width="100%" minHeight="38px">
                            <Heading fontSize={{ md: "25px", base: "24px" }} fontWeight="600" lineHeight="130%" color="text.1">{`We'd love to know who you are`}</Heading>
                        </HStack>
                        <VStack gap="24px" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                            <InputField 
                                name="firstName" 
                                id="sign-up-first-name" 
                                inputType="text" 
                                placeholder="First Name" 
                                value={formik.values.firstName} 
                                onChange={formik.handleChange} 
                                inputStyling={{ onBlur: formik.handleBlur }}
                                isInvalid={Boolean(formik.dirty && formik.touched.firstName && errorMessages.firstName)}
                                errorMessage={errorMessages.firstName}
                            />
                            <InputField 
                                name="lastName" 
                                id="sign-up-last-name" 
                                inputType="text" 
                                placeholder="Last Name" 
                                value={formik.values.lastName} 
                                onChange={formik.handleChange} 
                                inputStyling={{ onBlur: formik.handleBlur }}
                                isInvalid={Boolean(formik.dirty && formik.touched.lastName && errorMessages.lastName)}
                                errorMessage={errorMessages.lastName}
                            />
                            <InputField 
                                name="email" 
                                id="sign-up-email" 
                                inputType="email" 
                                placeholder="Email Address" 
                                value={formik.values.email} 
                                onChange={formik.handleChange} 
                                inputStyling={{ onBlur: formik.handleBlur }}
                                isInvalid={Boolean(formik.dirty && formik.touched.email && errorMessages.email)}
                                errorMessage={errorMessages.email}
                            />
                            <VStack width="100%" align="flex-start" gap="8px">
                                <Text fontSize="16px" fontWeight="500" lineHeight="140%" color="Grey.2">Select your industry</Text>
                                <Grid gridTemplateColumns={{ md: "repeat(3, 1fr)", base: "repeat(2, 1fr)" }} gap="8px" width="100%">
                                    {
                                        INDUSTRY_OPTIONS.map((option) => (
                                            <IndustryRadio key={option.title} isSelected={formik.values.industry === option.value} {...option} onChange={formik.handleChange} />
                                        ))
                                    }
                                </Grid>
                            </VStack>
                        </VStack>
                        <VStack width="100%" gap="10px">
                            <HStack width="100%" gap="12px" align="flex-start" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                                <Center height="16.8px">
                                    <Checkbox 
                                        id="professional-sign-up-consent" 
                                        name="termsAgreed" 
                                        size="md" 
                                        onBlur={formik.handleBlur}
                                        borderWidth="2px"
                                        onChange={() => formik.setFieldValue('isTermsAgreed', !formik.values.isTermsAgreed)} 
                                        isInvalid={Boolean(formik.dirty && formik.touched.isTermsAgreed && errorMessages.isTermsAgreed)}
                                        _invalid={{ borderColor: "Red.9", outlineColor: "Red.9" }}
                                    />
                                </Center>
                                <Box as="label" htmlFor="professional-sign-up-consent" minHeight="16.8px" flex="1" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text flex="1" fontSize="14px" fontWeight="400" lineHeight="120%">I agree to the <Text as="span" fontWeight="600" color="Green.1">Terms of Service</Text> and <Text as="span" fontWeight="600" color="Green.1">Privacy Policy</Text> of Expert Listings.</Text>
                                </Box>
                            </HStack>
                            <ProceedButton isLoading={isLoading} isDisabled={!formik.isValid} onClick={formik.submitForm} />
                        </VStack>
                    </Box>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
};

function PartialSignUp({ handleGlobalScreen, globalScreen, isOpen, onClose }: AuthScreenModalProps) {
    const toast = useToast();

    const validationSchema = Yup.object({
        industry: Yup.string().required("Last name is required"),
        isTermsAgreed: Yup.boolean().oneOf([true], "You must accept the terms and conditions.")
    });
    const formik = useFormik({
        validationSchema,
        initialValues: {
            industry: "",
            isTermsAgreed: false
        },
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async (values) => {
              try {
                await formik.validateForm();

                if(!formik.isValid) return;

                const body = {
                  user_type: "business_member",
                  business: {
                    industry: values.industry
                  }
                };

                mutateAsync(body);
              } catch (error) {
                console.error("Form submission error:", error);
              }

        }
    });

    const { isPending, mutateAsync } = useMutation({
        mutationFn: convertToBusinessAccount,
        onSuccess: () => {
            const goToScreen = handleGlobalScreen(formik.values.industry);
            
            formik.resetForm();
            goToScreen();
        },
        onError: (err) => {
            const emailAlreadyExists = Boolean((err as unknown as any)?.response?.data?.email?.[0]);
            const title = emailAlreadyExists ?
                "Email already exists" :
                "Something went wrong";
            const description = emailAlreadyExists ?
                "This email address already has an account linked to it. Please use a different email address." :
                    (err as Error).message ?
                    (err as Error).message :
                "Your professional account could not be created. Please try again."
            toast({
                position: "top-right",
                title,
                description,
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        },
    });

    const isLoading = formik.isSubmitting || isPending;

    const [errorMessages, setErrorMessages] = useState<{ firstName?: string; lastName?: string; email?: string; industry?: string; isTermsAgreed?: string; }>({});
    
    useEffect(() => {
        formik.validateForm()
            .then((result) => {
                setErrorMessages(result);
            });
    }, [formik.values]);

    useEffect(() => {
        formik.resetForm();
    }, [globalScreen]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} closeOnEsc={false}>
            <ModalContent p="0" m="0" w="100%" maxWidth="none" minHeight="100dvh" bg="background.2" border="none" outline="none" rounded="none">
                <ModalHeader p="0" m="0" position="sticky" top="0" zIndex="1">
                    <SignUpHeader closeModal={handleGlobalScreen("")} />
                </ModalHeader>
                <ModalBody width="100%" maxWidth="none" p={{ md: "108px 24px 63px", base: "25px 24px 32px" }}>
                    <Box display="flex" flexDirection="column" gap="24px" width="100%" maxWidth={{ md: "500px", base: "none" }} mx="auto">
                        <VStack width="100%" align="flex-start" gap="20px" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                            <Heading fontSize="25px" fontWeight="600" lineHeight="130%" letterSpacing="0%" color="text.1">Select Account Type</Heading>
                            <Grid gridTemplateColumns="repeat(2, 1fr)" gap="8px" width="100%">
                                {
                                    INDUSTRY_OPTIONS.map((option) => (
                                        option.value != "brokerage" ?
                                            <IndustryRadio key={option.title} isSelected={formik.values.industry === option.value} {...option} onChange={formik.handleChange} /> :
                                            null
                                    ))
                                }
                            </Grid>
                        </VStack>
                        <VStack width="100%" gap="10px">
                            <HStack width="100%" gap="12px" align="flex-start" pointerEvents={isLoading ? 'none' : 'auto'} opacity={isLoading ? 0.6 : 1}>
                                <Center height="16.8px">
                                    <Checkbox 
                                        id="professional-sign-up-consent" 
                                        name="termsAgreed" 
                                        size="md" 
                                        onBlur={formik.handleBlur}
                                        borderWidth="2px"
                                        onChange={() => formik.setFieldValue('isTermsAgreed', !formik.values.isTermsAgreed)} 
                                        isInvalid={Boolean(formik.dirty && formik.touched.isTermsAgreed && errorMessages.isTermsAgreed)}
                                        _invalid={{ borderColor: "Red.9", outlineColor: "Red.9" }}
                                    />
                                </Center>
                                <Box as="label" htmlFor="professional-sign-up-consent" minHeight="16.8px" flex="1" display="flex" alignItems="center" justifyContent="flex-start">
                                    <Text flex="1" fontSize="14px" fontWeight="400" lineHeight="120%">I agree to the <Text as="span" fontWeight="600" color="Green.1">Terms of Service</Text> and <Text as="span" fontWeight="600" color="Green.1">Privacy Policy</Text> of Expert Listings.</Text>
                                </Box>
                            </HStack>
                            <ProceedButton isLoading={isLoading} isDisabled={!formik.isValid} onClick={formik.submitForm} />
                        </VStack>
                    </Box>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
}

function IndustryRadio ({ id, name, value, isSelected, title, Icon, onChange }: { id: string; name: string; value: string; isSelected: boolean; title: string; onChange: React.ChangeEventHandler<HTMLInputElement>; Icon: (props: AssetProps) => JSX.Element; }) {
    return (
        <GridItem colSpan={{ md: 1, base: value === "brokerage" ? 2 : 1 }} display="flex" justifyContent="stretch" alignItems="stretch" position="relative">
            <Radio isChecked={isSelected} className="peer" name={name} id={id} value={value} onChange={onChange} position="absolute" display="none" width="100%" height="100%" opacity="0" />
            <VStack 
                as="label" 
                align="center" 
                justify="center" 
                cursor="pointer"
                htmlFor={id} 
                flex="1"
                border="1px solid" 
                borderColor={isSelected ? "#DFF2ED" : "border_color.1"}
                bg={isSelected ? "#DFF2ED" : "background.2"}
                rounded="8px" 
                gap="8px" 
                p="12px 4px"
                minHeight='88px'
                color={isSelected ? "Green.1" : "Grey.3"}
                _hover={{ bg: "#DFF2ED", borderColor: "#DFF2ED", color: "Green.1" }} 
                _peerChecked={{ bg: "#DFF2ED", borderColor: "#DFF2ED" }}
            >
                <Icon boxSize="24px" width="24px" height="24px" baseColor="Green.1" />
                <Text fontSize="13px" fontWeight="500" lineHeight="120%" textAlign="center">{title}</Text>
            </VStack>
        </GridItem>
    )
};