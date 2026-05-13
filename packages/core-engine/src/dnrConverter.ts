import { NetworkRule } from '@enterprise-adblocker/shared';

export class DNRConverter {
  static convert(rules: NetworkRule[]): chrome.declarativeNetRequest.Rule[] {
    return rules.map((rule, index) => {
      const dnrRule: chrome.declarativeNetRequest.Rule = {
        id: index + 1,
        priority: 1,
        action: { type: chrome.declarativeNetRequest.RuleActionType.BLOCK },
        condition: {
          urlFilter: rule.pattern.replace(/\|\||\^/g, ''),
          resourceTypes: rule.resourceTypes as unknown as chrome.declarativeNetRequest.ResourceType[],
        },
      };

      if (rule.domains) {
        dnrRule.condition.initiatorDomains = rule.domains;
      }
      if (rule.excludedDomains) {
        dnrRule.condition.excludedInitiatorDomains = rule.excludedDomains;
      }

      return dnrRule;
    });
  }
}
