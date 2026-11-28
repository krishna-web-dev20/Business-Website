window.addEventListener("load", function(){
    setTimeout(function() {
        document.getElementById("loader").style.display = "none";
    }, 1000);
})



const form = document.querySelector("form");

form.addEventListener("submit", function(event){
    event.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    form.reset();
})


// Scroll Animation

const sections = document.querySelectorAll(".scroll-animation");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

sections.forEach(function(section) {
    observer.observe(section);
});