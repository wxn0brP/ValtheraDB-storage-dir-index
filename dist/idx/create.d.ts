import type { FileAdapter } from "@wxn0brp/db-storage-dir";
import { IndexStore } from "./store.js";
export declare function createIndex(action: FileAdapter, collection: string, keys: string[], store: IndexStore): Promise<void>;
