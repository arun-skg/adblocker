export declare class RequestClassifier {
    static score(url: string, initiator: string): number;
    static isSuspicious(url: string, initiator: string): boolean;
}
