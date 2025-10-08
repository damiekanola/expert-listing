import { getAuthHeaders } from "@/utils/getters/auth";
import { User } from "@/utils/types/general";
import axios from "axios";

type BusinessDetails = {
    name: string;
    company_email: string;
    website: string;
    years_in_business: number;
    location: string;
    alternate_phone_number: string;
    registration_number: string;
    logo: string;
    kyc: {
        cac_document: string;
        personal_id: string;
    };
};

export interface Result {
    access: string;
    refresh: string;
    user: {
        id: string;
        email: string;
        first_name: string;
        last_name: string;
        phone_number: string;
        is_email_verified: boolean;
        is_phone_verified: boolean;
        two_factor_enabled: boolean;
        profile_image: string | null;
        date_of_birth: string | null;
        created_at: string;
        updated_at: string;
    }
};

export interface BusinessResult {
    details: string;
    data: {
        id: number;
        kyc: {
            id: number;
            deleted_at: string | null;
            created_at: string | null;
            updated_at: string | null;
            cac_document: string;
            personal_id: string;
            business: number;
        };
        deleted_at: string | null;
        created_at: string | null;
        updated_at: string | null;
        business_email: string;
        industry: string;
        whatsapp_no: string;
        country_code: string;
        name: string;
        company_email: string;
        website: string;
        years_in_business: number;
        location: string;
        alternate_phone_number: string;
        registration_number: string;
        logo: string;
        is_email_verified: boolean;
        is_phone_number_verified: boolean;
    }
};

export interface FileResult {
    file_url: string; 
    message: string;
};

export interface ProfessionalResult {
    message: string;
    access: string;
    refresh: string;
    user: {
        first_name: string;
        last_name: string;
        email: string;
        user_type: string;
    };
    business: {
        id: number;
        kyc: string | null;
        deleted_at: string | null;
        created_at: string;
        updated_at: string;
        business_email: string | null;
        industry: string;
        whatsapp_no: string | null;
        country_code: string;
        name: string | null;
        company_email: string | null;
        website: string | null;
        years_in_business: number;
        location: string | null;
        alternate_phone_number: string | null;
        registration_number: string | null;
        logo: string | null;
        is_email_verified: boolean;
        is_phone_number_verified: boolean;
    };
};


interface UserParams {first_name: string; last_name: string; email: string; user_type: string;};
interface ProfessionalUser extends UserParams { business: { industry: string; }; }

export const BASE_URL = "https://expertlisting-a5870bda380c.herokuapp.com/api/v1";

export const createBusiness = (values: ProfessionalUser) => new Promise<Result>(async (resolve, reject) => {
    try {
        const url = `${BASE_URL}/auth/professional-register/`;
        const response = await axios.post(url, { ...values, whatsapp_no: "08105652062", country_code: "+234" }, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const getUserDetail = () => new Promise<User>(async (resolve, reject) => {
    try {
        const url = `${BASE_URL}/auth/profile/`;
        const response = await axios.get(url, { headers: getAuthHeaders() });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const registerBusiness = (values: BusinessDetails) => new Promise<BusinessResult>(async (resolve, reject) => {
    try {
        const url = `${BASE_URL}/business/`;
        const response = await axios.patch(url, values, {
            headers: getAuthHeaders()
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const registerUser = (values: UserParams) => new Promise<Result>(async (resolve, reject) => {
    try {
        const url = `${BASE_URL}/auth/register/`;
        const response = await axios.post(url, values, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const sendOTPToWhatsappNumber = (whatsapp_no: string) => new Promise(async function(resolve, reject) {
    try {
        const result = await axios.post(`${BASE_URL}/business/resend-phone-otp/`, { whatsapp_no }, { headers: getAuthHeaders() });
        resolve(result.data);
    } catch (error) {
        reject(error);
    }
})

export const setUpPassword = (values: { email: string; password1: string; password2: string; }) => new Promise<{ message: string }>(async (resolve, reject) => {
    try {
        const url = `${BASE_URL}/auth/set-password/`
        const response = await axios.post(url, values, {
            headers: getAuthHeaders(),
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const signIn = (values: { email: string; password: string; }) => new Promise<Result>(async (resolve, reject) => {
    try {
        const url = `${BASE_URL}/auth/professional-login/`;
        const response = await axios.post(url, values, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const submitGoogleAccessToken = (access_token: string) => new Promise<Result>(async (resolve, reject) => {
    try {
        const response = await axios.post(`${BASE_URL}/auth/google/`, { access_token, user_type: "customer" }, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        resolve(response.data);
    } catch (error) {
        reject(error);
    }
});

export const submitOTP = ({ url, ...values }: { url: string, otp: string; email?: string; phone_number?: string; }) => new Promise(async (resolve, reject) => {
    try {
        const response = await axios.post(url, values, { 
            headers: getAuthHeaders() 
        });
        resolve(response.data);
    } catch (error) {
        reject(error)
    }
});

export const uploadFile = ({ file, field, handleProgress }: { file?: File | null; field?: string; handleProgress?: (value: number, field?: string) => void; }) => new Promise<FileResult>(async (resolve, reject) => {
    try {
        if (!file) return reject(new Error("No file provided"));

        const formData = new FormData();
        formData.append('file', file, file.name);

        const url = `${BASE_URL}/storage/upload/`;

        const xhr = new XMLHttpRequest();


        xhr.upload.addEventListener('progress', function(event) {
            if (!event.lengthComputable || !handleProgress) return;
            const percent = Math.round((event.loaded / event.total) * 100);
            handleProgress(percent, field)
        });

        xhr.addEventListener('load', function() {
            if (handleProgress) handleProgress(100, field);
            resolve(xhr.response);
        });

        xhr.addEventListener('error', function(error) {
            if (handleProgress) handleProgress(0, field);
            reject(error)
        });

        xhr.responseType = 'json';
        xhr.open('POST', url, true);
        xhr.send(formData);
    } catch (error) {
        const modifiedError = (error as Error);
        modifiedError.cause = "Upload Error";
        reject(modifiedError);
    }
});