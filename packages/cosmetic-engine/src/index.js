export class CosmeticEngine {
    static generateStyle(rules, domain) {
        const selectors = rules
            .filter(r => {
            if (r.isGeneric)
                return true;
            if (!r.domains)
                return false;
            return r.domains.some(d => domain === d || domain.endsWith('.' + d));
        })
            .filter(r => {
            if (!r.excludedDomains)
                return true;
            return !r.excludedDomains.some(d => domain === d || domain.endsWith('.' + d));
        })
            .map(r => r.selector);
        if (selectors.length === 0)
            return '';
        return `${selectors.join(', ')} { display: none !important; }`;
    }
}
