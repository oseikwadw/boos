let loadingspinner = document.querySelector("#loading-spinner")
let resultcontainer = document.querySelector("#result-container")

export function displayverse (data){
    resultcontainer.innerHTML = `
       <h3>${data.reference}</h3>
       <p>${data.text}</p>
    `

}

export function displayError (message){
    resultcontainer.innerHTML=`
    <div class="alert alert-danger" role="alert">${message}</div>
    `
    
}

export function loader(isloading){
    loadingspinner.style.display = isloading?"block":"none";
}