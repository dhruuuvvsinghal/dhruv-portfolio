const words = [
    "Aspiring Full Stack Developer",
    "Java Developer",
    "Frontend Developer",
    "Open to Internship"
];

let index = 0;

function changeText() {

    document.getElementById("typing").textContent = words[index];

    index++;

    if(index === words.length){
        index = 0;
    }

}

changeText();

setInterval(changeText,2000);
// Initialize EmailJS
emailjs.init({
    publicKey: "tRrvndheKip-RNw4C",
});

// Contact Form
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_l8jom3a",
        "template_0mivpkp",
        this
    )
    .then(function () {
        alert("Message sent successfully!");
        document.getElementById("contact-form").reset();
    })
   .catch(function (error) {
    console.log("EmailJS Error:", error);
    alert(JSON.stringify(error));
});
});


// ===== Dark Mode =====

const toggle = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.textContent = "☀️";
}

toggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        toggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});
AOS.init({
    duration: 1000,
    once: true
});
// ================= Back To Top =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// ================= Scroll Progress Bar =================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});
const skillsSection = document.querySelector(".skills");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            document.querySelectorAll(".progress").forEach(bar=>{

                bar.style.width = bar.classList.contains("html") ? "90%" :
                                  bar.classList.contains("css") ? "85%" :
                                  bar.classList.contains("js") ? "75%" :
                                  "80%";

            });

        }

    });

});

observer.observe(skillsSection);
// ================= Animated Counter =================

const counters = document.querySelectorAll(".counter");

const speed = 150;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = Math.ceil(target / speed);

        if(count < target){

            counter.innerText = count + increment;

            setTimeout(updateCounter,20);

        }

        else{

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});
// ================= Loading Screen =================

window.addEventListener("load", function(){

    const loader = document.getElementById("loader");

    setTimeout(function(){

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    },1500);

});