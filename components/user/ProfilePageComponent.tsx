"use client";

import { Box, Button, Center, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { Suspense, useContext, useMemo } from "react";

import { UserContext } from "@/app/context";
import { useRouter } from "next/navigation";
import { Navbar } from "../layout/Navbar/Navbar";
import { useFilters } from "@/utils/hooks/useFilters";
import { Footer } from "../layout/Footer";
import Image from "next/image";
import { FiUser } from "react-icons/fi";


interface ProfileDetail {
    label: string;
    description: string;
    isImage?: boolean;
    buttonText: string;
    buttonAction?: string;
    value?: string;
    hideBorder?: boolean;
};

interface ProfileInformation {
    heading: string;
    details: ProfileDetail[];
};

function PropertyPageWithoutSuspenseBoundary() {
    const router = useRouter();
    
    const {
        coordinates,
        location,
        locationSuggestions,
        isSuggestionsOpen,
        suggestionFetchError,
        handleSuggestionClick,
        handleLocationInputChange,
        removeLocation,
        submitFilters
    } = useFilters();

    const { userDetails } = useContext(UserContext);

    const pageInformations: ProfileInformation[] = useMemo(() => [
        {
            heading: "Personal Information",
            details: [
                {
                    label: "Name",
                    description: "Your first and last given names.",
                    buttonText: 'Edit',
                    value: `${userDetails?.first_name || ''} ${userDetails?.last_name || ''}`
                },
                {
                    label: "Screen Name",
                    description: "Your display name",
                    buttonText: 'Edit',
                    value: `${userDetails?.first_name || ''} ${userDetails?.last_name || ''}`
                },
                {
                    label: "Profile Photo",
                    description: "Personalize your profile pic with a custom photo.",
                    buttonText: 'Change',
                    isImage: true,
                    value: userDetails?.profile_image
                },
                {
                    label: "Payments",
                    description: "Manage your saved cards and payment methods",
                    buttonText: 'Manage',
                },
            ]
        },
        {
            heading: "Manage my Account",
            details: [
                {
                    label: "Switch to Professional Account",
                    description: "Access business-grade tools, enhanced support, detailed analytics, and publishing features.",
                    buttonText: "Switch Account"
                },
                {
                    label: "Password",
                    description: "Update your password to keep your account secure.",
                    buttonText: "Change Password"
                },
                {
                    label: "Deactivate my account",
                    description: "This will shut down your account, but retain your information. You won't be able to sign in again until your account is reactivated.",
                    buttonText: "Deactivate my Account"
                },
            ]
        }
    ], [userDetails]);

    if (!userDetails) {
        router.push('/');
        return
    } else return (
        <Box width="100%" bg="#FAFAFA">
            <Navbar 
                id="property-page-navbar" 
                isSticky
                coordinates={coordinates}
                location={location}
                suggestions={locationSuggestions}
                isSuggestionsOpen={isSuggestionsOpen}
                errorFetchingSuggestions={suggestionFetchError}
                handleSuggestionClick={handleSuggestionClick}
                handleLocationChange={handleLocationInputChange}
                removeLocation={removeLocation}
                submitFilters={submitFilters}
            />
            <Box width="100%" pt="26px" pb="64px" px={{ xl: "80px", lg: "40px", md: "32px", base: "24px" }}>
                <VStack width="100%" maxWidth="1360px" mx="auto" gap="28px">
                    <VStack width="100%" alignItems="flex-start" gap="10px">
                        <Heading fontSize="32px" fontWeight="600" lineHeight="100%" letterSpacing="0%" color="text.1">Profile</Heading>
                        <Text color="Grey.20" fontSize="16px" fontWeight="500" lineHeight="100%" letterSpacing="0%">Manage your account details and preferences.</Text>
                    </VStack>
                    <VStack width="100%" gap="24px" bg="background.2" border="1px solid" borderColor="border_color.1" p="24px">
                        {
                            pageInformations.map(({ heading, details }, index) => (
                                <VStack key={heading} width="100%" gap="24px" align="flex-start">
                                    <Text fontSize="24px" fontWeight="600" lineHeight="100%" letterSpacing="0%" color="text.1">{heading}</Text>
                                    <VStack width="100%" gap="16px">
                                        {
                                            details.map(({ label, description, isImage, buttonText, value }) => (
                                                <HStack 
                                                    key={label}
                                                    align="center" 
                                                    justify="space-between" 
                                                    gap="24px"
                                                    pb="16px" 
                                                    width="100%"
                                                    borderBottom="1px solid" 
                                                    borderColor="border_color.1"
                                                     _last={{ 
                                                        borderBottom: index === (pageInformations.length - 1) ? 
                                                            "none" : 
                                                            undefined
                                                    }}
                                                >
                                                    <VStack align="flex-start" gap="8px">
                                                        <Text fontSize="16px" fontWeight="600" lineHeight="100%" color="Grey.3">{label}</Text>
                                                        <Text fontSize="16px" fontWeight="400" lineHeight="100%" color="Grey.20">{description}</Text>
                                                    </VStack>
                                                    <HStack gap="12px" align="center">
                                                        {
                                                            isImage ?
                                                                (
                                                                    value ?
                                                                        <Image src={value} alt="Profile picture" width={40} height={40} style={{ width: "40px", height: "40px", borderRadius: "50%" }} /> :
                                                                        <Center width="40px" height="40px" rounded="full" border="1px solid" borderColor="border_color.1" color="Grey.20">
                                                                            <FiUser size={24} width="24px" />
                                                                        </Center>
                                                                ) :
                                                                value ?
                                                                    <Text fontSize="16px" fontWeight="500" lineHeight="100%" letterSpacing="0%" color="Grey.2">{value}</Text> :
                                                                    null
                                                        }
                                                        <Button variant="unstyled" width="fit-content" color="Green.2" fontSize="16px" fontWeight="600">{buttonText}</Button>
                                                    </HStack>
                                                </HStack>
                                            ))
                                        }
                                    </VStack>
                                </VStack>
                            ))
                        }
                    </VStack>
                </VStack>
            </Box>
            <Footer />
        </Box>
    )
};


export default function PropertyPageComponent() {
    return (
        <Suspense>
            <PropertyPageWithoutSuspenseBoundary />
        </Suspense>
    )
};