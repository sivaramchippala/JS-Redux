//Function currying
import { createStore, applyMiddleware } from "./Redux.js";


// const add=(a,b)=>{
//     return a+b;
// }

//  const add2=(a)=>{
//     return(b)=>{
//         return a+b;
//     }
//  }

//  const add3=(a)=>{
//     return(b)=>{
//         return(c)=>{
//             return a+b+c;
//         }
//     }
//  }

//  // same as the above one smaller way method using arrow funtions
// const add4=(a)=>(b)=>(c)=>a+b+c;

// console.log(add(10,20));
// console.log(add2(10)(20));
// console.log(add3(10)(20)(30));

// const addToTen = add(10);
// addToTen(20) //10+20
// addToTen(30) //10+30

//above one is called function currying using closurs

//add(10,20);
//add(10,30);
//add(10,40);
//her a is fixed b is dynamically changes called the currying



// Redux Middlewares

// middleware => funtion thats sits in between the action dispatcher and the reducer it may executes the bussiness logic and asynchrous operations
//dispatch(action)=> reducer(action)
//reducers are the pure function we dint operate the async tasks using these middlewares we can acheive this one
//dispatch(action)=>middleware1(action)=>middleware2(action)=> reducer(action)
//array of middlewares [m1,m2,m3]

// ------------------------------------------

const incButton = document.getElementById("inc")
const view = document.getElementById("view")

const reducer = (state = { count: 0 }, action) => {
    console.log("inside reducer ",action)
    if (action.type === "inc") {
        return { count: state.count + 1 };
    }
    if (action.type === "dec") {
        return { count: state.count - 1 }
    }
    return state;
}
// const m1 = (store) => {
//     console.log("inside middlewarw",store);
//     return (next) => {
//         console.log("inside next method");
//         return (action) => {
//             //bussiness logic
//             console.log("inside action handler");
//             next(action);
            
//         };
//     };
// };

const m1= (store)=>(next)=>async (action)=>{
    console.log("inside middleware logic");
    await new Promise((r)=> setTimeout(r,3000));
    next(action);
};

 const m2=(store)=>(next)=>async (action)=>{
    console.log("m2 middleware");
    await new Promise((r)=> setTimeout(r,1000));
     next(action);
 };

//first middleware it goes, next means next middleware
const store = createStore(reducer, applyMiddleware(m1,m2));

console.log("store created successfully");
incButton.addEventListener("click", (e) => {
    store.dispatch({ type: "inc" });
});

store.subscribe(() => {
    view.innerText = store.getState().count;
})