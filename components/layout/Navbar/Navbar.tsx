import {ExpertListingLogo} from '@/components/assets';
import {Box, Button, Center, HStack, Icon, Input, List, ListItem, Text} from '@chakra-ui/react';
import Link from 'next/link';
import { IoCloseCircleOutline } from 'react-icons/io5';
import { BiSearch } from 'react-icons/bi';
import { useRouter } from 'next/navigation';
import { useContext, useEffect, useRef, useState } from 'react';
import { CustomerContext } from '@/app/context';
import { useGetAddressAutoComplete } from '@/components/home/ListingFilter/PlaceSelection';
import { LuMenu } from 'react-icons/lu';
import { NavbarTabletMenu } from './NavbarMenu';
import { IoMdClose } from 'react-icons/io';
import { formatObjectEntriesToQuery } from '@/utils/formatting/string';
import { Filters } from '@/utils/types/general';

interface NavbarProps {
  isSticky?: boolean;
  refetch?: () => void;
  filters?: React.MutableRefObject<Filters>;
  id?: string;
};

export const Navbar = ({
  id,
  isSticky = false,
  refetch,
  filters
}: NavbarProps) => {

  const router = useRouter();
  const { type: transactionType } = useContext(CustomerContext);
  const [location, setLocation] = useState("");
  const [coordinates, setCoordinates] = useState<{lat: number; lng: number}|null>(null);
  const [isDisplayingMenu, setIsDisplayingMenu] = useState(false);

  const openMenu = () => {
    setIsDisplayingMenu(true);
  };
  const closeMenu = () => {
    setIsDisplayingMenu(false);
  };

  const clearLocation = () => {
    setLocation("");
    setCoordinates(null);
  };
  
  const handleSubmit: React.FormEventHandler<HTMLElement> = (event) => {
    event.preventDefault();
    
    const values = {
      location,
      longitude: coordinates?.lng,
      latitude: coordinates?.lat,
      transaction_type: transactionType,
      min_price: filters?.current?.prices?.min,
      max_price: filters?.current?.prices?.max,
      min_bedrooms: filters?.current?.bedrooms?.min,
      max_bedrooms: filters?.current?.bedrooms?.max,
      min_bathrooms: filters?.current?.bathrooms?.min,
      max_bathrooms: filters?.current?.bathrooms?.max,
      listing_type: filters?.current?.listingTypes,
      property_type: filters?.current?.propertyTypes
    };

    const query = Object
      .entries(values)
      .filter(([key, value]) => Boolean(key) && Boolean(value))
      .map(formatObjectEntriesToQuery)
      .filter((value) => Boolean(value))
      .join("&");
    router.push(`/search?${query}`);

    if (refetch) refetch();
  };

  const removeLocation = () => {
    setLocation('');
    setCoordinates(null);
  };

  const selectPlace = async (place: {place_id: string; description: string}) => {
    if (!place.place_id) return;

    try {
    const {Place} = (await google.maps.importLibrary('places')) as google.maps.PlacesLibrary;

      const placeInstance = new Place({
        id: place.place_id,
        requestedLanguage: 'en',
      });

      await placeInstance.fetchFields({
        fields: ['location', 'displayName'],
      });

      if (placeInstance.location) {
        const lat = placeInstance.location.lat();
        const lng = placeInstance.location.lng();
        setCoordinates({lat, lng});
        setLocation(place.description);
      } else {
        console.error('No location data found for place');
      }
    } catch (error) {
      console.error('Error with new Places API:', error);
    }
  };

  const wrapRef = useRef<HTMLDivElement>(null);
  const { error, results, isSugOpen, handleInputChange, handleSuggestionClick } = useGetAddressAutoComplete({setInputValue: setLocation, removeLocation, onPlaceSelect: selectPlace, wrapRef});

  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(88);

  useEffect(() => {
    if (!filters?.current) return;
    const { coordinates, location: address = "Lagos" } = filters.current;
    
    setCoordinates(typeof coordinates?.lng === 'number' && typeof coordinates?.lat === 'number' ? coordinates : null);
    setLocation(address);
  }, [router, filters]);

  useEffect(() => {
    if (!headerRef.current) return;
    setHeaderHeight(headerRef.current.offsetHeight);
  }, []);

  return (
    <Box id={id} width="100%" zIndex={isDisplayingMenu ? 4 : isSticky ? 2 : 1} position={isDisplayingMenu || isSticky ? "sticky" : "relative"} maxHeight={`${headerHeight}px`} top="0">
      <Box ref={headerRef} width="100%" bg="background.2" borderBottom="1px solid" borderColor="border_color.1" px={{ xl: "80px", lg: "40px", base: "24px" }} py="20px" zIndex={2} display={{ md: "block", base: "none" }}>
        <HStack width="100%" maxWidth="2000px" mx="auto" gap="24px" justifyContent="space-between">
          <HStack flex="1" justify="flex-start" gap={{ xl: "40px", base: "24px" }}>
            <Center as={Link} href="/">
              <ExpertListingLogo color="Green.2" height="22px" width="auto" />
            </Center>
            <Box position="relative" flex="1" maxWidth="360px">
              <HStack as="form" onSubmit={handleSubmit} flex="1" gap="0" pl="3px" pr="2px" height="44px" rounded="full" border="1px solid" borderColor="border_color.1" bg="background.1">
                <Input onChange={handleInputChange} value={location} variant="unstyled" flex="1" placeholder="Location" fontSize="16px" px="16px" color="#1E1E1E" bg="transparent" border="none" outline="0" _focus={{ outline: "0" }} />
                  {
                    location || coordinates?.lng || coordinates?.lat ?
                      <Button onClick={clearLocation} display="flex" variant="unstyled" alignItems="center" justifyContent="center" type="button" minWidth="24px" width="24px" height="24px" mr="12px" color="#343330">
                        <IoCloseCircleOutline size={20} />
                      </Button> :
                    null
                  }
                <Button variant="unstyled" type="submit" display="flex" alignItems="center" justifyContent="center" minWidth="36px" width="36px" height="36px" rounded="full" bg="Green.2" color="White">
                  <BiSearch size={20} width="20px" />
                </Button>
              </HStack>
              <List
                position="absolute"
                top="calc(100% + 10px)"
                left="0"
                width="100%"
                overflowY="auto"
                bg="background.2"
                shadow="lg"
                display={error ? "none" : "block"}
                pointerEvents={isSugOpen ? 'initial' : 'none'}
                opacity={isSugOpen ? 1 : 0}
                transform={`translateY(${isSugOpen ? '0px' : '10px'})`}
                transition="0.3s ease-in-out"
                zIndex={1}
                boxShadow="md"
                borderRadius="16px"
                borderWidth="0.5px"
                borderColor="border_color.1"
                overflow="hidden"
                mt={1}
              >
                {
                  results.map(place => (
                    <ListItem
                      key={place.place_id}
                      py="8px"
                      px="24px"
                      minH="48px"
                      display="flex"
                      alignItems="center"
                      borderTop="1px solid"
                      borderColor="border_color.1"
                      _first={{ borderTop: "0" }}
                      _hover={{bg: 'background.1'}}
                      color="Grey.2"
                      cursor="pointer"
                      onClick={() => handleSuggestionClick(place)}
                    >
                      <Text fontSize="13px" fontWeight="500">{place.description}</Text>
                    </ListItem>
                  ))
                }
              </List>
            </Box>
          </HStack>

          <HStack display={{ lg: "flex", base: "none" }} gap="14px">
            <HStack gap="24px">
              {
                [{title: "Developers", href: "/"}, {title: "Snagging", href: "/"}, {title: "Post Listing", href: "/"}].map(({ title, href }) => (
                  <Center key={title} as={Link} href={href} p="8px">
                    <Text fontSize="16px" fontWeight="500" color="Grey.2">{title}</Text>
                  </Center>
                ))
              }
            </HStack>
            <Center height="40px" px="18px" bg="Green.2" color="White" rounded="full">
              <Text fontSize="16px" fontWeight="500" lineHeight="140%">Sign In</Text>
            </Center>
          </HStack>

          <HStack display={{ lg: "none", base: "flex" }} justifyContent="flex-end" gap="8px">
              <Center height="40px" color="Grey.2" fontSize="16px" fontWeight="500" lineHeight="140%">List your Property</Center>
              <Center onClick={isDisplayingMenu ? closeMenu : openMenu} as="button" width="40px" height="40px" color="Grey.2">
                <Icon as={isDisplayingMenu ? IoMdClose : LuMenu} size={24} width="24px" />
              </Center>
          </HStack>
        </HStack>
      </Box>
      <NavbarTabletMenu headerHeight={headerHeight} isShowingHeaderMenu={isDisplayingMenu} hideHeaderMenu={closeMenu} />
    </Box>
  );
};
