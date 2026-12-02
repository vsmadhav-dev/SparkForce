let selectElement = document.querySelector('.category');
let poster =document.querySelector('.poster-fields');
let fixer = document.querySelector('.fixer-fields');
let form = document.querySelector('.registration-form');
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
form.addEventListener('submit' , (e)=>{
e.preventDefault();
console.log("Form Submit button clicked!");
})