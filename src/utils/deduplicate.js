/**
 * Deduplicates an array of objects based on a specific property key.
 * @param {Array} array - The array to deduplicate.
 * @param {string} key - The property to check for uniqueness.
 */
export const deduplicateByKey = (array, key) => {
    const seen = new Set();
    return array.filter(item => {
        const value = item[key];
        if (seen.has(value)) return false;
        seen.add(value);
        return true;
    });
};