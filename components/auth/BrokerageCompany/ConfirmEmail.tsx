
import { BASE_URL } from "@/app/api/auth";
import Otp from "../Otp";
import { AuthScreensProps } from "@/utils/types/general";



export default function ConfirmEmail({ selectScreen }: AuthScreensProps) {

    return (
        <Otp 
            isProfessional
            selectScreen={selectScreen} 
            nextScreen="check-phone-number" 
            wrapperStyling={{ gap: "24px" }} 
            otpResendStyling={{ mt: { md: "8px", base: "0" } }} 
            title="We’ve Sent You a Code!" 
            url={`${BASE_URL}/business/verify-email-otp/`}
        />
    )
}