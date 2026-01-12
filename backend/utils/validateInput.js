export const validateInput = (fields) => {
    for (const key in fields) {
        if (!fields[key] || typeof fields[key] !== 'string' || !fields[key].trim()) {
            return false;
        }
    }
    return true;
};
