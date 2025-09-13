let cantent = document.getElementById('login');
let btn = document.getElementById('btn');
let form = document.getElementById('form')
let btnLogin = document.getElementById('btn-login');
let name = document.getElementById('name')
let password = document.getElementById('password')
let msg = document.getElementById('msg')
btn.onclick = function(){
  cantent.style.translate = '-40px -150px';
  this.classList.add('hide')
  form.classList.remove('forma')
}
btnLogin.onclick = function(){
    this.style.rotate ='20deg';
    setInterval(()=>{
        this.style.scale = '0';
    },900)
    setInterval(()=>{
        password.style.scale = '0';
        name.style.scale = '0';
    },1200)
    setInterval(()=>{
        msg.style.scale = '1';
        cantent.style.scale = '0';
    },1300)
}
