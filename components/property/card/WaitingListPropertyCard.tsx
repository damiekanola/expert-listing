import { BASE_URL } from "@/app/api/auth";
import { ExpertListingLogo, NairaIcon } from "@/components/assets";
import { LocationIcon } from "@/components/assets/home/filter";
import { BathsIcon, BedsIcon, PropertySizeIcon } from "@/components/assets/property/amenities";
import Authentications from "@/components/auth";
import { ImageSlider } from "@/components/gallery/ImageSlider";
import { IMAGE_BUCKET_URL } from "@/utils/data";
import { formatToCurrency } from "@/utils/formatting/amount";
import { dateOrTimeAgo } from "@/utils/formatting/date";
import { PropertyType } from "@/utils/types/property";
import { Box, Button, Center, Image as ChakraImage, Checkbox, HStack, Input, List, ListItem, Modal, ModalContent, ModalOverlay, Text, Textarea, useToast, VStack } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useFormik } from "formik";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaChevronDown } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { LuMenu } from "react-icons/lu";

import { string as YupString, number as YupNumber, object as YupObject } from "yup";


const NAV_LINKS = [
    { title: "Rent", value: "rent", href: "/search" },
    { title: "Buy", value: "sale", href: "/search" },
    { title: "Commercial", value: "commercial", href: "/search" },
    { title: "Snugging", value: "snagging", href: "/#snagging-card" },
];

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
        payment_frequency: "year",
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
        payment_frequency: "year",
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
        payment_frequency: "year",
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
        payment_frequency: "year",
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
        payment_frequency: "year",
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
        payment_frequency: "year",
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
                        <ImageSlider property_id={selectionId} images={photos} width="100%" height="100%" flex="1" /> :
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
                    <Center as="a" href="/" width="fit-content" height="fit-content" display="flex">
                        <ExpertListingLogo width="auto" height="22.12px" baseColor="Green.2" />
                    </Center>
                    <Button onClick={onOpen} variant="unstyled" display="flex" alignItems="center" justifyContent="center" height="40px" px="18px" rounded="full" bg="Green.2" color="White">
                        <Text fontSize="16px" fontWeight="500" lineHeight="140%">Join Waitlist</Text>
                    </Button>
                </HStack>
            </Box>
            <MobileHeader />
        </>
    )
};

function MobileHeader() {
    const [isShowingHeaderMenu, setIsShowingHeaderMenu] = useState(false);

    const displayHeaderMenu = () => {
        setIsShowingHeaderMenu(true);
    };
    const hideHeaderMenu = () => {
        setIsShowingHeaderMenu(false);
    };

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
                _before={{ content: isShowingHeaderMenu ? undefined : "''", position: "absolute", bottom: "1px", left: "0", width: "100%", height: "1px", bg: "border_color.1" }}
            >
                <Link href="/waitinglist"><ExpertListingLogo height="17px" baseColor="Green.2" /></Link>
                <Center role="button" onClick={isShowingHeaderMenu ? hideHeaderMenu : displayHeaderMenu} width="24px" height="24px">
                    {
                        isShowingHeaderMenu ?
                            <IoMdClose size={16} /> :
                            <LuMenu size={16} />
                    }
                </Center>
            </HStack>
            <VStack display={isShowingHeaderMenu ? "flex" : "none"} alignItems="stretch" width="100%" height="calc(100dvh - 48px)" bg="background.2">
                <List width="100%" flex="1" display="flex" flexDirection="column" gap="24px" py="36px">
                    {
                        NAV_LINKS.map(({ title, href }) => (
                            <ListItem key={title} width="100%">
                                <Box as={Link} onClick={hideHeaderMenu} href={href} width="100%" display="flex" px={{ sm: "24px", base: "16px" }} height="52px" alignItems="center" justifyContent="flex-start" color="Green.2">
                                    <Text fontSize="19px" fontWeight="500" lineHeight="130%">{title}</Text>
                                </Box>
                            </ListItem>
                        ))
                    }
                </List>
                <HStack justify="space-between" width="100%" gap="24px" p={{ base: "24px 16px", sm: "24px" }} flexWrap="wrap">
                    <Center h="40px" px="12px" rounded="full" fontSize="16px" fontWeight="500" color="Green.2">List your Property</Center>
                    <Authentications actionAfterButtonClick={hideHeaderMenu} />
                </HStack>
            </VStack>
        </Box>
    )
};

export function OnboardingModal({ isOpen, onClose, passedEmail }: { isOpen: boolean; onClose: () => void; passedEmail?: string; }) {
    const toast = useToast();
    const [screen, setScreen] = useState("");
    
    const validationSchema = YupObject({
        email: YupString().email("Please provide a valid email address").required("Your email address is required"),
        name: YupString().required("Your name is required"),
        countryCode: YupString().required("Please provide your country code"),
        phone: YupString().min(10, "Phone numbers can't be less than 10 digits").max(16, "Phone numbers can't exceed 16 digits").required("Please provide a phone number"),
        reviewScore: YupString().min(0, "Reveiw score can't be less than 0").max(5, "Review score can't be more than 5").required("Please provide a review score"),
        comment: YupString(),
        amount: YupNumber().min(0, "Amount can't be below zero (0)").required("Plase input an amount")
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
        onSuccess: (result) => {
            formik.resetForm();
            onClose();
            toast({
                title: "Welcome Onboard!",
                description: ` Congratulations ${result.data.full_name}, you\'ve been added to the Waiting List.`,
                status: 'success',
                duration: 4000,
                isClosable: true,
            });
        },
        onError: () => {
            toast({
                title: "Something went went",
                description: "Sorry, you could not be added to the waiting list. Please try again.",
                status: 'error',
                duration: 4000,
                isClosable: true,
            });
        }
    })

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
        if (passedEmail) formik.setFieldValue('email', passedEmail);
    }, [passedEmail])

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay bg="rgba(0, 0, 0, 0.4)" />
            <ModalContent width="100%" maxWidth="494px">
                {
                    screen === "add-review" ?
                        <AddReviewForm 
                            isFormInvalid={!formik.isValid}
                            isLoading={formik.isSubmitting || isPending}
                            reviewScore={formik.values.reviewScore}
                            comment={formik.values.comment}
                            amount={formik.values.amount}
                            handleChange={formik.handleChange}
                            handleReviewScoreChange={selectReviewScore}
                            handleAmountChange={handleAmountChange}
                            submitForm={formik.submitForm}
                        /> :
                        <FirstForm 
                            selectScreen={(scrn: string) => setScreen(scrn)}
                            isFormInvalid={Boolean(formik.errors.email || formik.errors.name || formik.errors.phone)}
                            email={formik.values.email}
                            name={formik.values.name}
                            phone={formik.values.phone}
                            handleChange={formik.handleChange}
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
}

function FirstForm({ selectScreen, isFormInvalid, email, name, phone, handleChange }: FirstFormProps) {
    return (
        <VStack width="100%" bg="background.2" border="1px solid" borderColor="border_color.1" p="32px" gap="32px">
            <VStack width="100%" gap="24px">
                <VStack width="100%" gap="10px">
                    <Text textAlign="center" fontSize="23px" fontWeight="600" lineHeight="130%" letterSpacing="0%" color="Grey.2">One step closer.</Text>
                    <Text textAlign="center" fontSize="13px" fontWeight="400" lineHeight="150%" letterSpacing="2%" color="Grey.20">Help us personalize your early access! Please provide your full name.</Text>
                </VStack>
                <VStack width="100%" gap="16px">
                    <Input 
                        name="email"
                        type="email"
                        value={email} 
                        onChange={handleChange}
                        placeholder="Email Address"
                        variant="unstyled" 
                        width="100%" 
                        height="51px" 
                        border="1px solid"
                        borderColor="border_color.1"
                        borderRadius="8px"
                        bg="#FAFAFA"
                        px="12px"
                        fontSize="16px"
                        fontWeight="400"
                        color="Grey.2"
                        _placeholder={{ color: "Grey.19" }}
                        _focus={{ borderColor: "border_color.1" }}
                    />
                    <Input 
                        name="name"
                        type="text"
                        value={name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        variant="unstyled" 
                        width="100%" 
                        height="51px" 
                        border="1px solid"
                        borderColor="border_color.1"
                        borderRadius="8px"
                        bg="#FAFAFA"
                        px="12px"
                        fontSize="16px"
                        fontWeight="400"
                        color="Grey.2"
                        _placeholder={{ color: "Grey.19" }}
                        _focus={{ borderColor: "border_color.1" }}
                    />
                    <HStack width="100%" gap="0" border="1px solid" borderColor="border_color.1" borderRadius="8px" overflow="hidden" bg="#FAFAFA">
                        <Center height="51px" px="12px" gap="6px" borderRight="1px solid" borderColor="border_color.1" rounded="none">
                            <ChakraImage src="/images/nigerian-flag.jpg" alt="Nigerian flag" width="20px" height="15px" borderRadius="4px" />
                            <Center width="18px" color="Grey.20">
                                <FaChevronDown size={12} />
                            </Center>
                        </Center>
                        <Input
                            name="phone"
                            type="tel"
                            value={phone}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            variant="unstyled" 
                            width="100%" 
                            height="51px" 
                            border="none"
                            bg="transparent"
                            px="12px"
                            fontSize="16px"
                            fontWeight="400"
                            color="Grey.2"
                        />
                    </HStack>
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
                bg="Green.2"
                color="White"
                px="24px"
                isDisabled={isFormInvalid}
                pointerEvents={isFormInvalid ? "none" : "auto"}
                onClick={() => selectScreen('add-review')}
            >
                <Text fontSize="16px" fontWeight="600" lineHeight="150%">Join Waitlist</Text>
            </Button>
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
}
function AddReviewForm({ isFormInvalid, isLoading, reviewScore, comment, amount, handleChange, handleReviewScoreChange, handleAmountChange, submitForm }: AddReveiwFormProps) {

    return (
        <VStack width="100%" bg="background.2" border="1px solid" borderColor="border_color.1" p="32px" gap="32px">
            <VStack width="100%" gap="24px">
                <VStack width="100%" gap="10px">
                    <Text textAlign="center" fontSize="23px" fontWeight="600" lineHeight="130%" letterSpacing="0%" color="Grey.2">Help us shape your experience</Text>
                    <Text textAlign="center" fontSize="13px" fontWeight="400" lineHeight="150%" letterSpacing="2%" color="Grey.20">{`Tell us how valuable this service feels to you — and what it’d be worth in your workflow. Your input helps us improve and price better.`}</Text>
                </VStack>
                <VStack width="100%" gap="16px" opacity={isLoading ? 0.6 : 1} pointerEvents={isLoading ? 'none' : 'auto'}>
                    <VStack width="100%" gap="12px" align="flex-start">
                        <Text fontWeight="500" fontSize="16px" lineHeight="24px" letterSpacing="0px" color="Grey.19">How would you rate your experience?</Text>
                        <HStack width="100%" justify="flex-start" gap="4px">
                            {
                                [1, 2, 3, 4, 5].map((num) => (
                                    <Box key={num} as="label" htmlFor={`review_star_${num}`} display="flex" alignItems="flex-start" justifyContent="center" height="55px" width="55px">
                                        <Checkbox id={`review_star_${num}`} name="reviewScore" display="none" value={num} onChange={() => {handleReviewScoreChange(num)}} isChecked={num <= reviewScore} className="peer" />
                                        <Center width="100%" color="Green.2" display="flex" _peerChecked={{ display: "none" }}>
                                            <AiOutlineStar size={30} />
                                        </Center>
                                        <Center width="100%" color="Green.2" display="none" _peerChecked={{ display: "flex" }}>
                                            <AiFillStar size={30} />
                                        </Center>
                                    </Box>
                                ))
                            }
                        </HStack>
                    </VStack>

                    <VStack width="100%" gap="12px" align="flex-start">
                        <Text fontWeight="500" fontSize="16px" lineHeight="24px" letterSpacing="0px" color="Grey.19">Write your review</Text>
                        <Textarea
                            name="comment"
                            value={comment}
                            onChange={handleChange}
                            variant="unstyled"
                            width="100%" 
                            height="151px"
                            p="20px 12px"
                            bg="#FAFAFA"
                            color="Grey.2"
                            borderRadius="8px"
                            border="1px solid"
                            borderColor="border_color.1"
                            resize="none"
                            placeholder='Share your thoughts here...'
                            _placeholder={{ color: "Grey.20" }}
                        />
                    </VStack>

                    <VStack width="100%" gap="12px" align="flex-start">
                        <Text fontWeight="500" fontSize="16px" lineHeight="24px" letterSpacing="0px" color="Grey.19">How much would you be willing to pay monthly?</Text>
                        <HStack width="100%" gap="0" border="1px solid" borderColor="border_color.1" borderRadius="8px" overflow="hidden" bg="#FAFAFA">
                            <Center height="51px" px="16px" gap="4px" borderRight="1px solid" borderColor="border_color.1" rounded="none">
                                <NairaIcon boxSize="20px" width="20px" height="20px" baseColor="Green.2" />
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
                                color="Grey.2"
                            />
                        </HStack>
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
                bg="Green.2"
                color="White"
                px="24px"
                onClick={submitForm}
                isDisabled={isFormInvalid}
                isLoading={isLoading}
                pointerEvents={isFormInvalid || isLoading ? 'none' : 'auto'}
            >
                <Text fontSize="16px" fontWeight="600" lineHeight="150%">Submit & Join Waitlist</Text>
            </Button>
        </VStack>
    )
};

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
})