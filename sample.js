import { createStore } from "./Redux.js";

/*
redux state 
 tags=[{tagid:5432,text:javascript}]
*/

const primarykeybuilder = () => {
    var key = 10000;
    return () => key++;
}

const pkInstance = primarykeybuilder();

const reducer = (state = { tags: [] }, action) => {
    if (action.type === "add") {
        // adds new tag into the state
        //action.payload={tagId:303222, text:"javascript"}
        return { tags: [...state.tags, action.payload] }
    }
    if (action.type === "remove") {
        // removes given tag from the given tag
        const tagId = action.payload;
        const newTags = state.tags.filter((tag) => tag.tagId !== tagId);
        return { tags: newTags };
    }
    return state
}
const store = createStore(reducer)

//Html elements extraction

const tagInput = document.getElementById("tag-input");
const tagsContainer = document.getElementById("tags");

tagInput.addEventListener("keyup", (e) => {
    if (e.key === "," || e.key === "Enter") {
        let tagValue = tagInput.value.trim();
        if (tagValue.endsWith(",")) {
            tagValue = tagValue.slice(0, -1).trim();
        }
        if (tagValue.length > 0) {
            store.dispatch({
                type: "add",
                payload: { tagId: pkInstance(), text: tagValue }
            });
        }
        tagInput.value = "";
    }
});

// tagInput.addEventListener("keyup", (e) => {
//     // console.log(e.key); 
//     const tagValue = tagInput.value.trim();
//     if ((e.key === "," || e.key === "Enter") && tagValue) {
//         store.dispatch({
//             type: "add",
//             payload: { tagId: pkInstance(), text: tagValue }
//         });

//         tagInput.value = "";
//     }
// });


const createTagElement = (tag) => {
    const tagContainer = document.createElement("div");
    tagContainer.classList.add("tag")
    const text = document.createElement("span");
    text.innerText = tag.text;
    const closeIcon = document.createElement("span");
    closeIcon.innerText = "close"
    closeIcon.classList.add("material-icons", "close-btn")
    closeIcon.addEventListener("click", e => {
        store.dispatch({ type: "remove", payload: tag.tagId });
    })
    tagContainer.append(text, closeIcon);
    return tagContainer;
};

const renderTags = () => {
    tagsContainer.innerHTML = "";
    const { tags } = store.getState();
    tags.forEach((tag) => {
        const tagElement = createTagElement(tag);
        tagsContainer.appendChild(tagElement);
    });
};

store.subscribe(renderTags);