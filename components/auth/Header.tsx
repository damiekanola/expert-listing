import { ExpertListingLogo } from "@/components/assets";
import { Box, Button, Center, HStack } from "@chakra-ui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoMdClose } from "react-icons/io";



export default function SignUpHeader({ closeModal }: { closeModal: () => void }) {
    const router = useRouter();

    const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
        event.preventDefault();
        closeModal();
        router.push("/");
    };

    return (
        <Box bg="background.2" width="100%" height="fit-content" px={{ xl: "80px", lg: "40px", base: "24px" }} borderBottom="1px solid" borderColor="border_color.1">
            <HStack width="100%" maxWidth="2000px" mx="auto" justify="space-between" align="center" gap="24px" height={{ md: "72px", base: "56px" }}>
                <Center as={Link} href="/" onClick={handleClick} width="fit-content">
                    <ExpertListingLogo height={{ md: "22.12px", base: "17.2px" }} width="auto" baseColor="Green.2" />
                </Center>

                <Button onClick={closeModal} variant="unstyled" display="block" minWidth="none" width="fit-content" height="fit-content" rounded="md" color="Grey.2" _hover={{ bg: "background.1" }}>
                    <Center width={{ md: "32px", base: "24px" }} height={{ md: "32px", base: "24px" }} fontSize={{ md: "26px", base: "20px" }}>
                        <IoMdClose />
                    </Center>
                </Button>
            </HStack>
        </Box>
    );
};