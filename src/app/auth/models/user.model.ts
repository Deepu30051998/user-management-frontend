export interface UserModel {
    id: string;
    createdAt: string;
    updatedAt: string;
    enable: boolean;
    status: string;
    phoneNumber: string;
    password: string;
    email: string;
    dob: string;
    address: UserAddress
    name: string
}

export interface UserAddress {
    city: string;
    district: string;
    state: string;
    country: string;
}

export interface UserRequestModel {
    email: string;
    password: string;
    name: string;
    confirmPassword: string;
    phoneNumber:string;
}