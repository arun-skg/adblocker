import { Policy } from '@enterprise-adblocker/shared';

export class PolicyManager {
  private currentPolicy: Policy | null = null;

  async loadPolicy(): Promise<Policy | null> {
    return new Promise((resolve) => {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.managed) {
        chrome.storage.managed.get(null, (policy) => {
          this.currentPolicy = policy as Policy;
          resolve(this.currentPolicy);
        });
      } else {
        resolve(null);
      }
    });
  }
}
