import{loader} from "./url.js"
let resultcontainer = document.querySelector("#result-container")

export async function fetchdata(reference) {
   try {
       loader(true)
       resultcontainer.innerHTML="";
       const response = await fetch(`https://bible-api.com/${encodeURIComponent(reference)}`);
       if(!response.ok){
          throw new Error("Verse not found. Please check your reference")
       }
       const data = await response.json();
       return data;
   } catch (error) {
       console.error(error)
   }finally{
        loader(false)
   }
    
}