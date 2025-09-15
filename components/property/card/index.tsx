'use client';

import {LocationIcon} from '@/components/assets/home/filter';
import {formatToCurrency} from '@/utils/formatting/amount';
import {dateOrTimeAgo} from '@/utils/formatting/date';
import {PropertyType} from '@/utils/types/property';
import {Box, Center, Flex, HStack, Stack, Text, VStack} from '@chakra-ui/react';
import {motion} from 'framer-motion';
import Image from 'next/image';
import {useRouter} from 'next/navigation';
import {FeaturedAmenities} from './FeaturedAmenities';
import {ImageSlider} from '@/components/gallery/ImageSlider';
import { useMemo } from 'react';

const MotionBox = motion(Stack);

export const PropertyCard = ({
  data,
  animationVariants,
  isUnit
}: {
  data: PropertyType;
  animationVariants: any;
  isUnit?: boolean;
}) => {
  const router = useRouter();
  const selectionId = useMemo(() => `${data?.id}_${Date.now}`, [data]);

  const navigateToProperty: React.MouseEventHandler<HTMLDivElement> = (event) => {
      const nextButton = document.getElementById(`property_image_next_btn_${selectionId}`);
      const prevButton = document.getElementById(`property_image_prev_btn_${selectionId}`);

      if (prevButton && nextButton) {
          const prevButtonRect = prevButton.getBoundingClientRect();
          const nextButtonRect = nextButton.getBoundingClientRect();

          const leftButtonConstraint = (event.clientX >= prevButtonRect.left && event.clientX <= (prevButtonRect.left + prevButtonRect.width)) && (event.clientY >= prevButtonRect.top && event.clientY <= (prevButtonRect.top + prevButtonRect.height));
          const rightButtonConstraint = (event.clientY >= nextButtonRect.top && event.clientY <= (nextButtonRect.top + nextButtonRect.height)) && (event.clientX >= nextButtonRect.left && event.clientX <= (nextButtonRect.left + nextButtonRect.width));

          if (!leftButtonConstraint && !rightButtonConstraint) router.push(`/property/${data?.id}`);
      } else if (!isUnit) {
        console.log('wetin be this!')
          router.push(`/property/${data?.id}`);
      };
  }

  return (
    <MotionBox
      onClick={navigateToProperty}
      gap="0"
      w={`100%`}
      bg="background.2"
      borderRadius="16px"
      border="1px solid"
      borderColor="border_color.1"
      overflow="hidden"
      cursor={`pointer`}
      layoutId={`card-${data.id}`} // Define the animation properties
      variants={animationVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      layout // This enables smooth layout transitions when other items are removed
    >
      <Center
        position="relative"
        height="257px"
        overflow="hidden"
        width="100%"
      >
        <HStack
          position={`absolute`}
          top={`0px`}
          left={`0px`}
          w="100%"
          h="100%"
          background="linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 30%)"
          zIndex="2"
          p="16px 16px 12px"
          color="White"
          alignItems="flex-start"
        >
          <Center
            px="8px"
            height="24px"
            fontWeight={`500`}
            fontSize={`13px`}
            lineHeight={`100%`}
            letterSpacing={`2%`}
            background={`#0000007A`}
            borderRadius={`full`}
            width="fit-content"
          >
            Listed {dateOrTimeAgo(data?.created_at)}
          </Center>
        </HStack>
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
            alt={`${data?.name} image`}
            fill
            style={{objectFit: `cover`}}
          />
        )}
      </Center>
      <Flex direction={`column`} gap="12px" p="16px">
        <Stack gap={`8px`}>
          <Text fontWeight={`700`} fontSize={`24px`} lineHeight={`140%`} letterSpacing={`0%`}>
            {formatToCurrency({ amount: data?.price || 0})}{!data?.single_unit ? '+' : ''}
            {data?.stay_duration && (
              <Box
                as={`span`}
                color={`#52525B`}
                fontWeight={`400`}
                fontSize={`18px`}
              >{` per ${data?.stay_duration}`}</Box>
            )}
          </Text>
          <HStack color={`text.3`} gap={`10px`} alignItems="flex-start">
            <LocationIcon baseColor="text.3" boxSize={`16px`} />
            <VStack alignItems="flex-start" justifyContent="center" minHeight="16px">
              <Text fontWeight={`400`} fontSize={`16px`} lineHeight={`120%`} letterSpacing={`0%`}>
                {data?.address}
              </Text>
            </VStack>
          </HStack>
        </Stack>
        <FeaturedAmenities property={data} />
        {/* {data?.developer && (
          <HStack gap={`6px`}>
            <VStack
              borderRadius={`50%`}
              position={`relative`}
              border={`1px solid`}
              borderColor={`brand_color`}
              boxSize={`34px`}
              justify={`center`}
              align={`center`}
            >
              <Center
                borderRadius={`50%`}
                boxSize={`30px`}
                position={`relative`}
                overflow={`hidden`}
              >
                <Image
                  src={data?.developer?.company_logo || '/images/expert_listing_icon.svg'}
                  alt={data?.developer?.name || ''}
                  fill
                  style={{objectFit: `cover`}}
                />
              </Center>
              <VerifiedIcon position={`absolute`} bottom={`-2px`} right={`-2px`} />
            </VStack>
            <Text
              color={`text.3`}
              fontWeight={`400`}
              fontSize={`16px`}
              lineHeight={`140%`}
              letterSpacing={`1%`}
            >
              Direct to Developer
            </Text>
          </HStack>
        )} */}
      </Flex>
    </MotionBox>
  );
};
