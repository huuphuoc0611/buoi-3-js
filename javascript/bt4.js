let user = prompt("usernam: "),
    password = prompt("password; ");
if(user === "admin" && password === "123" ){
    console.log("Đăng Nhập Thành Công")
}else{
    console.log("Sai username hoặc password.");
}