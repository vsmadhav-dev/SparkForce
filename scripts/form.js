let selectElement = document.querySelector('.category');
let poster =document.querySelector('.poster-fields').value.trim();
let fixer = document.querySelector('.fixer-fields').value.trim();
let form = document.querySelector('.registration-form').value.trim();
let posterName = document.querySelector('#poster-name').value.trim();
let posterEmail = document.querySelector('#poster-email').value.trim();
let posterPhone = document.querySelector('#poster-phone').value.trim();
let posterArea = document.querySelector('#poster-area').value.trim();
let posterCity = document.querySelector('#poster-city').value.trim();
let posterPincode = document.querySelector('#poster-pincode').value.trim();
let posterPassword = document.querySelector('#poster-password').value.trim();
let  posterConfirmPassWord = document.querySelector("#poster-confirm-password").value.trim();
let fixerName = document.querySelector("#fixer-name").value.trim();
let fixerEmail = document.querySelector('#fixer-email').value.trim();
let fixerPhone = document.querySelector('#fixer-phone').value.trim();
let fixerArea = document.querySelector('#fixer-area').value.trim();
let fixerCity = document.querySelector('#fixer-city').value.trim();
let fixerPincode = document.querySelector('#fixer-pincode').value.trim();
let fixerPassword = document.querySelector('#fixer-password');
let fixerConfirmPassword = document.querySelector('#fixer-confirm-password').value.trim();
let alertMessage = document.querySelector('.alert-message');

selectElement.addEventListener('change' , ()=>{
    if(selectElement.value == 'job-poster'){
    poster.classList.contains('hide') ? poster.classList.remove('hide')
    : console.log("Element does not have the class hide")
    fixer.classList.contains('hide')? console.log('Fixer has classList of hide')
    : fixer.classList.add('hide')
    }else{
     fixer.classList.contains('hide') ? fixer.classList.remove('hide')
    : console.log("Element does not have the class hide")
    poster.classList.contains('hide')? console.log('Fixer has classList of hide')
    : poster.classList.add('hide')
    }
})

function validateForm(){
if(selectElement.value == "job-poster" && !posterName || !posterEmail || !posterPhone || !posterPincode || !posterArea || !posterPassword || !posterCity){
    alertMessage.textContent = "Please fill all the required details";
}
if(selectElement.value == 'job-seeker' && !fixerName || !fixerEmail || !fixerPhone || !fixerPincode || !fixerArea || !fixerPassword || !fixerCity){
    alertMessage.textContent = "Please fill all the required details";
}
}

form.addEventListener('submit' , (e)=>{
e.preventDefault();
validateForm();
console.log("Form Submit button clicked!");
})
