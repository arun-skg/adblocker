import { CosmeticParser } from '@enterprise-adblocker/rule-parser';
const applyCosmeticRules = (rules) => {
    const parsedRules = rules.map(r => CosmeticParser.parse(r)).filter(Boolean);
    const style = document.createElement('style');
    const selectors = parsedRules
        .filter(r => {
        if (r?.isGeneric)
            return true;
        const domain = window.location.hostname;
        return r?.domains?.some(d => domain.endsWith(d)) && !r?.excludedDomains?.some(d => domain.endsWith(d));
    })
        .map(r => r?.selector);
    if (selectors.length > 0) {
        style.textContent = `${selectors.join(', ')} { display: none !important; }`;
        document.documentElement.appendChild(style);
    }
};
applyCosmeticRules(['##.ad-banner', 'example.com###sponsored-post']);
