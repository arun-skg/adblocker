import { CosmeticRule } from '@enterprise-adblocker/shared';

export class CosmeticParser {
  static parse(line: string): CosmeticRule | null {
    if (!line || !line.includes('##')) return null;

    const parts = line.split('##');
    const domainPart = parts[0];
    const selector = parts[1];

    if (!selector) return null;

    const rule: CosmeticRule = {
      id: Math.random().toString(36).substr(2, 9),
      selector,
      isGeneric: domainPart === '',
    };

    if (domainPart) {
      const domains = domainPart.split(',');
      rule.domains = domains.filter(d => !d.startsWith('~'));
      rule.excludedDomains = domains.filter(d => d.startsWith('~')).map(d => d.substring(1));
    }

    return rule;
  }
}
