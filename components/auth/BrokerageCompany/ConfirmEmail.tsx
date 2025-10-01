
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
            url="https://expertlisting-a5870bda380c.herokuapp.com/api/v1/business/verify-email-otp/"
        />
    )
}