import { AuthScreensProps } from "@/utils/types/general";
import PasswordHandler from "../PasswordHandler";

export default function PasswordSetup(props: AuthScreensProps) {

    return (
        <PasswordHandler {...props} isProfessional containerStyling={{ pt: "0" }} title="Secure your Account" nextScreen="register" />
    )
}