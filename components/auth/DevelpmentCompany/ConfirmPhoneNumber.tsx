import { VStack } from "@chakra-ui/react";
import Otp from "../Otp";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";



export default function ConfirmPhoneNumber({ selectScreen }: AuthScreensProps) {

    return (
        <VStack width="100%" gap="0">
            <Otp wrapperStyling={{ gap: "24px" }} otpResendStyling={{ mt: "24px" }} receivedFrom="phone" title="We’ve Sent You another Code!" />
            <ProceedButton onClick={selectScreen("register")} />
        </VStack>
    )
}