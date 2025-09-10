import { PropertyType } from "@/utils/types/property";
import { Box, Button, Center, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";
import { ImageSlider } from "@/components/gallery/ImageSlider";
import Image from "next/image";
import { dateOrTimeAgo } from "@/utils/formatting/date";
import { LocationIcon } from "@/components/assets/home/filter";
import { formatToCurrency } from "@/utils/formatting/amount";
import { FaStar } from "react-icons/fa6";
import { AiOutlineHeart } from "react-icons/ai";
import { FeaturedAmenities } from "./FeaturedAmenities";


export function SearchListingCard({ data }: { data: PropertyType }) {
  return (
    <Box
      w="100%"
      display="block"
      rounded="24px"
      overflow="hidden"
      border="1px solid"
      borderColor="border_color.1"
      as={Link}
      href={`/property/${data.id}`}
      boxShadow="0 8px 16px -6px #18274B14"
    >
      <Flex width="100%" justifyContent="flex-start">
        <Center
          position="relative"
          width="100%"
          maxWidth="266px"
          height="200px"
          overflow="hidden"
        > 
          {data?.photos?.length > 1 ? (
            <Center w={`100%`} h={`100%`}>
              <ImageSlider
                images={data?.photos}
                height={{base: `480px`, md: `350px`}}
                property_id={data.id}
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
        <VStack flex="1" alignItems="flex-start" justifyContent="space-between" gap="24px" padding="16px">
          <HStack width="100%" justifyContent="space-between" alignItems="flex-start" gap="16px">
            <VStack alignItems="flex-start" width="100%" gap="10px">
              <Text color="Grey.5" lineHeight="140%" fontWeight="700" fontSize="32.78px">{formatToCurrency({amount: Number(data?.price) || 0})}{data?.photos?.length > 1 ? '+' : ''}</Text>
              <HStack color="Grey.20" gap={`8px`}>
                <LocationIcon baseColor="Grey.20" boxSize={`20px`} />
                <Text fontWeight={`400`} fontSize={`16px`} lineHeight={`120%`} letterSpacing={`0%`}>
                  {data?.address}
                </Text>
              </HStack>
              {
                data?.published_by && data?.developer_image && data?.developer_website ?
                  <HStack>
                    <Text mt="4px" fontSize="14px" fontWeight="400" lineHeight="100%" color="Grey.20">5.0</Text>
                    <HStack justifyContent="flex-start" alignItems="center" gap="2px" color="Green.2">{[1, 2, 3, 4, 5].map((index) => <FaStar key={index} size={16} width="16px" />)}</HStack>
                    <Text fontSize="14px" fontWeight="400" color="Grey.20" textDecoration="underline">(9,210 reviews)</Text>
                  </HStack> :
                  null
              }
            </VStack>
            <Button
              variant="unstyled" 
              margin="9px 12px"
              px="11px"
              height="32px"
              minWidth="24px"
              dropShadow="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
              border="1px solid"
              borderColor="border_color.1"
              rounded="full"
              color="Green.2"
            >
              <AiOutlineHeart size={20} width="20px" />
            </Button>
          </HStack>
          <FeaturedAmenities property={data} />
        </VStack>
      </Flex>
      {
        data?.published_by && data?.developer_image && data?.developer_website ?
          <Flex padding="10px" bg="#FAFAFA" borderTop="1px solid" borderColor="border_color.1" gap="24px" alignItems="center" justifyContent="space-between">
            <HStack gap={`4px`}>
              <Image
                src={data?.developer_image || '/images/expert_listing_icon.svg'}
                alt={data?.published_by ? `${data?.published_by} name` : 'Developer image'}
                width={40}
                height={40}
                style={{ borderRadius: "50%", objectFit: `cover` }}
              />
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
          </Flex> :
          null
      }
    </Box>
  )
};