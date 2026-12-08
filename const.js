function generateDoms() {
    let result = {};
    
    for (const i of [
        "base", "show", "generate", "extend", "case", "copy"
    ]) {
        result[i] =document.getElementById(i);
    }
    
    return result;
}

export const doms = generateDoms();