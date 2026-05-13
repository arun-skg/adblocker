import { NetworkRule } from '@enterprise-adblocker/shared';
export declare class DNRConverter {
    static convert(rules: NetworkRule[]): chrome.declarativeNetRequest.Rule[];
}
