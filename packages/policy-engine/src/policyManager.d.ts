import { Policy } from '@enterprise-adblocker/shared';
export declare class PolicyManager {
    private currentPolicy;
    loadPolicy(): Promise<Policy | null>;
}
