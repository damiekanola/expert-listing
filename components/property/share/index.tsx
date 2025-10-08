import {
  Box, Button, Center, Flex, HStack, Modal, ModalContent, ModalHeader, ModalOverlay, SimpleGrid, Stack, Text, useDisclosure,
} from '@chakra-ui/react';
import {CloseIcon} from '@chakra-ui/icons';
import {motion} from 'framer-motion';
import {CopyIcon, TwitterOutlineIcon} from '@/components/assets';
import Image from 'next/image';
import {PropertyType} from '@/utils/types/property';
import {FeaturedAmenities} from '../card/FeaturedAmenities';
import {formatToCurrency} from '@/utils/formatting/amount';
import {LocationIcon} from '@/components/assets/home/filter';
import {IoLogoWhatsapp, IoMailOutline} from 'react-icons/io5';
import {FaFacebook, FaLinkedin} from 'react-icons/fa6';
import {ImageSlider} from '@/components/gallery/ImageSlider';
import { useRef, useState } from 'react';

const MotionButton = motion.create(Button);

const LIVE_URL = "https://expert-listing-web.vercel.app";

const ExpandedShareView = ({
  isForWaitingList,
  isOpen,
  onClose,
  property,
}: {
  isForWaitingList?: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  property: PropertyType;
}) => {
  const timeout = useRef<NodeJS.Timeout>(undefined);
  const [copyText, setCopyText] = useState("Copy Link");

  const propertyName = `Check out this property${property?.name ? ` - ${property .name}` : '!'}`;
  const linkToProperty = `${LIVE_URL}/${isForWaitingList ? 'waitinglist/property' : 'property'}/${property?.id}`;

  const copyLink = () => {
    if (timeout.current) clearTimeout(timeout.current);

    navigator.clipboard.writeText(linkToProperty)
      .then(() => setCopyText("Link copied!"))
      .catch(() => setCopyText("Could not copy link"))
      .finally(() => {
        timeout.current = setTimeout(() => {setCopyText("Copy Link")}, 3000)
      })
  }

  const shareOnMail = () => {
    const href = `mailto:?subject=${encodeURIComponent(propertyName)}&body=${encodeURIComponent(linkToProperty)}`;
    window.open(href, '_blank');
  };
  const shareOnTwitter = () => {
    const body = `${propertyName}\n ${linkToProperty}`;
    const href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(body)}`;
    window.open(href, '_blank');
  };
  const shareOnFacebook = () => {
    const href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(linkToProperty)}`;
    window.open(href, '_blank');
  };
  const shareOnWhatsApp = () => {
    const body = `${propertyName}\n ${linkToProperty}`;
    const href = `https://wa.me/?text=${encodeURIComponent(body)}`;
    window.open(href, '_blank');
  };
  const shareOnLinkedIn = () => {
    const body = `${propertyName}\n ${linkToProperty}`;
    const href = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(body)}`;
    window.open(href, '_blank');
  }


  const shareMethods = [
    {icon: <CopyIcon />, text: copyText, action: copyLink},
    {icon: <IoMailOutline fontSize={`20px`} />, text: `Email`, action: shareOnMail},
    {icon: <TwitterOutlineIcon boxSize={`20px`} baseColor={`text.2`} />, text: `Twitter/X`, action: shareOnTwitter},
    {icon: <FaFacebook fontSize={`20px`} color="#1877F2" />, text: `Facebook`, action: shareOnFacebook},
    {icon: <IoLogoWhatsapp fontSize={`20px`} color="#25D366" />, text: `WhatsApp`, action: shareOnWhatsApp},
    {icon: <FaLinkedin fontSize={`20px`} color="#0077B5" />, text: `LinkedIn`, action: shareOnLinkedIn},
  ];
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
      <ModalOverlay bg="rgba(0, 0, 0, 0.5)" />
      <ModalContent
        display="flex"
        alignItems="center"
        justifyContent="center"
        background="background.2"
        rounded={{ base: "none", md: "24px" }}
        width="100%"
        maxWidth={{ base: "none", md: "700px" }}
        height={{ md: "auto", base: "100dvh" }}
        overflowY="scroll"
        overflowX="hidden"
        my={{ md: "32px", base: "0" }}
        mx="auto"
        boxShadow={{ md: "2xl", base: "none" }}
        gap="0"
      >
        <ModalHeader p={{ md: "32px", base: "24px 24px 32px" }} m="0" bg={{ md: "transparent", base: "backgound.1" }} zIndex={2} width="100%" borderBottom="1px solid" borderColor={{ md: "transparent", base: "border_color.1" }} position={{ md: "relative", base: "sticky" }}>
          <HStack
            width="100%"
            alignItems="flex-start"
            gap="24px"
            justify="space-between"
          >
            <Text fontSize={{ md: "26px", base: "24px" }} fontWeight="500" lineHeight="120%" letterSpacing="0%" color="text.1" fontFamily="var(--font_outfit)">Share This Property</Text>
            <Center as="button" width={{ md: "31px", base: "28px" }} rounded="md" _hover={{ bg: "background.1" }} aspectRatio={1} onClick={onClose}>
              <CloseIcon boxSize={{ md: "16px", base: "14px" }} width={{ md: "16px", base: "14ox" }} cursor={`pointer`} />
            </Center>
          </HStack>
        </ModalHeader>
        <Box flex="1" width="100%" p={{ md: "0 32px 32px", base: "0 24px 40px" }} bg="transparent" position="relative">
          <Stack flex="1" width="100%" justify="flex-start" gap="32px" className="var(--font_manrope)">
            <Flex gap={`16px`} direction={{base: `column`, md: `row`}}>
              <Center
                position={`relative`}
                aspectRatio={{base: `4 / 3`, md: `auto`}}
                w={{base: `100%`, md: `230px`}}
                borderRadius={`16px`}
                overflow={`hidden`}
              >
                {Boolean(property?.photos?.length) ? (
                  <Center w={`100%`} h={`100%`}>
                    <ImageSlider
                      images={property?.photos}
                      height={`200px`}
                      property_id={property.id}
                    />
                  </Center>
                ) : (
                  <Image
                    src={property?.photos?.[0]}
                    alt={property?.photos?.[0]}
                    fill
                    style={{objectFit: `cover`}}
                  />
                )}
              </Center>
              <Stack flex={`1`} gap={`12px`}>
                <Text fontWeight={`700`} fontSize={{ md: `24px`, base: "20px" }} lineHeight={`100%`} letterSpacing={`0%`}>
                  {formatToCurrency({amount: property?.price || 0})}
                  {property?.stay_duration && (
                    <Box
                      as={`span`}
                      color={`text.3`}
                      fontWeight={`400`}
                      fontSize={`18px`}
                    >{`/${property?.stay_duration}`}</Box>
                  )}
                </Text>
                <Text fontWeight={`400`} fontSize={`16px`} lineHeight={`100%`} letterSpacing={`0%`}>
                  {property?.name}
                </Text>
                <HStack color={`Green.1`} gap={`8px`} align="flex-start">
                    <LocationIcon baseColor="Green.1" boxSize={`16px`} />
                  <Text fontWeight={`400`} fontSize={`14px`} lineHeight={`120%`} letterSpacing={`0%`}>
                    {property?.address}
                  </Text>
                </HStack>
                <FeaturedAmenities property={property} />
              </Stack>
            </Flex>
            <SimpleGrid columns={2} gap={`16px 8px`}>
              {shareMethods?.map((method, i) => (
                <HStack
                  key={i}
                  p={`16px 18px`}
                  gap={`16px`}
                  borderRadius={`16px`}
                  border={`1px solid`}
                  borderColor={`border_color.1`}
                  color={`text.2`}
                  cursor={`pointer`}
                  transition={'.3s'}
                  _hover={{background: `background.3`}}
                  onClick={method.action}
                >
                  {method.icon}
                  <Text
                    className="var(--font_manrope)"
                    fontWeight={`500`}
                    fontSize={`16px`}
                    lineHeight={`100%`}
                    letterSpacing={`0%`}
                  >
                    {method.text}
                  </Text>
                </HStack>
              ))}
            </SimpleGrid>
          </Stack>
        </Box>
      </ModalContent>
    </Modal>
  );
};

export const SharePropertyComponent = ({property, isForWaitingList}: {property?: PropertyType; isForWaitingList?: boolean;}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  if (!property) return;

  return (
    <>
      <MotionButton
        variant="unstyled"
        layoutId="share-property-component"
        onClick={onOpen}
        width={{ md: "fit-content", base: "40px" }}
        height="40px"
        px={{ md: "8px", base: "0" }}
        display="flex"
        alignItems="center"
        justifyContent="center"
        gap="6px"
        bg={{ md: "transparent", base: "White" }}
        border={{ md: "none", base: "1px solid" }}
        borderColor="border_color.1"
        dropShadow={{ md: "none", base: "2px 3px 12px rgba(0, 0, 0, 0.08)" }}
        rounded={{ md: "0", base: "full" }}
      >
        <Image src="/images/icons/share.svg" alt="Share icon" width={24} height={24} objectFit='contain' />
        <Text display={{ md: "inline-block", base: "none" }}>Share</Text>
      </MotionButton>
      <ExpandedShareView isForWaitingList={isForWaitingList} onOpen={onOpen} onClose={onClose} isOpen={isOpen} property={property} />
    </>
  );
};
