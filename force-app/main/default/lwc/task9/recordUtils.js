export function formatForDropdown(records){
    return records.map(record => {
        return { label: Name, value: Id };
    });
}


export function filterByIndustry(records, industry) {
    return records.filter(records => records.Industry === industry);
}

export const MAX_RECORDS = 200;