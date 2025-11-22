import { createStore } from "./Redux.js";
console.log(typeof createStore)

const incButton = document.getElementById("button1");
const incButton2 = document.getElementById("button2");

const reducer = (state, action) => {
    console.log(state, action);
    if (action.type === "increment") {
        return { count: state.count + 1 };
    }
    return { count: 10 }
};

//change the same reducer to replace the reducer with reducer 2 
const reducer2 = (state, action) => {
    console.log("reducer2",state, action);
    if (action.type === "increment") {
        return { count: state.count + 2 };
    }
    return state;
};
// first time returns the redux state
// state: previous state wise useful for second call onwars useful for any action occurs.
const store = createStore(reducer);

//subscribe: f(listner)

const subscriber = () => {
    console.log("inside subscriber",)
    console.log(store.getState())
}

store.subscribe(subscriber);

// replaceReducer: f(newReducer)
console.log(store.getState());

// getState()=> f()returns the latest state of the store

incButton.addEventListener("click", (e) => {
    store.dispatch({ type: "increment" });
});

incButton2.addEventListener("click", (e) => {
    store.replaceReducer(reducer2);
});
//dispath()=> f(action) dispatches the actions to the reducers