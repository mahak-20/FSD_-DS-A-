function username(x){
    return x;
}
function password(y){
    return y;
}

console.log("Enter the username and password");


function sumWithMsg(clbk1, clbk2, msg){
    const username = clbk1("admin");
    const password = clbk2("admin123");
    if (username == "admin" && password == "admin123"){
        const result = username;
        const result2 = password;
        const fresult =  msg + "Username and Password is: " + result + " " + result2;
        console.log(fresult);
    }
    else {
        console.log(msg +"Invalid username or password");
    }
      
}

sumWithMsg(username, password, "Hello! ");