import { CustomerContext } from "@/app/context";
import { LocationIcon } from "@/components/assets/home/filter";
import { ImageSlider } from "@/components/gallery/ImageSlider";
import { formatToCurrency } from "@/utils/formatting/amount";
import { dateOrTimeAgo } from "@/utils/formatting/date";
import { PropertyType } from "@/utils/types/property";
import { Box, Center, Flex, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import Image from "next/image";
import React, { useContext, useMemo } from "react";
import { FeaturedAmenities } from "./FeaturedAmenities";
import { useRouter } from "next/navigation";
import Link from "next/link";



export default function PropertyCard({ data, isUnit, isMapInfoWindow, ...rest }: { data: PropertyType; isMapInfoWindow?: boolean; isUnit?: boolean; [key: string]: any }) {
    const route = useRouter();
    const { type: customerType } = useContext(CustomerContext);
    const selectionId = useMemo(() => `${data?.id}_${Date.now}`, [data]);

    const navigateToProperty: React.MouseEventHandler<HTMLDivElement> = (event) => {
        event.preventDefault();
        const nextButton = document.getElementById(`property_image_next_btn_${selectionId}`);
        const prevButton = document.getElementById(`property_image_prev_btn_${selectionId}`);

        if (prevButton && nextButton) {
            const prevButtonRect = prevButton.getBoundingClientRect();
            const nextButtonRect = nextButton.getBoundingClientRect();

            const leftButtonConstraint = (event.clientX >= prevButtonRect.left && event.clientX <= (prevButtonRect.left + prevButtonRect.width)) && (event.clientY >= prevButtonRect.top && event.clientY <= (prevButtonRect.top + prevButtonRect.height));
            const rightButtonConstraint = (event.clientY >= nextButtonRect.top && event.clientY <= (nextButtonRect.top + nextButtonRect.height)) && (event.clientX >= nextButtonRect.left && event.clientX <= (nextButtonRect.left + nextButtonRect.width));

            if (!leftButtonConstraint && !rightButtonConstraint) route.push(`/property/${data?.id}`);
        } else if (!isUnit) {
            route.push(`/property/${data?.id}`);
        };
    }

    return (
        <Box
            as={Link}
            href={`/property/${data?.id}`}
            className="property-card"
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
                <HStack
                    position={`absolute`}
                    top={`0px`}
                    left={`0px`}
                    w={`100%`}
                    background={`linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 100%)`}
                    zIndex={0}
                    p={`15.82px 12px`}
                    color="White"
                    pointerEvents="none"
                >
                    <Box
                        p={`7.5px 8px`}
                        fontWeight={`500`}
                        fontSize={`13px`}
                        lineHeight={`100%`}
                        letterSpacing={`2%`}
                        background={`#0000007A`}
                        borderRadius={`full`}
                    >
                        Listed {dateOrTimeAgo(data.created_at)}
                    </Box>
                </HStack>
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
            </Center>
            <Flex flex="1" alignItems="flex-start" direction={`column`} gap={isMapInfoWindow ? "8px" : `12px`} p={isMapInfoWindow ? '12px' : "16px"} roundedBottom="10px">
                <Stack gap={isMapInfoWindow ? '4px' : `8px`}>
                    <Text fontWeight={`700`} fontSize={isMapInfoWindow ? "21px" : `24px`} lineHeight={`140%`} letterSpacing={`0%`}>
                    {formatToCurrency({currency: data?.currency, amount: Number(data?.price) || 0})}{!data?.single_unit ? '+' : ''}
                    {
                        customerType === "rent" && data?.stay_duration ? 
                            <Text
                                as={`span`}
                                color={`#52525B`}
                                fontWeight={`400`}
                                fontSize={isMapInfoWindow ? "12px" : `18px`}
                            >{` per ${data?.stay_duration}`}</Text> :
                            null
                    }
                    </Text>
                    <HStack color={`text.3`} gap={`10px`} alignItems="flex-start">
                        <Center height="20px" width="16px">
                            <LocationIcon baseColor="text.3" boxSize={isMapInfoWindow ? "12px" : `16px`} />
                        </Center>
                        <VStack alignItems="flex-start" justifyContent="center" minHeight="16px">
                            <Text fontWeight={`400`} fontSize={isMapInfoWindow ? "11.86px" : `16px`} lineHeight={`120%`} letterSpacing={`0%`}>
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