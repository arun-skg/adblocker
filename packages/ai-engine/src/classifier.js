export class RequestClassifier {
    static score(url, initiator) {
        let score = 0;
        const urlLower = url.toLowerCase();
        const highRiskKeywords = ['track', 'telemetry', 'pixel', 'collect', 'analytics', 'beacon'];
        const mediumRiskKeywords = ['ads', 'doubleclick', 'syndication', 'advertising'];
        highRiskKeywords.forEach(word => {
            if (urlLower.includes(word))
                score += 0.3;
        });
        mediumRiskKeywords.forEach(word => {
            if (urlLower.includes(word))
                score += 0.15;
        });
        try {
            const urlObj = new URL(url);
            const initiatorObj = new URL(initiator);
            if (urlObj.hostname !== initiatorObj.hostname) {
                score += 0.2; // Third-party penalty
            }
        }
        catch (e) { }
        return Math.min(score, 1.0);
    }
    static isSuspicious(url, initiator) {
        return this.score(url, initiator) > 0.6;
    }
}
