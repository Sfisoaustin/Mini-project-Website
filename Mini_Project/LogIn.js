const LogInButton=document.getElementById('LogInButton');
const RegisterButton=document.getElementById('RegisterButton');
const LogInForm=document.getElementById('LogIn');
const RegisterForm=document.getElementById('Register');


LogInButton.addEventListener('click',function(){
	LogInForm.style.display="none";
	RegisterForm.style.display="block";
	
})
	
RegisterButton.addEventListener('click',function(){
	RegisterForm.style.display="none";
	LogInForm.style.display="block";
	
})






