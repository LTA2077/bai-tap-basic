let s:string ="a3b2c1d10";
let m:number = 1;
let s1,s2:string="";
let i:number =0;
//nen
/*
while (i<s.length){
    while(s[i]===s[i+1]) {
            m++;
            i++;
    }
    s1+=s[i]+ m.toString();
    i++;
    m=1;
}
console.log(s1);
*/
// giai nen
let h:number;
s1="";
while(i < s.length){
    h=i;
    i++;
    //console.log(h);
    while(s.charCodeAt(i)>=48 && s.charCodeAt(i)<=57 && i < s.length){
        s2+=s[i];
        i++;
    }
    for (let j=0; j < Number(s2) ; j++ ) s1+=s[h];
    s2="";
}
console.log(s1);