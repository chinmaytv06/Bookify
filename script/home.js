// import { CONST_GST, logger  } from "./loggerServics.js"
// import {college} from  "./loggerServics.js"
// Selectcategory.addEventListener("change" , changeCategory)
// logger("testing import export module")
// logger("GST CONST"+ college)

// console.log(CONST_GST)

//Fitching a data from the web server(API)
let welcomeUser = document.getElementById("wlcUserid")
welcomeUser.innerText = "Welcome, "+localStorage.getItem("username") 


const Selectcategory =  document.getElementById("categoryDropDown")
let books
const divBooksContainer = document.getElementById("divBooksContainer")
let apiBooksData = "";

fetch("data/books.json")
.then(response=>{return response.json()})
.then(data=>{
    apiBooksData = data // here storing the data in some variable
    console.log(apiBooksData)
    lodeBooksDataDyn(apiBooksData);
    books = document.querySelectorAll("[data-category]")
})
// .catch(error => {
//     console.error("Failed to load books data:", error)
// })

function lodeBooksDataDyn(apiBooksData){
    // divBooksContainer.innerHTML= "<h1>Hello testing</h1>"
apiBooksData.forEach(book => {
    divBooksContainer.innerHTML += `
        <div class="book-card" data-category="${book.category}">      
            <img src="${book.image}" alt="${book.title}" width="290" hight="400">
            <h3>price: ${book.price}</h3>
            <a title="${book.title}" href="${book.detailsurl}"> 
                <button title="More info" id="butn1">Click for more details</button> 
            </a>     
        </div>
    `;
});
    

}


//API calling
// const apiBtn = document.getElementById("apibtn")

// apiBtn.addEventListener("click",getApiCall)

// function getApiCall (){
//     let user =""

//     fetch("https://jsonplaceholder.typicode.com/users",{
//         method : "post",
//         headers : {"content":"text/html"},
//         body : JSON.stringify({ //post
//             "userId": 101,
//             "id": 100,
//             "title": "POST metnod",
//             "body": "post body"
//         })
//     })
//     .then (responce => {console.log("info posted")
//         console.log("Responce posted ]" , responce)
//     })


//          fetch("https://jsonplaceholder.typicode.com/users") //API link
//     .then(response =>{
//         // console.log("Responce= ",response)
//         return response.json()

//     })
//     .then(data => {
//         // console.log("Body Data= ",data)
//         newuser = data
//         return data
//     })

// }



Selectcategory.addEventListener("change" , changeCategory)
// Selectcategory.addEventListener("mouseover" , changeCategory)



function changeCategory(){
    const selectCategoryValue = Selectcategory.value
    // alert("On change category = " + selectCategoryValue)

    books.forEach(book => {
        if (book.dataset.category === selectCategoryValue || selectCategoryValue === "all") //////
            {
            book.style.display = ""
        }
        else 
            {
            book.style.display = "none"
        }
    })

}
