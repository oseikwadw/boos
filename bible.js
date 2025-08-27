import{fetchdata}from "./api.js"
import{displayverse, displayError}from "./url.js"

let form = document.querySelector("#bible-form");
let Inputverse = document.querySelector("#verse-input");







form.addEventListener("submit", async (e)=>{
    e.preventDefault();
    let verse = Inputverse.value.trim();
    try {
        if (!verse){
        displayError("kindly provide a reference");
        return;
    }

        const data = await fetchdata(verse);
        displayverse(data);
    } catch (error) {
        console.error(error);
        displayError("Something went wrong ,Please try again later")
        
    }
    


})

