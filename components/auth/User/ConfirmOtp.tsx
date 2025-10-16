import { AuthScreensProps } from "@/utils/types/general";
import Otp from "../Otp";
import { BASE_URL } from "@/app/api/auth";


export default function ConfirmOTP({ screen, selectScreen }: AuthScreensProps) {

    return (
        <Otp 
            url={`${BASE_URL}/auth/verify-professional-otp/`} 
            screen={screen} 
            nextScreen="password-setup" 
            selectScreen={selectScreen} 
            wrapperStyling={{ gap: "14px", pt: "16px" }} 
        />
    )
}