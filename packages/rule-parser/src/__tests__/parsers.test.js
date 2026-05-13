import { describe, it, expect } from 'vitest';
import { NetworkParser } from '../networkParser';
import { CosmeticParser } from '../cosmeticParser';
describe('Rule Parser', () => {
    it('should parse basic network rules', () => {
        const rule = NetworkParser.parse('||ads.example.com^$script,domain=example.org');
        expect(rule?.pattern).toBe('||ads.example.com^');
        expect(rule?.domains).toContain('example.org');
    });
    it('should parse cosmetic rules', () => {
        const rule = CosmeticParser.parse('example.com##.ad-banner');
        expect(rule?.selector).toBe('.ad-banner');
        expect(rule?.domains).toContain('example.com');
    });
});
