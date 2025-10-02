import Otp from "../Otp";
import { AuthScreensProps } from "@/utils/types/general";



export default function ConfirmPhoneNumber({ selectScreen, screen }: AuthScreensProps) {

    return (
        <Otp 
            url={"https://expertlisting-a5870bda380c.herokuapp.com/api/v1/business/verify-phone-otp/"} 
            isProfessional
            screen={screen} 
            nextScreen="password-setup" 
            receivedFrom="phone"
            title="We’ve Sent You another Code!"
            selectScreen={selectScreen} 
            wrapperStyling={{ gap: "24px" }}
            otpResendStyling={{ mt: { md: "8px", base: "0" } }}
        />
    )
}