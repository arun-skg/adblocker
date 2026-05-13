import { NetworkRule, ResourceType } from '@enterprise-adblocker/shared';
export declare class RuleMatcher {
    private genericRules;
    private domainSpecificRules;
    constructor(rules: NetworkRule[]);
    match(url: string, resourceType: ResourceType, domain: string): NetworkRule | null;
    private isMatch;
}
