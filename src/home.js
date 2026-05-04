import FirstImage from "./backlog1.jpg"
import SecondImage from "./backlog2.jpg"
import ThirdImage from "./backlog3.jpg"

import agrilogo from "./agrimachinerylogo.webp"
import menlogo from "./mentorlogo.webp"
import ccelogo from "./ccelogo.webp"



let slideIndex = 0;
const images = [FirstImage,SecondImage,ThirdImage];
const headlines = [
    "Building Loyal Bridges.",
    "Data-Driven Growth.",
    "Modern Tech Solutions."
];

function pageLoad(){
    const page = document.getElementById("content");
    if(!document.querySelector(".carousel")){
        var carousel = document.createElement("div");
        constructCarousel(carousel);
        page.append(carousel);
    }
    if(!document.querySelector("#sentiment-section-wrapper")){
        var clientsSec = document.createElement("div");
        constructCustomerSec(clientsSec);
        page.append(clientsSec)
    }
    if(!document.querySelector("#contact-section")){
        var ContactSec = document.createElement("div");
        constructContactSec(ContactSec);
        page.append(ContactSec);
    }

}

function constructCarousel(maindiv) {
    maindiv.classList.add("carousel");
    
    // Create the image
    var img = document.createElement("img");
    img.id = "carousel-img";
    img.src = images[slideIndex];
    maindiv.append(img);

    // Create the text container on the left
    var textContainer = document.createElement("div");
    textContainer.classList.add("carousel-text-left");
    
    var textEl = document.createElement("h1");
    textEl.id = "carousel-headline";
    textEl.innerText = headlines[slideIndex];

    textContainer.append(textEl);
    maindiv.append(textContainer);

    // Start the loop and pass both elements
    setTimeout(() => startSlideShow(img, textEl), 3000);
}

function constructCustomerSec(mainProductDiv) {
    // Create the wrapper first
    const wrapper = document.createElement("div");
    wrapper.id = "sentiment-section-wrapper";

    const logos = [agrilogo, menlogo, ccelogo];
    const sentimentQuotes = [
        "Streamlining logistics across the region with precision.",
        "The gold standard for student mentorship and placement tracking.",
        "Transforming digital news delivery with a modern, fast tech stack."
    ];

    for (let i = 0; i < logos.length; i++) {
        const quoteContainer = document.createElement("div");
        quoteContainer.classList.add("customer-sentiment");

        const quoteEl = document.createElement("q");
        quoteEl.innerText = sentimentQuotes[i];

        const clientImg = document.createElement("img");
        clientImg.src = logos[i];
        
        quoteContainer.append(clientImg);
        quoteContainer.append(quoteEl);
        wrapper.append(quoteContainer); // Append to the gray wrapper
    }
    
    mainProductDiv.append(wrapper);
}
function constructContactSec(mainProductDiv) {
    const contactSection = document.createElement("section");
    contactSection.id = "contact-section";

    const contentWrap = document.createElement("div");
    contentWrap.classList.add("contact-wrap");

    const title = document.createElement("h2");
    title.innerText = "LET'S BUILD SOMETHING.";

    const infoGrid = document.createElement("div");
    infoGrid.classList.add("contact-grid");

    // Email
    const emailDiv = document.createElement("div");
    emailDiv.innerHTML = `<span>Email</span><a href="mailto:info@craftscore.co.ke">info@craftscore.co.ke</a>`;

    // Phone
    const phoneDiv = document.createElement("div");
    phoneDiv.innerHTML = `<span>Phone</span><a href="tel:0702779210">0702779210</a>`;

    // Location
    const locDiv = document.createElement("div");
    locDiv.innerHTML = `<span>Location</span><address>Adventure Building, Nairobi Jogoo Road</address>`;

    infoGrid.append(emailDiv, phoneDiv, locDiv);
    contentWrap.append(title, infoGrid);
    contactSection.append(contentWrap);
    
    mainProductDiv.append(contactSection);
}   



function startSlideShow(imgEl, textEl) {
    if (!imgEl || !textEl) return;

    textEl.style.opacity = 0;
    textEl.style.transform = "translateY(10px)";

    setTimeout(() => {
        slideIndex++;
        if (slideIndex >= images.length) slideIndex = 0;

        imgEl.src = images[slideIndex];
        textEl.innerText = headlines[slideIndex];

        // Fade back in
        textEl.style.transition = "all 0.6s ease";
        textEl.style.opacity = 1;
        textEl.style.transform = "translateY(0)";
    }, 600);

    setTimeout(() => startSlideShow(imgEl, textEl), 4000);
}
export {pageLoad, constructContactSec}