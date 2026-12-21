export type IndexValue = string | number | boolean | null | Date;
export interface RangeQuery {
    eq?: unknown[];
    gt?: unknown;
    gte?: unknown;
    lt?: unknown;
    lte?: unknown;
}
export declare function encodeValue(value: IndexValue): string;
export declare function getIndexConditions(search: Record<string, any>, key: string): RangeQuery[];
interface Group {
    value: IndexValue;
    files: Map<number, number>;
}
interface FieldIndex {
    groups: Map<string, Group>;
    byFile: Map<number, Map<string, IndexValue>>;
    dirty: boolean;
    loaded: boolean;
    exists: boolean;
    sorted: {
        value: IndexValue;
        key: string;
    }[] | null;
}
export declare class IndexStore {
    private folder;
    private indexes;
    constructor(folder: string);
    private name;
    private path;
    get(collection: string, field: string): Promise<FieldIndex>;
    has(collection: string, field: string): boolean;
    addDocs(index: FieldIndex, keys: string[], docs: Record<string, any>[], file: number): void;
    removeDocs(index: FieldIndex, keys: string[], docs: Record<string, any>[], file: number): void;
    clearFile(index: FieldIndex, file: number): void;
    range(index: FieldIndex, condition: RangeQuery): Set<number> | null;
    flush(): Promise<void>;
    close(): Promise<void>;
}
export {};
