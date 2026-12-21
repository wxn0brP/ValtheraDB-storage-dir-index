export function convertResultToArray(result) {
    if (result === null)
        return [];
    if (Array.isArray(result))
        return result;
    return [
        result,
    ];
}
