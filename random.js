let password = document.getElementById("password");
let generate = document.getElementById("generate");
let show = document.getElementById("show");

generate.addEventListener("click", function(){
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+=-{}[]|.,/"
    let newPassword = ""
    let passwordLength = 8;

    for(let i = 0; i < passwordLength; i++){
        let randomPassword = Math.floor(Math.random() * characters.length)
        newPassword += characters[randomPassword]
    }
    password.value = newPassword;
})

show.addEventListener("click", function(){
    if(password.type == "password"){
        password.type = "text"
    }else{
        password.type = "password"
    }
})