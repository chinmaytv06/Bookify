// const welcomeUser = document.getElemeneById("wlcUserid")
// welcomeUser.innerText = localStorage.getItem("username") 

const loginForm = document.getElementById("loginForm")

const userName = document.getElementById("username")

const userPassword = document.getElementById("password")

loginForm.addEventListener("submit", funValidateUser)

function funValidateUser(event){
    event.preventDefault();
    if (userName.value == "Admin" ||  userName.value == "chinmay" && userPassword.value == "Admin@123")

        { 
        localStorage.setItem("username",userName.value) // storing user name in localStorage

        window.location.href="home.html"
        
    }
    else if (userName.value == "" && userPassword.value == ""){
        alert("Enter the username or Password")

        
    }
    else{
        alert("Incorrect UserName or Password \n Enter a valid one"
           
        )
    }


}

