function generateDoms() {
    let result = {};
    
    for (const i of [
        "base"
    ]) {
        result[i] =document.getElementById(i);
    }
    
    return result;
}

export const doms = generateDoms();