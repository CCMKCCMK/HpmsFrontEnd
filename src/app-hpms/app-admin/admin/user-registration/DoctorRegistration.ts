export interface DoctorRegistration {
    isEdit?: boolean;
    firstName: string | null;
    lastName: string | null;
    name?: string;
    dateOfBirth: string;
    gender: string | null;
    phone: string | null;
    email: string | null;
    age: number;
    loginId: number;
    roleId: number;
    roleName: string | null;
    stateId: string | null;
    cityId: number;
    loginAddress: string;
    isActive: boolean;
    userPassword: string | null;
}