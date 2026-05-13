export declare enum RuleType {
    NETWORK = "NETWORK",
    COSMETIC = "COSMETIC",
    SCRIPTLET = "SCRIPTLET"
}
export declare enum ResourceType {
    SCRIPT = "script",
    IMAGE = "image",
    MEDIA = "media",
    XHR = "xmlhttprequest",
    FETCH = "fetch",
    WEBSOCKET = "websocket",
    PING = "ping",
    IFRAME = "sub_frame",
    FONT = "font",
    STYLESHEET = "stylesheet",
    OBJECT = "object",
    BEACON = "beacon",
    OTHER = "other"
}
export interface NetworkRule {
    id: string;
    pattern: string;
    isRegex: boolean;
    resourceTypes?: ResourceType[];
    domains?: string[];
    excludedDomains?: string[];
    action: 'block' | 'allow' | 'redirect';
    redirectUrl?: string;
}
export interface CosmeticRule {
    id: string;
    selector: string;
    domains?: string[];
    excludedDomains?: string[];
    isGeneric: boolean;
}
export interface ScriptletRule {
    id: string;
    scriptletName: string;
    args: string[];
    domains?: string[];
}
export interface Policy {
    enterpriseId: string;
    allowlist: string[];
    denylist: string[];
    locked: boolean;
    telemetryEnabled: boolean;
}
