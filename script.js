function scrollToSection(){
 document.getElementById('impact').scrollIntoView({behavior:'smooth'});
}

function submitForm(e){
 e.preventDefault();
 alert('Thank you for volunteering!');
}