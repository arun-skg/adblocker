import { ResourceType } from '@enterprise-adblocker/shared';
export class NetworkParser {
    static parse(line) {
        if (!line || line.startsWith('!') || line.startsWith('['))
            return null;
        let pattern = line;
        let options = [];
        const parts = line.split('$');
        if (parts.length > 1) {
            pattern = parts[0];
            options = parts[1].split(',');
        }
        const rule = {
            id: Math.random().toString(36).substr(2, 9),
            pattern,
            isRegex: pattern.startsWith('/') && pattern.endsWith('/'),
            action: 'block',
        };
        options.forEach(opt => {
            if (opt === 'script') {
                rule.resourceTypes = rule.resourceTypes || [];
                rule.resourceTypes.push(ResourceType.SCRIPT);
            }
            else if (opt.startsWith('domain=')) {
                const domains = opt.substring(7).split('|');
                rule.domains = domains.filter(d => !d.startsWith('~'));
                rule.excludedDomains = domains.filter(d => d.startsWith('~')).map(d => d.substring(1));
            }
        });
        return rule;
    }
}
