import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: Time;
}
export interface CompanyInfo {
    email: string;
    address: string;
    phone: string;
}
export interface backendInterface {
    getAllContactSubmissions(adminPassword: string): Promise<Array<ContactSubmission>>;
    getCompanyInfo(): Promise<CompanyInfo>;
    getPageVisitCount(): Promise<bigint>;
    recordPageVisit(): Promise<void>;
    submitContactForm(name: string, email: string, company: string, message: string): Promise<void>;
    updateCompanyInfo(adminPassword: string, address: string, phone: string, email: string): Promise<void>;
}
