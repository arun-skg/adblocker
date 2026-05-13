export class PolicyManager {
    currentPolicy = null;
    async loadPolicy() {
        return new Promise((resolve) => {
            if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.managed) {
                chrome.storage.managed.get(null, (policy) => {
                    this.currentPolicy = policy;
                    resolve(this.currentPolicy);
                });
            }
            else {
                resolve(null);
            }
        });
    }
}
