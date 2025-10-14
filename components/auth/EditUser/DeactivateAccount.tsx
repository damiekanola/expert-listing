import { AuthScreenModalProps, AuthScreensProps } from "@/utils/types/general";
import { Box, Center, Checkbox, Heading, HStack, List, ListItem, Modal, ModalContent, ModalOverlay, Text, Textarea, useToast, VStack } from "@chakra-ui/react";
import React, { useContext, useEffect, useState } from "react";
import { ProceedButton } from "../User";
import { BsCircleFill } from "react-icons/bs";
import { object as YupObject, array as YupArray, string as YupString } from 'yup'
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { deactivateAccount } from "@/app/api/auth";
import { IoAlertCircleOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { UserContext } from "@/app/context";

const LIST = [
    "Once completed, your account will be immediately deactivated.",
    "You won't be able to access your saved homes, saved searches and published listings anymore.",
    "If you change your mind you can reactivate your account anytime by contacting Expert Listing’s support team."
];

const REASONS = [
    "Too many emails",
    "I have a duplicate account",
    "I am not getting any value",
    "I have a privacy concern",
    "Others"
]

export default function DeactivateAccount({ isOpen, onClose, globalScreen, handleGlobalScreen }: AuthScreenModalProps) {
    const router = useRouter();
    const toast = useToast();

    const { removeUserDetails } = useContext(UserContext);

    const [screen, setScreen] = useState("confirm");
    const [errorMessages, setErrorMessages] = useState<{ feedback?: string; }>({});
    const handleScreen = (scrn: string) => () => setScreen(scrn);

    const validationSchema = YupObject({
        reasons: YupArray()
            .of(YupString())
            .min(1, "Please select at least one reason"),
        feedback: YupString()
    });

    const formik = useFormik<{reasons: string[]; feedback: string }>({
        initialValues: {
            reasons: [],
            feedback: ""
        },
        validationSchema,
        validateOnMount: true,
        validateOnChange: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
                if (!formik.isValid) return;
                mutateDeactivateAccount(values)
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

    const { isPending, mutate: mutateDeactivateAccount } = useMutation({
        mutationFn: deactivateAccount,
        onSuccess: () => {
            formik.resetForm();
            onClose();
            removeUserDetails();
            router.push("/");

            toast({
                position: "top-right",
                title: "Account deactivated.",
                description: "We'll miss having you around.",
                status: 'success',
                duration: 4000,
                isClosable: true,
            });
        },
        onError: () => {
            toast({
                position: "top-right",
                title: "Something went wrong.",
                description: "Could not deactivate account",
                status: 'error',
                duration: 4000,
                isClosable: true,
            })
        }
    });

    const selectReason: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target?.value) return;
        const reasons = formik.values.reasons.includes(event.target.value) ? 
            formik.values.reasons.filter((val) => val !== event.target.value) :
            [...formik.values.reasons, event.target.value];
        formik.setFieldValue('reasons', reasons);
        formik.setFieldTouched('reasons', true);
    };

    const isLoading = isPending || formik.isSubmitting;

    useEffect(() => {
        setScreen("confirm");
    }, [globalScreen]);

    useEffect(() => {
        formik
            .validateForm()
            .then((result) => {
                setErrorMessages(result);
            })
    }, [formik.values])

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent p="0" m="0" w="100%" maxWidth={{ md: "488px", base: "none" }} height="fit-content" bg="transparent" border="none" outline="none" rounded="none">
                <VStack width="100%" gap="0" p="0" rounded="24px" bg="background.2">
                    <Box p="22px 24px" width="100%" borderBottom="1px solid" borderColor="border_color.1">
                        <Heading width="100%" fontSize="17px" fontWeight="700" lineHeight="100%" color="text.1">
                            {
                                screen === "confirm" ?
                                    "Deactivate my Account" :
                                    screen === "feedback" ?
                                        "Your Feedback Matters" :
                                        ""
                            }
                        </Heading>
                    </Box>
                    <VStack width="100%" gap="24px" p="20px 24px 32px">
                        {
                            screen === "confirm" ?
                                <ConfirmScreen 
                                    screen={screen} 
                                    selectScreen={handleScreen} 
                                    handleGlobalScreen={handleGlobalScreen} 
                                /> :
                                screen === "feedback" ?
                                    <FeedbackScreen 
                                        screen={screen} 
                                        selectScreen={handleScreen} 
                                        handleGlobalScreen={handleGlobalScreen} 
                                        submitForm={formik.submitForm} 
                                        reasons={formik.values.reasons}
                                        selectReason={selectReason}
                                        feedback={formik.values.feedback}
                                        feedbackErrorMessage={errorMessages.feedback}
                                        isFeedbackInvalid={Boolean(formik.touched.feedback && errorMessages.feedback)}
                                        isLoading={isLoading}
                                        isInvalid={!formik.isValid}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    /> :
                                    null
                        }
                    </VStack>
                </VStack>
            </ModalContent>
        </Modal>
    )
};


function ConfirmScreen({ selectScreen }: AuthScreensProps) {

    return (
        <VStack width="100%" gap="24px">
            <VStack width="100%" gap="24px">
                <Text width="100%" fontSize="15px" fontWeight="400" lineHeight="21px" color="Grey.19">
                    <Text>{"We’re sad to see you go, but we’ll try to make this easy as possible."}</Text>
                    <Box as="br" />
                    <Text display="flex" alignItems="flex-start" gap="6px" pl="6px">
                        <Center boxSize="21px" minWidth="21px">
                            <BsCircleFill size={6} width="6px" />
                        </Center>
                        <Text flex="1">{"Before you go, know these important details..."}</Text>
                    </Text>
                    <List width="100%">
                        {
                            LIST.map((text) => (
                                <ListItem key={text} pl="16px" display="flex" alignItems="flex-start" gap="6px">
                                    <Center boxSize="21px" minWidth="21px">
                                        <BsCircleFill size={6} width="6px" />
                                    </Center>
                                    <Text flex="1">{text}</Text>
                                </ListItem>
                            ))
                        }
                    </List>
                </Text>
                <Text width="100%" fontSize="13px" fontWeight="500" lineHeight="16px" textDecoration="underline" color="Green.2">Visit our Privacy Policy to learn more →</Text>
            </VStack>
            <ProceedButton onClick={selectScreen("feedback")} isLoading={false} isDisabled={false} buttonText="Continue" />
        </VStack>
    );
};

interface FeedbackScreenProps extends AuthScreensProps {
    submitForm: () => void;
    reasons: string[];
    selectReason: React.ChangeEventHandler<HTMLInputElement>;
    feedback: string;
    isFeedbackInvalid: boolean;
    onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
    onBlur: React.FocusEventHandler<HTMLTextAreaElement>;
    isLoading: boolean;
    isInvalid: boolean;
    feedbackErrorMessage?: string;
}

function FeedbackScreen({ reasons, feedback, feedbackErrorMessage, isFeedbackInvalid, isLoading, isInvalid, submitForm, selectReason, onChange, onBlur }: FeedbackScreenProps) {

    return (
        <VStack width="100%" gap="24px">
            <VStack width="100%" gap="12px">
                {
                    REASONS.map((reason) => (
                        <HStack key={reason} as="label" htmlFor={reason.replace(/[^a-z]/ig, "-")} width="100%" gap="12px" justify="flex-between" align="flex-start">
                            <HStack justify="flex-start" flex="1" minHeight="24px">
                                <Text fontSize="16px" fontWeight="400" letterSpacing="1%" color="Grey.19">{reason}</Text>
                            </HStack>
                            <Center boxSize="24px" height="24px" minWidth="24px">
                                <Checkbox onChange={selectReason} id={reason.replace(/[^a-z]/ig, "-")} value={reason} isChecked={reasons.includes(reason)} size="lg" />
                            </Center>
                        </HStack>
                    ))
                }
            </VStack>
            <VStack width="100%" gap="4px">
                <Text width="100%" fontSize="16px" fontWeight="500" lineHeight="24px" letterSpacing="0px" color="Grey.2">Anything else we should know</Text>
                <VStack width="100%" gap="6px">
                    <Textarea
                        name="feedback"
                        value={feedback}
                        onChange={onChange}
                        onBlur={onBlur}
                        variant="unstyled"
                        width="100%" 
                        height="151px"
                        p="20px 12px"
                        color="Grey.2"
                        borderRadius="8px"
                        border="1px solid"
                        borderColor="Grey.14"
                        bg="#FAFAFA"
                        resize="none"
                        placeholder='Your feedback...'
                        _placeholder={{ color: "Grey.20" }}
                    />
                    {
                        isFeedbackInvalid && feedbackErrorMessage ?
                            <HStack width="100%" gap="4px" color="Red.6">
                                <IoAlertCircleOutline size={16} width="16px" />
                                <Text fontSize="12px" fontWeight="400" lineHeight="150%">{feedbackErrorMessage}</Text>
                            </HStack> :
                            null
                    }
                </VStack>
            </VStack>
            <ProceedButton onClick={submitForm} isLoading={isLoading} isDisabled={isInvalid} buttonText="Continue" />
        </VStack>
    );
};