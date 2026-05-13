import { DNRConverter } from '@enterprise-adblocker/core-engine';
import { NetworkParser } from '@enterprise-adblocker/rule-parser';
chrome.runtime.onInstalled.addListener(async () => {
    const rawRules = [
        '||doubleclick.net^$script',
        '||google-analytics.com^',
    ];
    const parsedRules = rawRules.map(r => NetworkParser.parse(r)).filter(Boolean);
    const dnrRules = DNRConverter.convert(parsedRules);
    await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: dnrRules.map(r => r.id),
        addRules: dnrRules,
    });
});
