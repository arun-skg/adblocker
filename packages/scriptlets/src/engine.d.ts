export declare class ScriptletEngine {
    /**
     * Safe scriptlet injection for Manifest V3.
     * In production, this would use chrome.scripting.executeScript.
     */
    static inject(tabId: number, scriptletName: string, args: string[]): Promise<void>;
}
