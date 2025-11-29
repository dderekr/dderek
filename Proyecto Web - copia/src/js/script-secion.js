const container = document.querySelector(".container");
const btnSignIn = document.getElementById("btn-sign-in");
const btnSignUp = document.getElementById("btn-sign-up");

btnSignIn.addEventListener("click",()=>{
    container.classList.remove("toggle");
});
btnSignUp.addEventListener("click",()=>{
    container.classList.add("toggle");
});

const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const btnRegister = document.getElementById("btnRegister");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const btnLogin = document.getElementById("btnLogin");

function saveUser(name, email, password){
    const user = {
        name: name,
        email: email,
        password: password,
        compras:[]

    };

    localStorage.setItem("user_" +email, JSON.stringify(user));
}

btnRegister.addEventListener("click", () => {
    const name = registerName.value.trim();
    const email = registerEmail.value.trim();
    const password = registerPassword.value.trim();

    if(name==="" || email==="" || password=== ""){
        alert("Por favor completa todos los campos");
        return;
    }

    if(localStorage.getItem("user_" +email)){
        alert("Este correo ya esta registrado");
        return;
    }

    saveUser(name, email, password);

    alert("Usuario registrado correctamente");
    container.classList.remove("toggle");
});

btnLogin.addEventListener("click", () => {
    const email = loginEmail.value.trim();
    const password =loginPassword.value.trim();

    if(email == ""|| password == "" ){
        alert("Ingrese su correo y contraseña");
        return;
    }

    const userData = localStorage.getItem("user_"+ email);

    if(!userData){
        alert("Este correo no esta registrado");
        return;
    }

    const user =JSON.parse(userData);

    if(user.password !== password) {
        alert("Contraseña incorrecta");
        return;
    }

    localStorage.setItem("sessionUser", email);
    localStorage.setItem("correoUsuario", user.email);
    localStorage.setItem("nombreUsuario", user.name);

    alert("Sesion iniciada con exito");

    window.location.href = "cuenta.html";
});