const navToggler = document.querySelector('.toggler-btn');
const logoContainer = document.querySelector('.off-canva');
const togglebtnclose = document.querySelector('.toggle-btn-close');

navToggler.addEventListener('click', function openfunction (event){
    event.stopPropagation();
      logoContainer.classList.remove('translate-x-full');
    logoContainer.classList.add('translate-x-0');
    
    logoContainer.classList.toggle('shadow-2xl')
    logoContainer.classList.add('bg-white')
    });


togglebtnclose.addEventListener('click', (event)=>{
    event.stopPropagation();
    closefunction();
});

function closefunction ()  {
   
    logoContainer.classList.remove('translate-x-0');
    logoContainer.classList.add('translate-x-full');
    logoContainer.classList.toggle('shadow-2xl')
    
    
    // logoContainer.classList.add('onclicking');
    
};

document.addEventListener("click", (event) =>{
    const isopen = logoContainer.classList.contains('translate-x-0');
    if(!isopen)return;
    const clickedInsideTheNavbar = logoContainer.contains(event.target);
    const clickedopenbtn = navToggler.contains(event.target);
    if(!clickedInsideTheNavbar && !clickedopenbtn){
        closefunction();
    }
})



const navbar = document.querySelector('.header-bg');
window.addEventListener("scroll", () =>{
    if(window.scrollY > 50){
        navbar.classList.add("z-50");
        navbar.classList.add("fixed");
        navbar.classList.add("bg-white");
        navbar.classList.add("shadow-xl");
        navbar.classList.add("top-0");
    }else{
        navbar.classList.remove("z-50");
        navbar.classList.remove("fixed");
        navbar.classList.remove("bg-white");
        navbar.classList.remove("shadow-2xl");
        logoContainer.classList.remove('bg-white')
        navbar.classList.remove("top-0");
    }
    
    
});



