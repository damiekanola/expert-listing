import Otp from "../Otp";
import { AuthScreensProps } from "@/utils/types/general";


export default function ConfirmEmail({ selectScreen }: AuthScreensProps) {

    return (
        <Otp wrapperStyling={{ gap: "24px" }} selectScreen={selectScreen} nextScreen="check-phone-number" otpResendStyling={{ mt: { md: "8px", base: "0" } }} title="We’ve Sent You a Code!" />
    )
}