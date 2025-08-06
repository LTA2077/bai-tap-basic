function bbs(p : number []) : void {
    for (let i=0 ; i < p.length ; i++)
        for (let j=i+1 ; j <= p.length ; j++){
            if (p[i]>p[j]) {
                let t:number = p[i];
                p[i]=p[j];
                p[j]=t;
            }
        }
    for (let i=0 ;i<p.length ;i++) console.log(p[i]);
}
function sls(p : number []) : void{
    for (let i=0 ; i < p.length ; i++)
    {
        let t : number = i;
        for (let j=i+1 ; j < p.length ; j++)
            if (p[j]<p[t]) t=j;
        if (p[t]<p[i]) {
            let k:number = p[i];
            p[i]=p[t];
            p[t]=k;
        }
    }
    for (let i=0 ; i < p.length ; i++) console.log(p[i]);
}
function iss(p: number []){
    let i:number =1;
    while ( i < p.length ){
        let k:number=p[i];
        let m:number=i;
        while(m > 0){
            if (k < p[m-1]){
                p[m]=p[m-1];
                m--;
            } 
            else break;    
        }  
        p[m]=k;
        i++;
    }
    for (let i=0 ; i < p.length ; i++) console.log(p[i]);
}
let a: number [] = [4,6,2,9,1];
iss(a);
