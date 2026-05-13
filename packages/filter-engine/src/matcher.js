export class RuleMatcher {
    genericRules = [];
    domainSpecificRules = new Map();
    constructor(rules) {
        rules.forEach(rule => {
            if (!rule.domains || rule.domains.length === 0) {
                this.genericRules.push(rule);
            }
            else {
                rule.domains.forEach(domain => {
                    const domainRules = this.domainSpecificRules.get(domain) || [];
                    domainRules.push(rule);
                    this.domainSpecificRules.set(domain, domainRules);
                });
            }
        });
    }
    match(url, resourceType, domain) {
        // Check domain specific rules first (exact and parent domains)
        const parts = domain.split('.');
        for (let i = 0; i < parts.length - 1; i++) {
            const d = parts.slice(i).join('.');
            const specificRules = this.domainSpecificRules.get(d);
            if (specificRules) {
                for (const rule of specificRules) {
                    if (this.isMatch(rule, url, resourceType, domain))
                        return rule;
                }
            }
        }
        // Check generic rules
        for (const rule of this.genericRules) {
            if (this.isMatch(rule, url, resourceType, domain))
                return rule;
        }
        return null;
    }
    isMatch(rule, url, resourceType, domain) {
        if (rule.excludedDomains) {
            for (const excluded of rule.excludedDomains) {
                if (domain === excluded || domain.endsWith('.' + excluded))
                    return false;
            }
        }
        if (rule.resourceTypes && !rule.resourceTypes.includes(resourceType))
            return false;
        if (rule.isRegex) {
            const regex = new RegExp(rule.pattern.slice(1, -1));
            return regex.test(url);
        }
        else {
            // Improved EasyList-style matching
            let pattern = rule.pattern;
            let matchStart = false;
            if (pattern.startsWith('||')) {
                pattern = pattern.substring(2);
                matchStart = true;
            }
            const sanitizedPattern = pattern.replace(/\^/g, '');
            const index = url.indexOf(sanitizedPattern);
            if (index === -1)
                return false;
            if (matchStart) {
                // Must be at the beginning of a domain
                const urlObj = new URL(url);
                const host = urlObj.hostname;
                if (!(host === sanitizedPattern || host.endsWith('.' + sanitizedPattern))) {
                    return false;
                }
            }
            return true;
        }
    }
}
