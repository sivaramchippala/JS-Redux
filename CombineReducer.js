// combine Reducers utility.
/*
{
  settings:{}
  userinfo:{}
  filters:{}
}
*/

// combine reducers are useful for the each reducer for the each object later it is combined using the utility function

import { combineReducers, createStore } from "./Redux.js";

const settingsReducer = (state = { theme: "light" }, action) => {
    if(action.type==="toggle_theme"){
        return {theme: state.theme === "light" ? "dark":"light"}
    }
    return state;
}

const userInfoReducer = (state = { isLoggedIn: false },action) => {
    return state;
}
const rootReducer = combineReducers({
    settings: settingsReducer,
    userInfo: userInfoReducer,
})

const store = createStore(rootReducer);

console.log(store.getState());


const container = document.getElementById("container1");
const themeButton = document.getElementById("theme");

themeButton.addEventListener("click",(e)=>{
 store.dispatch ({type:"toggle_theme"});
});

store.subscribe(()=>{
     const theme = store.getState().settings.theme;
     container.className = theme;
});