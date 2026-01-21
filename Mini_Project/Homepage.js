const ViewEventButton=document.getElementById('ViewEventButton');
const TicketButton=document.getElementById('TicketButton');
const ConfirmButton=document.getElementById('ConfirmButton');
const EventForm=document.getElementById('Event');
const DetailsForm=document.getElementById('Details');
const RegisterForm=document.getElementById('Register');


ViewEventButton.addEventListener('click',function(){
	EventForm.style.display="none";
	DetailsForm.style.display="block";
	RegisterForm.style.display="none";
	
})

TicketButton.addEventListener('click',function(){
	EventForm.style.display="none";
	DetailsForm.style.display="none";
	RegisterForm.style.display="block";
	
})

ConfirmButton.addEventListener('click',function(){
	EventForm.style.display="block";
	DetailsForm.style.display="none";
	RegisterForm.style.display="none";
	
})

const ViewEventButton1=document.getElementById('ViewEventButton1');
const TicketButton1=document.getElementById('TicketButton1');
const ConfirmButton1=document.getElementById('ConfirmButton1');
const EventForm1=document.getElementById('Event1');
const DetailsForm1=document.getElementById('Details1');
const RegisterForm1=document.getElementById('Register1');


ViewEventButton1.addEventListener('click',function(){
	EventForm1.style.display="none";
	DetailsForm1.style.display="block";
	RegisterForm1.style.display="none";
	
})

TicketButton1.addEventListener('click',function(){
	EventForm1.style.display="none";
	DetailsForm1.style.display="none";
	RegisterForm1.style.display="block";
	
})

ConfirmButton1.addEventListener('click',function(){
	EventForm1.style.display="block";
	DetailsForm1.style.display="none";
	RegisterForm1.style.display="none";
	
})

const ViewEventButton2=document.getElementById('ViewEventButton2');
const TicketButton2=document.getElementById('TicketButton2');
const ConfirmButton2=document.getElementById('ConfirmButton2');
const EventForm2=document.getElementById('Event2');
const DetailsForm2=document.getElementById('Details2');
const RegisterForm2=document.getElementById('Register2');


ViewEventButton2.addEventListener('click',function(){
	EventForm2.style.display="none";
	DetailsForm2.style.display="block";
	RegisterForm2.style.display="none";
	
})

TicketButton2.addEventListener('click',function(){
	EventForm2.style.display="none";
	DetailsForm2.style.display="none";
	RegisterForm2.style.display="block";
	
})

ConfirmButton2.addEventListener('click',function(){
	EventForm2.style.display="block";
	DetailsForm2.style.display="none";
	RegisterForm2.style.display="none";
	
})

const ViewEventButton3=document.getElementById('ViewEventButton3');
const TicketButton3=document.getElementById('TicketButton3');
const ConfirmButton3=document.getElementById('ConfirmButton3');
const EventForm3=document.getElementById('Event3');
const DetailsForm3=document.getElementById('Details3');
const RegisterForm3=document.getElementById('Register3');


ViewEventButton3.addEventListener('click',function(){
	EventForm3.style.display="none";
	DetailsForm3.style.display="block";
	RegisterForm3.style.display="none";
	
})

TicketButton3.addEventListener('click',function(){
	EventForm3.style.display="none";
	DetailsForm3.style.display="none";
	RegisterForm3.style.display="block";
	
})

ConfirmButton3.addEventListener('click',function(){
	EventForm3.style.display="block";
	DetailsForm3.style.display="none";
	RegisterForm3.style.display="none";
	
})

const ViewEventButton4=document.getElementById('ViewEventButton4');
const TicketButton4=document.getElementById('TicketButton4');
const ConfirmButton4=document.getElementById('ConfirmButton4');
const EventForm4=document.getElementById('Event4');
const DetailsForm4=document.getElementById('Details4');
const RegisterForm4=document.getElementById('Register4');


ViewEventButton4.addEventListener('click',function(){
	EventForm4.style.display="none";
	DetailsForm4.style.display="block";
	RegisterForm4.style.display="none";
	
})

TicketButton4.addEventListener('click',function(){
	EventForm4.style.display="none";
	DetailsForm4.style.display="none";
	RegisterForm4.style.display="block";
	
})

ConfirmButton4.addEventListener('click',function(){
	EventForm4.style.display="block";
	DetailsForm4.style.display="none";
	RegisterForm4.style.display="none";
	
})


    // This function should check if the user is logged in. Replace with your actual check logic.
    function isLoggedIn() {
        // Example: Assuming you store a session token in local storage or cookies
        return localStorage.getItem("userLoggedIn") === "true"; 
        // or return Boolean(sessionStorage.getItem("userToken"));
    }

    // Hide the sign-up button if the user is logged in
    window.onload = function() {
        if (isLoggedIn()) {
            document.getElementById("signup-button").style.display = "none";
        }
    }

    // Redirect to login page when the sign-up button is clicked
    function redirectToLogin() {
        window.location.href = "Login.html";  // Replace with your login page URL
    }







