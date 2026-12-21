export async function createIndex(action, collection, keys, store) {
    const collectionPath = action._getCollectionPath(collection);
    const files = await action.utils.getSortedFiles(collectionPath, {});
    const indexes = await Promise.all(keys.map(key => store.get(collection, key)));
    for (const index of indexes) {
        index.groups.clear();
        index.byFile.clear();
        index.sorted = null;
        index.dirty = true;
    }
    for (const file of files) {
        const fileNumber = parseInt(file.replace(".db", ""), 10);
        const query = {
            collection,
            search: {},
            control: {},
            dbFindOpts: {},
            findOpts: {},
        };
        action._ensureQueryFormat(query);
        const data = await action.fileCpu.find(collectionPath + file, query, action.fileCpuOpts);
        if (!data)
            continue;
        const docs = convertToArray(data);
        for (let i = 0; i < indexes.length; i++) {
            store.addDocs(indexes[i], [
                keys[i],
            ], docs, fileNumber);
        }
    }
    await store.flush();
    for (const index of indexes)
        index.exists = true;
}
function convertToArray(data) {
    if (Array.isArray(data))
        return data;
    return data
        ? [
            data,
        ]
        : [];
}
