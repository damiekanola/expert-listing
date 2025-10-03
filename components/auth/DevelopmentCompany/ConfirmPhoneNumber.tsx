import { BASE_URL } from "@/app/api/auth";
import Otp from "../Otp";
import { AuthScreensProps } from "@/utils/types/general";



export default function ConfirmPhoneNumber({ selectScreen, screen }: AuthScreensProps) {

    return (
        <Otp 
            url={`${BASE_URL}/business/verify-phone-otp/`}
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