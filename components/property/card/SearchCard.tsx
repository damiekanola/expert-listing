import { PropertyType } from "@/utils/types/property";
import { Box, Button, Center, Flex, HStack, Icon, Text, VStack } from "@chakra-ui/react";
import { ImageSlider } from "@/components/gallery/ImageSlider";
import Image from "next/image";
import { dateOrTimeAgo } from "@/utils/formatting/date";
import { LocationIcon } from "@/components/assets/home/filter";
import { formatToCurrency } from "@/utils/formatting/amount";
import { FaStar } from "react-icons/fa6";
import { AiOutlineHeart } from "react-icons/ai";
import { FeaturedAmenities } from "./FeaturedAmenities";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";


export function SearchListingCard({ data }: { data: PropertyType }) {
  const route = useRouter();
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
    } else {
        route.push(`/property/${data?.id}`);
    };
  }

  return (
    <Box
      as={Link}
      href={`/property/${data?.id}`}
      w="100%"
      display="block"
      rounded={{ md: "24px", base: "16px" }}
      overflow="hidden"
      border="1px solid"
      borderColor="border_color.1"
      boxShadow="0 8px 16px -6px #18274B14"
      bg="background.2"
      onClick={navigateToProperty}
    >
      <Flex width="100%" justifyContent="flex-start" cursor="pointer" direction={{ md: "row", base: "column" }}>
        <Center
          position="relative"
          width="100%"
          maxWidth={{ md: "266px", base: "auto" }}
          minHeight={{ md: "200px", base: "258px" }}
          overflow="hidden"
        > 
          {data?.photos?.length > 1 ? (
            <Center w={`100%`} h={`100%`}>
              <ImageSlider
                images={data?.photos}
                height="100%"
                property_id={selectionId}
              />
            </Center>
          ) : (
            <Image
              src={data?.photos?.[0]}
              alt={data?.photos?.[0]}
              fill
              style={{objectFit: `cover`}}
            />
          )}
          <HStack
            position="absolute"
            top="0"
            left="0"
            w="100%"
            h="100%"
            background="linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 30%)"
            justifyContent="space-between"
            alignItems="flex-start"
            p="16px"
            color="White"
          >
            <Box
              height="24px"
              px="8px"
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontWeight={`500`}
              fontSize={`13px`}
              lineHeight={`100%`}
              letterSpacing={`2%`}
              background="#0000007A"
              rounded="full"
            >
              Listed {dateOrTimeAgo(data?.created_at)}
            </Box>
          </HStack>
        </Center>
        <VStack flex="1" alignItems="flex-start" justifyContent="space-between" gap={{ md: "24px", base: "16px" }} padding="16px">
          <HStack width="100%" justifyContent="space-between" alignItems="flex-start" gap="16px">
            <VStack alignItems="flex-start" width="100%" gap={{ md: "10px", base: "6px" }}>
              <Text color="Grey.5" lineHeight="140%" fontWeight={{ lg: "700", base: "600" }} fontSize={{ lg: "32.78px", base: "22.35px" }}>
                <Text as="span">{formatToCurrency({amount: Number(data?.price) || 0})}{data?.photos?.length > 1 ? '+' : ''}</Text>
                {
                  data?.stay_duration ? 
                    <Text
                        as="span"
                        color="#52525B"
                        fontWeight="400"
                        fontSize={{ lg: "18px", base: "16px" }}
                    >{` per ${data?.stay_duration}`}</Text> :
                    null
                }
              </Text>
              <HStack width="100%" color="Grey.20" gap={`8px`} alignItems="flex-start">
                <LocationIcon baseColor="Grey.20" boxSize={`20px`} />
                <Box position="relative" flex="1" height={{ md: "20px", base: "18px" }}>
                  <Text position="absolute" left="0" top="50%" width="100%" height="100%" transform="translateY(-50%)" isTruncated fontWeight={`400`} fontSize={{ lg: "16px", base: "14px" }} lineHeight={`120%`} letterSpacing={`0%`}>
                    {data?.address}
                  </Text>
                </Box>
              </HStack>
              {
                data?.published_by && data?.developer_image && data?.developer_website ?
                  <HStack mt={{ md: "0", base: "8px" }}>
                    <Text mt={{ md: "4px", base: "2px" }} fontSize="14px" fontWeight="400" lineHeight="100%" color="Grey.20">5.0</Text>
                    <HStack justifyContent="flex-start" alignItems="center" gap="2px" color="Green.2">{[1, 2, 3, 4, 5].map((index) => <Icon as={FaStar} key={index} size={16} width="16px" />)}</HStack>
                    <Text fontSize="14px" fontWeight="400" color="Grey.20" textDecoration="underline">(9,210 reviews)</Text>
                  </HStack> :
                  null
              }
            </VStack>
            <Center
              role="button" 
              margin={{ md: "9px 12px", base: "0" }}
              px="11px"
              height="32px"
              minWidth="24px"
              dropShadow="xl"
              border="1px solid"
              borderColor="border_color.1"
              rounded="full"
              color="Green.2"
            >
              <Icon as={AiOutlineHeart} size={20} width="20px" />
            </Center>
          </HStack>
          <FeaturedAmenities property={data} />
            <HStack mt="4px" display={{ md: "none", base: "flex" }} justifyContent="flex-start" width="100%">
              <Text fontSize="14px" fontWeight="400" color="Grey.20" lineHeight="150%">DIRECT TO DEVELOPER</Text>
            </HStack>
        </VStack>
      </Flex>
      <Flex id={`search_card_${data?.id}`} display={{ md: "flex", base: "none" }} padding="10px" bg="#FAFAFA" borderTop="1px solid" borderColor="border_color.1" gap="24px" alignItems="center" justifyContent="space-between">
        <HStack gap={`4px`}>
          <Flex width="32px" height="32px" align="center" justify="center">
            <Image
              src={data?.developer_image || '/images/developer-logo-search-card.png'}
              alt={data?.published_by ? `${data?.published_by} name` : 'Developer image'}
              width={32}
              height={32}
              style={{ borderRadius: "50%", objectFit: `cover`, width: data?.developer_image ? "32px" : "22px", height: data?.developer_image ? "32px" : "22px" }}
            />
          </Flex>
          <Text
            fontWeight={`400`}
            fontSize={`14px`}
            lineHeight={`150%`}
            letterSpacing={`2%`}
            color="Grey.20"
          >
            {data?.published_by ? data.published_by : "Direct to Developer"}
          </Text>
        </HStack>
          <HStack gap="8px">
            <Button title="Phone Call" variant="unstyled" display="flex" alignItems="center" justifyContent="center" px="16px" border="1px solid" borderColor="Grey.14" bg="background.2" rounded="full">
              <Image src="/images/icons/PhoneCall.svg" alt="Phone icon" width={20} height={20} objectFit='cover' />
            </Button>
            <Button title="WhatsApp" variant="unstyled" display="flex" alignItems="center" justifyContent="center" px="16px" border="1px solid" borderColor="Grey.14" bg="background.2" rounded="full">
              <Image src="/images/icons/Whatsapp.svg" alt="WhatsApp icon" width={20} height={20} objectFit='cover' />
            </Button>
        </HStack>
      </Flex>
    </Box>
  )
};