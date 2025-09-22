import { VStack } from "@chakra-ui/react";
import Otp from "../Otp";
import { ProceedButton } from "../User";
import { AuthScreensProps } from "@/utils/types/general";



export default function ConfirmEmail({ selectScreen }: AuthScreensProps) {

    return (
        <VStack width="100%" gap="0">
            <Otp wrapperStyling={{ gap: "24px" }} otpResendStyling={{ mt: "24px" }} title="We’ve Sent You a Code!" />
            <ProceedButton onClick={selectScreen("check-phone-number")} />
        </VStack>
    )
}