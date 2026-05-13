export class DNRConverter {
    static convert(rules) {
        return rules.map((rule, index) => {
            const dnrRule = {
                id: index + 1,
                priority: 1,
                action: { type: chrome.declarativeNetRequest.RuleActionType.BLOCK },
                condition: {
                    urlFilter: rule.pattern.replace(/\|\||\^/g, ''),
                    resourceTypes: rule.resourceTypes,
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
