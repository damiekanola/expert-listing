import { BASE_URL } from "@/app/api/auth";
import { ExpertListingIcon, ExpertListingLogo, NairaIcon } from "@/components/assets";
import { LocationIcon } from "@/components/assets/home/filter";
import { BathsIcon, BedsIcon, PropertySizeIcon } from "@/components/assets/property/amenities";
import InputField from "@/components/auth/InputField";
import { ImageSliderAlt } from "@/components/gallery/ImageSlider";
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { formatToCurrency } from "@/utils/formatting/amount";
import { dateOrTimeAgo } from "@/utils/formatting/date";
import { PropertyType } from "@/utils/types/property";
import { Box, Button, Center, Image as ChakraImage, Checkbox, HStack, Input, Modal, ModalContent, ModalOverlay, Text, Textarea, useToast, VStack } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useFormik } from "formik";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaChevronDown } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { IoAlertCircleOutline } from "react-icons/io5";

import { string as YupString, number as YupNumber, boolean as YupBoolean, object as YupObject } from "yup";


export const PROPERTIES = [
    {
        id: 1,
        photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-2.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-3.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-4.jpg`],
        price: 5400000,
        single_unit: true,
        address: "Lekki Phase 1, Lagos",
        beds: "4",
        baths: "3",
        size: "500",
        payment_frequency: "month",
        created_at: "02/10/2025"
    },
    {
        id: 5,
        photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-2.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-3.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-4.jpg`],
        price: 5400000,
        single_unit: true,
        address: "Lekki Phase 1, Lagos",
        beds: "4",
        baths: "3",
        size: "500",
        payment_frequency: "month",
        created_at: "02/10/2025"
    },
    {
        id: 6,
        photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-2.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-3.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-4.jpg`],
        price: 5400000,
        single_unit: true,
        address: "Lekki Phase 1, Lagos",
        beds: "4",
        baths: "3",
        size: "500",
        payment_frequency: "month",
        created_at: "02/10/2025"
    },
    {
        id: 2,
        photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-2.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-3.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-4.jpg`],
        price: 5400000,
        single_unit: true,
        address: "Lekki Phase 1, Lagos",
        beds: "4",
        baths: "3",
        size: "500",
        payment_frequency: "month",
        created_at: "02/10/2025"
    },
    {
        id: 3,
        photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-2.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-3.jpg`, `${IMAGE_BUCKET_URL}/waitlist/building-image-4.jpg`],
        price: 5400000,
        single_unit: true,
        address: "Lekki Phase 1, Lagos",
        beds: "4",
        baths: "3",
        size: "500",
        payment_frequency: "month",
        created_at: "02/10/2025"
    },
    {
        id: 4,
        photos: [`${IMAGE_BUCKET_URL}/waitlist/building-image-1.jpg`],
        price: 5400000,
        single_unit: true,
        address: "Lekki Phase 1, Lagos",
        beds: "4",
        baths: "3",
        size: "500",
        payment_frequency: "month",
        created_at: "10/02/2025"
    },
] as PropertyType[];


export default function PropertyCard({ id, photos, price, address, beds, baths, size, payment_frequency, created_at }: PropertyType) {
    const selectionId = useMemo(() => `${id}_${Date.now()}`, [id]);

    const navigateToProperty: React.MouseEventHandler<HTMLDivElement> = (event) => {
        event.preventDefault();

        let isGoingToNavigate = true;
        
        const buttons = {
            nextButton: document.getElementById(`property_image_next_btn_${selectionId}`),
            prevButton: document.getElementById(`property_image_prev_btn_${selectionId}`),
            carouselButtons: document.getElementById(`${selectionId}_property_carousel_nav_buttons`),
        };

        for (const [key, element] of Object.entries(buttons)) {
            if (!element) continue;
            const buttonRect = element.getBoundingClientRect();
            const leftConstraint = event.clientX >= buttonRect.left && event.clientX <= (buttonRect.left + buttonRect.width);
            const rightConstraint = event.clientY >= buttonRect.top && event.clientY <= (buttonRect.top + buttonRect.height);

            if (!leftConstraint || !rightConstraint) continue;
            if (key === "phoneButton" || key === "whatsAppButton") window.open((element as HTMLButtonElement).value, "_blank");
            isGoingToNavigate = false;
            break;
        }

        if (isGoingToNavigate) location.href = `/waitinglist/property/${id}`;
    }

    return (
        <Box as="a" className="group" href={`/waitinglist/property/${id}`} onClick={navigateToProperty} display="block" flex="1" overflow="hidden" bg="background.2" border="1px solid" borderColor="border_color.1" rounded="15.12px">
            <Box position="relative" width="100%" height="260px">
                {
                    photos.length > 1 ?
                        <ImageSliderAlt property_id={selectionId} images={photos} width="100%" height="100%" flex="1" /> :
                        <Image src={photos[0]} alt="Property image" fill objectFit="cover" />
                }
                <Box position="absolute" top="0" left="0" width="100%" pointerEvents="none" bg="linear-gradient(#000000, transparent)" p="16px 12px 20px">
                    <Center width="fit-content" height="22px" rounded="full" px="8px" bg="rgba(0, 0, 0, 0.48)">
                        <Text fontSize="12px" fontWeight="500" lineHeight="150%" letterSpacing="2%" color="White">{dateOrTimeAgo(created_at)}</Text>
                    </Center>
                </Box>
            </Box>
            <VStack width="100%" p="16px" gap="12px">
                <VStack width="100%" gap="6px" align="flex-start">
                    <Text fontSize="22px" fontWeight="600" lineHeight="140%" letterSpacing="0%" color="Grey.2">
                        <Text as="span">{formatToCurrency({ amount: price })}</Text>
                        <Text as="span" fontSize="16px" fontWeight="400" color="Grey.19">
                            <Text as="span" display={{ md: "inline", base: "none" }}> per </Text>
                            <Text as="span" display={{ md: "none", base: "inline" }}>/</Text>
                            <Text as="span">{payment_frequency}</Text>
                        </Text>
                    </Text>
                    <HStack justify="flex-start" align="center" gap="8px">
                        <LocationIcon boxSize="12px" height="12px" width="12px" baseColor="Grey.20" />
                        <Text fontSize="12px" fontWeight="400" lineHeight="120%" color="Grey.20">{address}</Text>
                    </HStack>
                </VStack>
                <HStack width="100%" flexWrap="wrap" justify="flex-start" align="center" gap="6px">
                    {
                        [
                            {
                                value: beds,
                                metric: beds == '1' ? 'Bed' : 'Beds',
                                Icon: BedsIcon
                            }, 
                            {
                                value: baths,
                                metric: baths == '1' ? 'Bath' : 'Baths',
                                Icon: BathsIcon
                            },
                            {
                                value: size,
                                metric: 'Sqm',
                                Icon: PropertySizeIcon
                            }
                        ].map(({ value, metric, Icon }) => (
                            <HStack key={metric} height="28px" px="9.6px" border="1px solid" borderColor="border_color.1" rounded="6.43px">
                                <Icon boxSize="12.86px" width="12.86px" height="12.86px" baseColor="Grey.20" />
                                <Text fontSize="12px" fontWeight="400" lineHeight="150%" letterSpacing="2%" whiteSpace="nowrap" color="Grey.20">{value} {metric}</Text>
                            </HStack>
                        ))
                    }
                </HStack>
            </VStack>
        </Box>
    )
};

export function WaitingListHeader({ onOpen }: { onOpen: () => void }) {
    return (
        <>
            <Box as="header" width="100%" position="sticky" zIndex="2" top="0" left="0" display={{ md: "block", base: "none" }} px={{ xl: "80px", lg: "40px", md: "32px", base: "20px" }} bg="background.2" border="1px solid" borderColor="border_color.1">
                <HStack align="center" height="80px" justify="space-between" gap="40px" width="100%" maxWidth="1360px" mx="auto">
                    <Link href="/waitinglist"><ExpertListingLogo height="22.12px" width="auto" baseColor="Green.1" /></Link>
                    <Button onClick={onOpen} variant="unstyled" display="flex" alignItems="center" justifyContent="center" height="40px" px="18px" rounded="full" bg="Green.1" color="White">
                        <Text fontSize="16px" fontWeight="500" lineHeight="140%">Join Waitlist</Text>
                    </Button>
                </HStack>
            </Box>
            <MobileHeader />
        </>
    )
};

function MobileHeader() {

    return (
        <Box 
            width="100%" 
            position={"sticky"} 
            zIndex={2}
            top="0" 
            left="0" 
            display={{ md: 'none', base: 'block' }} 
            bg="background.2" 
            height="48px" 
        >
            <HStack 
                position="relative" 
                justify="space-between" 
                align="center" 
                gap="24px" 
                width="100%" 
                minHeight="48px" 
                bg="background.2" px={{ sm: "24px", base: "16px" }}
                _before={{ content: "''", position: "absolute", bottom: "0px", left: "0", width: "100%", height: "1px", bg: "border_color.1" }}
            >
                <Link href="/waitinglist"><ExpertListingLogo height="17px" baseColor="Green.1" /></Link>
            </HStack>
        </Box>
    )
};

export function OnboardingModal({ isOpen, onClose, passedEmail }: { isOpen: boolean; onClose: () => void; passedEmail?: string; }) {
    const toast = useToast();
    const [screen, setScreen] = useState("");

    const [errorMessages, setErrorMessages] = useState<{ email?: string; name?: string; countryCode?: string; phone?: string; reviewScore?: string; comment?: string; amount?: string; isTermsAgreed?: string }>({});
    
    const validationSchema = YupObject({
        email: YupString().email("Please provide a valid email address").required("Your email address is required"),
        name: YupString().required("Your name is required"),
        countryCode: YupString().required("Please provide your country code"),
        phone: YupString().min(10, "Phone numbers can't be less than 10 digits").max(16, "Phone numbers can't exceed 16 digits").required("Please provide a phone number"),
        reviewScore: YupString().min(0, "Reveiw score can't be less than 0").max(5, "Review score can't be more than 5").required("Please provide a review score"),
        comment: YupString(),
        amount: YupNumber().min(0, "Amount can't be below zero (0)").required("Plase input an amount"),
        isTermsAgreed: YupBoolean().oneOf([true], "You must accept the terms and conditions.").required("Please agree to terms and conditions")
    })

    const formik = useFormik({
        validationSchema,
        initialValues: {
            name: "",
            email: "",
            countryCode: "+234",
            phone: "",
            reviewScore: 0,
            comment: "",
            amount: 0,
            isTermsAgreed: false
        },
        validateOnMount: true,
        validateOnBlur: true,
        validateOnChange: true,
        onSubmit: async (values) => {
            try {
                await formik.validateForm();
                if (!formik.isValid) return;

                const body = {
                    email: values.email,
                    full_name: values.name,
                    country_code: values.countryCode,
                    phone_number: values.phone,
                    review_score: values.reviewScore,
                    comment: values.comment,
                    proposed_amount: values.amount.toFixed(2)
                };

                await mutateAsync(body);
            } catch (error) {
                const errorMessage = (error as Error).message || "Please try again";
                console.error(`Form submission error: ${errorMessage}`)
            }
        }
    });

    const { mutateAsync, isPending } = useMutation({
        mutationFn: addToWaitingList,
        onSuccess: () => {
            formik.resetForm();
            setScreen("success");
        },
        onError: (error) => {
            const emailAlreadyExists = Boolean((error as unknown as any)?.response?.data?.email?.length);
            
            if (emailAlreadyExists) setScreen("");

            const title = emailAlreadyExists ?
                "Email already exists" :
                "Something went wrong";
            const description = emailAlreadyExists ?
                "This email address already is already in the waiting list. Please use a different email address." :
                "Sorry, you could not be added to the waiting list. Please try again."
            toast({
                title,
                description,
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        }
    });

    const handleAmountChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        
        const numberValue = !isNaN(parseFloat(event.target.value.replace(/[^0-9.]/g, ''))) ? 
            parseFloat(event.target.value.replace(/[^0-9.]/g, '')) : 
            0;
        formik.setFieldValue('amount', Math.abs(numberValue));
        formik.setFieldTouched('amount', true);
    };

    const selectReviewScore = (score: number) => {
        formik.setFieldValue('reviewScore', score);
        formik.setFieldTouched('reviewScore', true);
    };

    useEffect(() => {
        formik
            .validateForm()
            .then((result) => {
                setErrorMessages(result);
            })
    }, [formik.values]);

    useEffect(() => {
        if (passedEmail) formik.setFieldValue('email', passedEmail);
    }, [passedEmail])

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent width="100%" maxWidth={{ md: "494px", base: "none" }} height={{ md: "fit-content", base: "100dvh" }} bg={{ md: "transparent", base: "background.2" }}>
                <Box display={{ md: "none", base: "block" }} width="100%" p="16px 24px" borderBottom="1px solid" borderColor="border_color.1">
                    <Center as="button" onClick={onClose} width="42px" height="42px" border="1px solid" borderColor="border_color.1" rounded="full" boxShadow="2px 3px 12px rgba(0, 0, 0, 0.08)" color="Grey.3">
                        <IoMdClose size={18} />
                    </Center>
                </Box>
                {
                    screen === "success" ?
                        <FormSubmissionSuccess onClose={onClose} /> :
                        screen === "add-review" ?
                            <AddReviewForm 
                                isFormInvalid={!formik.isValid}
                                isLoading={formik.isSubmitting || isPending}
                                reviewScore={formik.values.reviewScore}
                                comment={formik.values.comment}
                                amount={formik.values.amount}
                                errorMessages={errorMessages}
                                isReviewScoreInvalid={Boolean(formik.touched.reviewScore && errorMessages.reviewScore)}
                                isCommentInvalid={Boolean(formik.touched.comment && errorMessages.comment)}
                                isAmountInvalid={Boolean(formik.touched.amount && errorMessages.amount)}
                                handleBlur={formik.handleBlur}
                                handleChange={formik.handleChange}
                                handleReviewScoreChange={selectReviewScore}
                                handleAmountChange={handleAmountChange}
                                submitForm={formik.submitForm}
                            /> :
                            <FirstForm 
                                selectScreen={(scrn: string) => setScreen(scrn)}
                                isFormInvalid={Boolean(formik.errors.email || formik.errors.name || formik.errors.isTermsAgreed || formik.errors.phone)}
                                email={formik.values.email}
                                name={formik.values.name}
                                phone={formik.values.phone}
                                isTermsAgreed={formik.values.isTermsAgreed}
                                errorMessages={errorMessages}
                                isEmailInvalid={Boolean(formik.touched.email && errorMessages.email)}
                                isNameInvalid={Boolean(formik.touched.name && errorMessages.name)}
                                isPhoneInvalid={Boolean(formik.touched.phone && errorMessages.phone)}
                                isTermsAgreedInvalid={Boolean(formik.touched.isTermsAgreed && errorMessages.isTermsAgreed)}
                                handleBlur={formik.handleBlur}
                                handleChange={formik.handleChange}
                                toggleConsent={() => formik.setFieldValue('isTermsAgreed', !formik.values.isTermsAgreed)}
                            />
                }
            </ModalContent>
        </Modal>
    )
};


interface FirstFormProps {
    selectScreen: (scrn: string) => void;
    isFormInvalid: boolean;
    email: string;
    name: string;
    phone: string;
    handleChange: React.ChangeEventHandler<HTMLInputElement>;
    isTermsAgreed: boolean;
    toggleConsent: () => void;
    errorMessages: { name?: string; email?: string; phone?: string; isTermsAgreed?: string };
    isEmailInvalid: boolean;
    isNameInvalid: boolean;
    isPhoneInvalid: boolean;
    isTermsAgreedInvalid: boolean;
    handleBlur: React.FocusEventHandler<HTMLInputElement>;
};

function FirstForm({ selectScreen, isFormInvalid, isTermsAgreed, email, name, phone, errorMessages, isEmailInvalid, isNameInvalid, isPhoneInvalid, isTermsAgreedInvalid, handleBlur, handleChange, toggleConsent }: FirstFormProps) {
    return (
        <VStack width="100%" bg="background.2" border="1px solid" borderColor={{ md: "border_color.1", base: "background.1" }} py="32px" px={{ md: "32px", base: "24px" }} gap="32px" rounded={{ md: "24px", base: "none" }}>
            <VStack width="100%" gap="24px">
                <VStack align="flex-start" width="100%" gap="16px">
                    <ExpertListingIcon baseColor="Green.1" boxSize="40px" display={{ md: "block", base: "none" }} />
                    <Text textAlign="center" fontSize="23px" fontWeight="700" lineHeight="130%" letterSpacing="0%" color="Grey.2">Secure your place on the A-list.</Text>
                </VStack>
                <VStack width="100%" gap="16px">
                    <InputField
                        id="waiting-list-email"
                        height="51px"
                        name="email"
                        inputType="email"
                        value={email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        inputStyling={{ onBlur: handleBlur }}
                        isInvalid={isEmailInvalid}
                        errorMessage={errorMessages.email}
                    />
                    <InputField
                        id="waiting-list-name"
                        height="51px"
                        name="name"
                        inputType="text"
                        value={name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        inputStyling={{ onBlur: handleBlur }}
                        isInvalid={isNameInvalid}
                        errorMessage={errorMessages.name}
                    />
                    <VStack width="100%" gap="6px">
                        <HStack width="100%" gap="0" border="1px solid" borderColor={isPhoneInvalid ? "Red.9" : "border_color.1"} borderRadius="8px" overflow="hidden" bg={isPhoneInvalid ? "Red.12" : "#FAFAFA"}>
                            <Center height="51px" px="12px" gap="6px" width="fit-content" borderRight="1px solid" borderColor={isPhoneInvalid ? "Red.9" : "border_color.1"} rounded="none">
                                <Center gap="2px">
                                    <ChakraImage src="/images/nigerian-flag.jpg" alt="Nigerian flag" width="20px" height="15px" borderRadius="8px" />
                                    <Text fontSize="16px" fontWeight="16px" lineHeight="140%" color={isPhoneInvalid ? "Red.6" : "Grey.20"}>+234</Text>
                                </Center>
                                <Center width="18px" color={isPhoneInvalid ? "Red.6" : "Grey.20"}>
                                    <FaChevronDown size={12} />
                                </Center>
                            </Center>
                            <Input
                                name="phone"
                                type="tel"
                                value={phone}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Phone Number"
                                variant="unstyled" 
                                minWidth="none"
                                flex="1"
                                height="51px" 
                                border="none"
                                bg="transparent"
                                px="12px"
                                fontSize="16px"
                                fontWeight="400"
                                color={isPhoneInvalid ? "Red.6" : "Grey.2"}
                            />
                        </HStack>
                        {
                            isPhoneInvalid ?
                                <HStack width="100%" gap="4px" color="Red.6">
                                    <IoAlertCircleOutline size={16} width="16px" />
                                    <Text fontSize="12px" fontWeight="400" lineHeight="150%">{errorMessages.phone}</Text>
                                </HStack> :
                                null
                        }
                    </VStack>
                </VStack>
            </VStack>
            <VStack width="100%" gap="20px">
                <HStack align="flex-start" gap="10px">
                    <Center as="label" htmlFor="is-giving-consent-waiting-list" width="22px" height="22px">
                        <Checkbox 
                            name="isTermsAgreed" 
                            id="is-giving-consent-waiting-list" 
                            pointerEvents="none"
                            isChecked={isTermsAgreed} 
                            onChange={toggleConsent}
                            onBlur={handleBlur}
                            borderColor={isTermsAgreedInvalid ? "Red.9" : undefined}
                            sx={{
                                '*': {
                                    WebkitTapHighlightColor: "transparent"
                                },
                                WebkitTapHighlightColor: "transparent"
                            }}
                            _checked={{ "& .chakra-checkbox__control": { background: "Green.2", borderRadius: "4px", borderColor: "Green.2" } }} 
                        />
                    </Center>
                    <Center as="label" htmlFor="is-giving-consent-waiting-list" minHeight="24px" flex="1" justifyContent="flex-start">
                        <Text fontSize="13px" fontWeight="400" lineHeight="150%" letterSpacing="2%" color="Grey.20">I agree to be contacted by email about the waitlist and can opt out anytime. I accept the <Text as="span" textDecoration="underline" color="Green.1" fontWeight="500">Terms</Text> and <Text as="span" textDecoration="underline" color="Green.1" fontWeight="500">Privacy Notice</Text>.</Text>
                    </Center>
                </HStack>
                <Button
                    variant="unstyled"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    height="48px"
                    width="100%"
                    rounded="full"
                    bg="Green.1"
                    color="White"
                    px="24px"
                    isDisabled={isFormInvalid}
                    pointerEvents={isFormInvalid ? "none" : "auto"}
                    onClick={() => selectScreen('add-review')}
                >
                    <Text fontSize="16px" fontWeight="600" lineHeight="150%">Proceed</Text>
                </Button>
            </VStack>
        </VStack>
    )
};

interface AddReveiwFormProps {
    isFormInvalid: boolean;
    isLoading: boolean;
    reviewScore: number;
    comment: string;
    amount: number;
    handleChange: React.ChangeEventHandler<HTMLTextAreaElement>;
    handleReviewScoreChange: (value: number) => void;
    handleAmountChange: React.ChangeEventHandler<HTMLInputElement>;
    submitForm: () => void;
    errorMessages: { reviewScore?: string; comment?: string; amount?: string };
    isReviewScoreInvalid: boolean;
    isCommentInvalid: boolean;
    isAmountInvalid: boolean;
    handleBlur: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
};

function AddReviewForm({ isFormInvalid, isLoading, reviewScore, comment, amount, errorMessages, isReviewScoreInvalid, isCommentInvalid, isAmountInvalid, handleBlur, handleChange, handleReviewScoreChange, handleAmountChange, submitForm }: AddReveiwFormProps) {
    const [initialReview, setInitialReview] = useState(0);

    useEffect(() => {
        setInitialReview(reviewScore);
    }, [reviewScore])

    return (
        <VStack width="100%" bg="background.2" border="1px solid" borderColor={{ md: "border_color.1", base: "background.1" }} py="32px" px={{ md: "32px", base: "24px" }} gap="32px" rounded={{ md: "24px", base: "none" }}>
            <VStack width="100%" gap="24px">
                <VStack align="flex-start" width="100%" gap="16px">
                    <ExpertListingIcon baseColor="Green.1" boxSize="40px" display={{ md: "block", base: "none" }} />
                    <Text textAlign="center" fontSize="23px" fontWeight="700" lineHeight="130%" letterSpacing="0%" color="Grey.2">Help us shape your experience</Text>
                </VStack>
                <VStack width="100%" gap="16px" opacity={isLoading ? 0.6 : 1} pointerEvents={isLoading ? 'none' : 'auto'}>
                    <VStack width="100%" gap="6px" align="flex-start">
                        <Text fontWeight="500" fontSize="16px" lineHeight="24px" letterSpacing="0px" color="Grey.19">How much would you be willing to pay for an exclusive experience.</Text>
                        <VStack width="100%" gap="6px">
                            <HStack width="100%" gap="0" border="1px solid" borderColor={isAmountInvalid ? "Red.9" : "border_color.1"} borderRadius="8px" overflow="hidden" bg="#FAFAFA">
                                <Center height="51px" px="16px" gap="4px" borderRight="1px solid" borderColor={isAmountInvalid ? "Red.9" : "border_color.1"} rounded="none">
                                    <NairaIcon boxSize="20px" width="20px" height="20px" baseColor="Green.1" />
                                </Center>
                                <Input
                                    name="amount"
                                    value={amount.toLocaleString().replace(/^0/, '')}
                                    onChange={handleAmountChange}
                                    type="text"
                                    placeholder="0.00"
                                    variant="unstyled" 
                                    width="100%" 
                                    height="51px" 
                                    border="none"
                                    bg="transparent"
                                    px="12px"
                                    fontSize="16px"
                                    fontWeight="400"
                                    color={isAmountInvalid ? "Red.6" : "Grey.2"}
                                />
                            </HStack>
                            {
                                isAmountInvalid ?
                                    <HStack width="100%" gap="4px" color="Red.6">
                                        <IoAlertCircleOutline size={16} width="16px" />
                                        <Text fontSize="12px" fontWeight="400" lineHeight="150%">{errorMessages.amount}</Text>
                                    </HStack> :
                                    null
                            }
                        </VStack>
                    </VStack>
                    <VStack width="100%" gap="12px" align="flex-start">
                        <Text fontWeight="500" fontSize="16px" lineHeight="24px" letterSpacing="0px" color="Grey.19">How would you rate your experience?</Text>
                        <HStack width="100%" justify="flex-start" gap="4px">
                            {
                                [1, 2, 3, 4, 5].map((num) => (
                                    <Box key={num} as="label" htmlFor={`review_star_${num}`} cursor="pointer" onMouseEnter={() => setInitialReview(num)} onMouseLeave={() => setInitialReview(reviewScore)} display="flex" alignItems="flex-start" justifyContent="center" height="55px" width="55px" transition="0.3s" _active={{ transform: "scale(0.9)" }}>
                                        <Checkbox id={`review_star_${num}`} name="reviewScore" display="none" value={num} onChange={() => {handleReviewScoreChange(num)}} onBlur={handleBlur} isChecked={num <= initialReview} className="peer" />
                                        <Center width="100%" color={isReviewScoreInvalid ? "Red.6" : "Green.1"} display="flex" _peerChecked={{ display: "none" }}>
                                            <AiOutlineStar size={30} />
                                        </Center>
                                        <Center width="100%" color={isReviewScoreInvalid ? "Red.6" : "Green.1"} display="none" _peerChecked={{ display: "flex" }}>
                                            <AiFillStar size={30} />
                                        </Center>
                                    </Box>
                                ))
                            }
                        </HStack>
                    </VStack>

                    <VStack width="100%" gap="6px" align="flex-start">
                        <Text fontWeight="500" fontSize="16px" lineHeight="24px" letterSpacing="0px" color="Grey.19">Write your review</Text>
                        <VStack width="100%" gap="6px">
                            <Textarea
                                name="comment"
                                value={comment}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="unstyled"
                                width="100%" 
                                height="151px"
                                p="20px 12px"
                                color="Grey.2"
                                borderRadius="8px"
                                border="1px solid"
                                borderColor={isCommentInvalid ? "Red.9" : "border_color.1"}
                                bg={isCommentInvalid ? "Red.12" : "#FAFAFA"}
                                resize="none"
                                placeholder='Share your thoughts here...'
                                _placeholder={{ color: "Grey.20" }}
                            />
                            {
                                isCommentInvalid ?
                                    <HStack width="100%" gap="4px" color="Red.6">
                                        <IoAlertCircleOutline size={16} width="16px" />
                                        <Text fontSize="12px" fontWeight="400" lineHeight="150%">{errorMessages.comment}</Text>
                                    </HStack> :
                                    null
                            }
                        </VStack>
                    </VStack>
                </VStack>
            </VStack>
            <Button
                variant="unstyled"
                display="flex"
                alignItems="center"
                justifyContent="center"
                height="48px"
                width="100%"
                rounded="full"
                bg="Green.1"
                color="White"
                px="24px"
                onClick={submitForm}
                isDisabled={isFormInvalid}
                isLoading={isLoading}
                pointerEvents={isFormInvalid || isLoading ? 'none' : 'auto'}
            >
                <Text fontSize="16px" fontWeight="600" lineHeight="150%">Submit</Text>
            </Button>
        </VStack>
    )
};

function FormSubmissionSuccess ({ onClose }: { onClose: () => void; }) {

    return (
        <VStack position="relative" width="100%" bg="background.2" border="1px solid" borderColor={{ md: "border_color.1", base: "background.1" }} py="32px" px={{ md: "32px", base: "24px" }} gap="32px" rounded={{ md: "24px", base: "none" }}>
            <Center display={{ md: "flex", base: "none" }} position="absolute" top="15px" right="10px" as="button" width="48px" height="48px" rounded="full" onClick={onClose} color="Grey.3" _hover={{ bg: "background.1" }}>
                <IoMdClose size={24} width="24px" />
            </Center>
            <VStack gap="24px">
                <Center position="relative" width="138px" height="138px" rounded="full" overflow="hidden" border="0.5px solid" borderColor="#DBF301" bg="#E6E799" _after={{ content: "''", position: "absolute", top: "0", left: "0", width: "40%", height: "40%", bg: "#E6E799" }}>
                    <video controls={false} autoPlay loop muted src={`${IMAGE_BUCKET_URL}/waitlist/success-animation.mp4`} width={140} height={140} style={{ width: "140px", height: "140px", objectFit: "cover" }} />
                </Center>
                <VStack textAlign="center" gap="16px">
                    <Text fontSize="23px" fontWeight="700" lineHeight="100%" letterSpacing="0">{"You’re now on the A - list"}</Text>
                    <Text fontSize="13px" fontWeight="400" lineHeight="150%" letterSpacing="2%">{"You're on the waitlist for Expert Listing! Get ready for premium access and early updates from top pros."}</Text>
                </VStack>
            </VStack>
            <Button
                variant="unstyled"
                display="flex"
                alignItems="center"
                justifyContent="center"
                height="48px"
                width="100%"
                rounded="full"
                bg="Green.1"
                color="White"
                px="24px"
                onClick={onClose}
            >
                <Text fontSize="16px" fontWeight="600" lineHeight="150%">Done</Text>
            </Button>
        </VStack>
    )
}

interface Payload {
    email: string;
    full_name: string;
    country_code: string;
    phone_number: string;
    review_score: number;
    comment: string;
    proposed_amount: number | string;
};

interface Result {
    message: string;
    data: {
        id: number;
        created_at: string;
        updated_at: string;
        email: string;
        full_name: string;
        country_code: string;
        phone_number: string;
        review_score: number;
        comment: string;
        proposed_amount: string | number;
    }
}

const addToWaitingList = (values: Payload) => new Promise<Result>(async (resolve, reject) => {
    try {
        const response = await axios.post(`${BASE_URL}/waitlist/create/`, values, { headers: {
            'Content-Type': "application/json"
        }});
        return resolve(response.data);
    } catch (error) {
        reject(error);
    }
});