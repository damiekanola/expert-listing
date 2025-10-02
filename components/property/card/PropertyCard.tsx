import { LocationIcon } from "@/components/assets/home/filter";
import { ImageSlider } from "@/components/gallery/ImageSlider";
import { formatToCurrency } from "@/utils/formatting/amount";
import { dateOrTimeAgo } from "@/utils/formatting/date";
import { PropertyType } from "@/utils/types/property";
import { Box, Center, Flex, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import Image from "next/image";
import React, { useMemo } from "react";
import { FeaturedAmenities } from "./FeaturedAmenities";
import Link from "next/link";



export default function PropertyCard({ data, isUnit, isMapInfoWindow, ...rest }: { data: PropertyType; isMapInfoWindow?: boolean; isUnit?: boolean; [key: string]: any }) {
    const selectionId = useMemo(() => `${data?.id}_${Date.now()}`, [data]);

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

        if (!isUnit && isGoingToNavigate) location.href = `/property/${data?.id}`;
    }

    return (
        <Box
            as={Link}
            href={`/property/${data?.id}`}
            className="property-card group"
            w="100%"
            cursor="pointer"
            display="flex"
            flexDirection="column"
            minWidth={isMapInfoWindow ? "300px" : "341px"}
            minHeight="100%"
            overflow="hidden"
            rounded={isMapInfoWindow ? "11.6px" : "16px"}
            border={isMapInfoWindow ? "none" : "1px solid"}
            bg="background.2"
            borderColor="border_color.1"
            onClick={navigateToProperty}
            boxShadow={
                isMapInfoWindow ?
                    `0px 20px 20px -10px rgba(0, 0, 0, 0.04), 0px 40px 50px -10px rgba(0, 0, 0, 0.1)` :
                    undefined
            }
            {...rest}
        >
            <Center
                position={`relative`}
                width={`100%`}
                height={isMapInfoWindow ? "200px" : "260px"}
            >
                {data?.photos?.length > 1 ? (
                    <Center width="100%" height="100%" position="relative">
                        <ImageSlider
                            images={data?.photos}
                            width="100%"
                            height={isMapInfoWindow ? "200px" : "260px"}
                            property_id={selectionId}
                        />
                    </Center>
                ) : (
                    <Image
                        fill
                        src={data?.photos?.[0]}
                        alt={`${data.name} image`}
                        style={{objectFit: `cover`}}
                    />
                )}
                <HStack
                    position={`absolute`}
                    top={`0px`}
                    left={`0px`}
                    w={`100%`}
                    background={`linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 100%)`}
                    p={`15.82px 12px`}
                    color="White"
                    pointerEvents="none"
                >
                    <Box
                        p={`7.5px 8px`}
                        fontWeight={`500`}
                        fontSize={`12px`}
                        lineHeight={`100%`}
                        letterSpacing={`2%`}
                        background={`#0000007A`}
                        backdropBlur="md"
                        borderRadius={`full`}
                    >
                        Listed {dateOrTimeAgo(data.created_at)}
                    </Box>
                </HStack>
            </Center>
            <Flex flex="1" alignItems="flex-start" direction={`column`} gap={isMapInfoWindow ? "8px" : `12px`} p={isMapInfoWindow ? '12px' : "16px"} roundedBottom="9px">
                <Stack gap={isMapInfoWindow ? '4px' : '6px'}>
                    <Text fontWeight={`700`} fontSize={isMapInfoWindow ? "21px" : `22px`} lineHeight={`140%`} letterSpacing={`0%`}>
                        {formatToCurrency({currency: data?.currency, amount: Number(data?.price) || 0})}
                        {
                            data?.transaction_type === "rent" && data?.payment_frequency ? 
                                <Text
                                    as={`span`}
                                    color={`#52525B`}
                                    fontWeight={`400`}
                                    fontSize={isMapInfoWindow ? "12px" : `16px`}
                                >{` per ${data?.payment_frequency}`}</Text> :
                                null
                        }
                    </Text>
                    <HStack color={`text.3`} gap={`8px`} alignItems="flex-start">
                        <Center height="14px" width="14px">
                            <LocationIcon baseColor="text.3" boxSize={isMapInfoWindow ? "12px" : `12.86px`} />
                        </Center>
                        <VStack alignItems="flex-start" justifyContent="center" minHeight="14px">
                            <Text fontWeight={`400`} fontSize={isMapInfoWindow ? "11.86px" : `12px`} lineHeight={`120%`} letterSpacing={`0%`}>
                                {data?.address}
                            </Text>
                        </VStack>
                    </HStack>
                </Stack>
                <FeaturedAmenities isMapInfoWindow={isMapInfoWindow} property={data} />
            </Flex>
        </Box>
    );
};