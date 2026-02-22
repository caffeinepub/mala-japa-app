import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface DeityProfile {
    name: string;
    language: Language;
    photo: ExternalBlob;
}
export enum Language {
    hindi = "hindi",
    gujarati = "gujarati",
    english = "english"
}
export interface backendInterface {
    createProfile(name: string, photo: ExternalBlob, language: Language): Promise<void>;
    getDailyReport(deityName: string): Promise<Array<[bigint, bigint]>>;
    getProfileDetails(deityName: string): Promise<DeityProfile>;
    getProfiles(): Promise<Array<string>>;
    getWeeklyReport(deityName: string): Promise<bigint>;
    incrementPrayerCount(deityName: string): Promise<bigint>;
    switchProfile(deityName: string): Promise<void>;
}
