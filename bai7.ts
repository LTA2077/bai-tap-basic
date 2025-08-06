let s:string = "abbc";
let a : Map< string , number > = new Map();
for (let i=0 ;i < s.length ;i++) {
    a.set(s[i], (a.get(s[i]) ?? 0) + 1);
}
for (let [key,value] of a) console.log(key + " " +value);
for (let i=0 ;i < s.length ;i++) {
    if (a.get(s[i])==1) {
        console.log(s[i]);
        break;
    }
}
