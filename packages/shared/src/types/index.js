export var RuleType;
(function (RuleType) {
    RuleType["NETWORK"] = "NETWORK";
    RuleType["COSMETIC"] = "COSMETIC";
    RuleType["SCRIPTLET"] = "SCRIPTLET";
})(RuleType || (RuleType = {}));
export var ResourceType;
(function (ResourceType) {
    ResourceType["SCRIPT"] = "script";
    ResourceType["IMAGE"] = "image";
    ResourceType["MEDIA"] = "media";
    ResourceType["XHR"] = "xmlhttprequest";
    ResourceType["FETCH"] = "fetch";
    ResourceType["WEBSOCKET"] = "websocket";
    ResourceType["PING"] = "ping";
    ResourceType["IFRAME"] = "sub_frame";
    ResourceType["FONT"] = "font";
    ResourceType["STYLESHEET"] = "stylesheet";
    ResourceType["OBJECT"] = "object";
    ResourceType["BEACON"] = "beacon";
    ResourceType["OTHER"] = "other";
})(ResourceType || (ResourceType = {}));
