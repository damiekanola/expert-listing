import { AuthScreensProps } from "@/utils/types/general";
import Otp from "../Otp";


export default function ConfirmOTP({ screen, selectScreen }: AuthScreensProps) {

    return (
        <Otp 
            url={"https://expertlisting-a5870bda380c.herokuapp.com/api/v1/auth/verify-professional-otp/"} 
            screen={screen} 
            nextScreen="password-setup" 
            selectScreen={selectScreen} 
            wrapperStyling={{ gap: "14px", pt: "16px" }} 
        />
    )
}