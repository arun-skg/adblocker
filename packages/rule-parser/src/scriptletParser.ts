import { ScriptletRule } from '@enterprise-adblocker/shared';

export class ScriptletParser {
  static parse(line: string): ScriptletRule | null {
    if (!line || !line.includes('##+js')) return null;

    const parts = line.split('##+js');
    const domainPart = parts[0];
    const scriptletPart = parts[1];

    const match = scriptletPart.match(/\(([^,]+)(?:,\s*(.*))?\)/);
    if (!match) return null;

    const scriptletName = match[1].trim();
    const args = match[2] ? match[2].split(',').map(s => s.trim().replace(/^['"]|['"]$/g, '')) : [];

    const rule: ScriptletRule = {
      id: Math.random().toString(36).substr(2, 9),
      scriptletName,
      args,
    };

    if (domainPart) {
      rule.domains = domainPart.split(',');
    }

    return rule;
  }
}
