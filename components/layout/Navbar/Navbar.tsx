import {ExpertListingLogo} from '@/components/assets';
import {Box, Button, Center, HStack, Icon, Input, List, ListItem, Popover, PopoverContent, PopoverTrigger, Text, useDisclosure} from '@chakra-ui/react';
import Link from 'next/link';
import { IoCloseCircleOutline } from 'react-icons/io5';
import { BiSearch } from 'react-icons/bi';
import { useEffect, useRef, useState } from 'react';
import { LuMenu } from 'react-icons/lu';
import { NavbarTabletMenu } from './NavbarMenu';
import { IoMdClose } from 'react-icons/io';
import SignInAuth from '@/components/auth';

interface NavbarProps {
  isSticky?: boolean;
  id?: string;
  location: string;
  coordinates: {lng: number; lat: number;} | null;
  suggestions: {place_id: string; description: string}[];
  isSuggestionsOpen: boolean;
  errorFetchingSuggestions: string;
  handleSuggestionClick: (place: {place_id: string; description: string}, callback?: () => void) => void;
  removeLocation: () => void;
  handleLocationChange: (event: React.ChangeEvent<HTMLInputElement>, callback?: () => void) => void;
  submitFilters: () => void;
};

export const Navbar = ({
  id,
  isSticky = false,
  coordinates,
  location,
  suggestions,
  isSuggestionsOpen,
  handleSuggestionClick,
  handleLocationChange,
  removeLocation,
  submitFilters,
}: NavbarProps) => 
  {const containerRef = useRef<HTMLDivElement>(null);
  const [placeSuggestionsContainerWidth, setPlaceSuggestionsContainerWidth] = useState(0);

  const [isDisplayingMenu, setIsDisplayingMenu] = useState(false);

  const { isOpen, onOpen, onClose } = useDisclosure();

  const openMenu = () => {
    setIsDisplayingMenu(true);
  };
  const closeMenu = () => {
    setIsDisplayingMenu(false);
  };
  
  const handleSubmit: React.FormEventHandler<HTMLElement> = (event) => {
    event.preventDefault();
    submitFilters();
  };

  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(88);

  useEffect(() => {
    if (!headerRef.current) return;
    setHeaderHeight(headerRef.current.offsetHeight);

    if (!containerRef.current) return;
    setPlaceSuggestionsContainerWidth(containerRef.current.offsetWidth);
  }, []);

  return (
    <Box id={id} width="100%" zIndex={isDisplayingMenu ? 4 : isSticky ? 2 : 1} position={isDisplayingMenu || isSticky ? "sticky" : "relative"} maxHeight={`${headerHeight}px`} top="0">
      <Box ref={headerRef} width="100%" bg="background.2" borderBottom="1px solid" borderColor="border_color.1" px={{ xl: "80px", lg: "40px", base: "24px" }} py="20px" zIndex={2} display={{ md: "block", base: "none" }}>
        <HStack width="100%" maxWidth="1360px" mx="auto" gap="24px" justifyContent="space-between">
          <HStack flex="1" justify="flex-start" gap={{ xl: "40px", base: "24px" }}>
            <Center as={Link} href="/">
              <ExpertListingLogo baseColor="brand_color" height="22px" width="auto" />
            </Center>
            <Box position="relative" flex="1" maxWidth="360px">
              <Popover placement="bottom-start" isOpen={isOpen && isSuggestionsOpen} onOpen={onOpen} onClose={onClose}>
                <PopoverTrigger>
                  <HStack as="form" ref={containerRef} onSubmit={handleSubmit} flex="1" gap="0" pl="3px" pr="2px" height="44px" rounded="full" border="1px solid" borderColor="border_color.1" bg="background.1">
                    <Input 
                      onChange={(event) => handleLocationChange(event, onOpen)} 
                      value={location} 
                      variant="unstyled" 
                      flex="1" 
                      placeholder="Location" 
                      fontSize="16px" 
                      px="16px" 
                      color="#1E1E1E" 
                      bg="transparent" 
                      border="none" 
                      outline="0" 
                      _focus={{ outline: "0" }} 
                    />
                      {
                        location || coordinates?.lng || coordinates?.lat ?
                          <Button onClick={removeLocation} display="flex" variant="unstyled" alignItems="center" justifyContent="center" type="button" minWidth="24px" width="24px" height="24px" mr="12px" color="#343330">
                            <IoCloseCircleOutline size={20} />
                          </Button> :
                          null
                      }
                    <Button variant="unstyled" type="submit" display="flex" alignItems="center" justifyContent="center" minWidth="36px" width="36px" height="36px" rounded="full" bg="Green.2" color="White">
                      <BiSearch size={20} width="20px" />
                    </Button>
                  </HStack>
                </PopoverTrigger>
                <PopoverContent
                    zIndex={2}
                    bg="transparent" 
                    m="0" 
                    outline="0" 
                    border="0" 
                    width="fit-content" 
                    boxShadow="none" 
                    dropShadow="none" 
                    _focus={{ boxShadow: 'none', outline: 'none' }}
                >
                  <List
                    width={`${placeSuggestionsContainerWidth}px`}
                    overflowY="auto"
                    bg="background.2"
                    shadow="lg"
                    transition="0.3s ease-in-out"
                    zIndex={1}
                    boxShadow="md"
                    borderRadius="16px"
                    borderWidth="0.5px"
                    borderColor="border_color.1"
                  >
                    {
                      suggestions.map(place => (
                        <ListItem
                          key={place.place_id}
                          width="100%"
                          borderTop="1px solid"
                          borderColor="border_color.1"
                          _first={{ borderTop: "0" }}
                        >
                          <Button
                            variant="unstyled"
                            display="flex"
                            alignItems="center"
                            justifyContent="flex-start"
                            p="8px 24px"
                            width="100%"
                            minHeight="48px"
                            maxHeight="none"
                            rounded="none"
                            color="Grey.2"
                            _hover={{bg: "background.1"}}
                            onClick={() => handleSuggestionClick(place, onClose)}
                          >
                            <Text fontSize="13px" fontWeight="500" textAlign="left" whiteSpace="wrap">{place.description}</Text>
                          </Button>
                        </ListItem>
                      ))
                    }
                  </List>
                </PopoverContent>
              </Popover>
            </Box>
          </HStack>

          <HStack display={{ lg: "flex", base: "none" }} gap="14px">
            <HStack gap="24px">
              {
                [{title: "Developers", href: "/"}, {title: "Snagging", href: "/"}, {title: "Post Listing", href: "/"}].map(({ title, href }) => (
                  <Center 
                    key={title}
                    as={Link} 
                    href={href} 
                    px="8px"
                    height="28px"
                    position="relative"
                    _after={{
                      content: '""',
                      position: `absolute`,
                      width: `100%`,
                      transform: `scaleX(0)`,
                      height: `2px`,
                      top: "100%",
                      left: `0`,
                      marginTop: `6px`,
                      borderRadius: `2px 2px 0px 0px`,
                      backgroundColor: `brand_color`,
                      transition: `transform 0.25s ease-out`,
                      transformOrigin: `bottom center`,
                    }}
                    _hover={{
                      _after: {
                        transform: `scaleX(1)`,
                        transformOrigin: `bottom center`,
                      },
                    }}
                  >
                    <Text fontSize="16px" fontWeight="500" color="Grey.2">{title}</Text>
                  </Center>
                ))
              }
            </HStack>
            <SignInAuth />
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