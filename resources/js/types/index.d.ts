import { Config } from 'ziggy-js';

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    business_name: string;
    phone_number: string;
    location: string;
    business: {
        id: number;
        name: string;
        email: string;
        phone: string;
        timezone: string;
        currency: string;
    };
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    ziggy: Config & { location: string };
};
