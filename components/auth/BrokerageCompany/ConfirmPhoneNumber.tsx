
import Otp from "../Otp";
import { AuthScreensProps } from "@/utils/types/general";



export default function ConfirmPhoneNumber({ selectScreen }: AuthScreensProps) {

    return (
        <Otp wrapperStyling={{ gap: "24px" }} selectScreen={selectScreen} nextScreen="register" otpResendStyling={{ mt: { md: "8px", base: "0" } }} receivedFrom="phone" title="We’ve Sent You another Code!" />
    )
}