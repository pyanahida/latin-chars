function generateDoms() {
    let result = {};
    
    for (const i of [
        "base", "show", "generate", "extend", "case"
    ]) {
        result[i] =document.getElementById(i);
    }
    
    return result;
}

export const doms = generateDoms();