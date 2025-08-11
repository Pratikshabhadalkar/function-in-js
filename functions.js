// the key difference between arrow function and normal  function s that how they handle this  and arguments .

/*example-1-

const obj ={
    value:43,
    normalFn:function (){
        console.log(this.value);
    },
    arrowFn:()=>{console.log(this.value);}
}
obj.normalFn();
obj.arrowFn();*/

/*example-2 -Method call vs normal function call 

function showName(){
    console.log(this.name);
}
const user={name:"Alice",showName};
const admin={name:"Bob",showName};

user.showName();
admin.showName();
showName();//undefined*/

/* Example 2 — Losing this*/

const person={
    name:"pratiksha",
    greet:function(){
        console.log(`hello,im ${this.name}`);
    }
}
setTimeout(person.greet.bind(person),1000);