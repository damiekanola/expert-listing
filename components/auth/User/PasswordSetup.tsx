import { AuthScreensProps } from "@/utils/types/general";
import PasswordHandler from "../PasswordHandler";


export default function PasswordSetup(props: AuthScreensProps) {

    return (
        <PasswordHandler {...props} nextScreen="sign-in" />
    )
}