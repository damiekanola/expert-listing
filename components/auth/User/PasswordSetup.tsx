import { List, ListItem, Text, VStack } from "@chakra-ui/react";
import InputField from "../InputField";
import { useState } from "react";
import { FaCircle } from "react-icons/fa6";
import { AuthScreensProps } from "@/utils/types/general";


const PASSWORD_CONSTRAINTS = [
    "At least 8 characters",
    "Mix of letters or numbers",
    "At least one special character",
    "At least one lowercase letter and one uppercase letter"
];

export default function PasswordSetup({}: AuthScreensProps) {
    const [isShowingPassword, setIsShowingPassword] = useState(false);
    const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });
    
    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        if (!event.target) return;
        setPasswords((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const showPassword = () => {
        setIsShowingPassword(true);
    };
    const hidePassword = () => {
        setIsShowingPassword(false);
    }

    return (
        <VStack width="100%" gap="16px" pt={{ md: "40px", base: "24px" }} pb="24px">
            <InputField 
                id="create-password"
                name="oldPassword"
                inputType="password"
                value={passwords.oldPassword}
                placeholder="Create Password"
                onChange={handleChange}
                isPassword
                isShowingPassword={isShowingPassword}
                showPassword={showPassword}
                hidePassword={hidePassword}
            />
            <VStack width="100%" gap="10px">
                <InputField 
                    id="confirm-password"
                    name="newPassword"
                    inputType="password"
                    value={passwords.newPassword}
                    placeholder="Confirm Password"
                    onChange={handleChange}
                    isPassword
                    isShowingPassword={isShowingPassword}
                    showPassword={showPassword}
                    hidePassword={hidePassword}
                />
                <List display="flex" flexDirection="column" gap="10px" width="100%">
                    {
                        PASSWORD_CONSTRAINTS.map((constraint, key) => (
                            <ListItem  key={key} width="100%" display="flex" justifyContent="flex-start" alignItems="center" gap="8px" pl="8px" color="Grey.20">
                                <FaCircle size={4} width="4px" />
                                <Text flex="1" fontSize="12px" fontWeight="400" lineHeight="130%">{constraint}</Text>
                            </ListItem>
                        ))
                    }
                </List>
            </VStack>
        </VStack>
    )
}