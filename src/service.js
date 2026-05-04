import webdev from "./webdevelopment.jpg"
import seo from "./seo.jpg"
import marketing from "./marketing.jpg"

import {constructContactSec} from "./home.js"

function servicesLoad(){
    const page = document.getElementById("content");
    if(!page.querySelector(".service-list")){
        const serviceSec = document.createElement("div");
        constructServicePage(serviceSec);
        page.append(serviceSec);
    }
    if(!document.querySelector("#contact-section")){
        var ContactSec = document.createElement("div");
        constructContactSec(ContactSec);
        page.append(ContactSec);
    }

}
function constructServicePage(mainDiv){
    mainDiv.classList.add("service-list")
    const services = {
        "Search Engine Optimization":["Keyword Research: Identifying the terms and phrases users search for to find products or services.Content Quality: Creating in-depth, valuable content that answers user queries and fulfills their search intent.E-E-A-T: Demonstrating Experience, Expertise, Authority, and Trustworthiness to rank higher.Continuous Process: SEO is not a one-time task but a long-term, ongoing effort to maintain and improve ranking",seo],
        "Advertising":["Understanding customer needs, creating value, and building relationships to satisfy consumers, encompassing everything from product development to promotion. It goes beyond just selling, focusing on identifying target markets and delivering value through traditional (print, TV) and digital (social media, SEO) channels to generate profit and customer loyalty",marketing],
        "Web development":["Creating and maintaining websites and web applications. A mix of technical coding, database management, and server configuration to ensure a site is functional, secure, and user-friendly",webdev],
    };
    for(const [service,desc] of Object.entries(services)){
        constructService(desc[1],service,desc[0],mainDiv);
    }
}

function constructService(picture, service, desc,mainDiv){
    var serviceCont = document.createElement("div");
    serviceCont.classList.add("service");
    
    var serviceImage = document.createElement("img")
    serviceImage.src = picture;
    
    var textContainer = document.createElement("div");
    var serviceTitle = document.createElement("h3");
    serviceTitle.innerText = service;
    var serviceDesc = document.createElement("p");
    serviceDesc.innerText = desc.replace(/: /g, ":\n");

    textContainer.append(serviceTitle);
    textContainer.append(serviceDesc);

    serviceCont.append(serviceImage);
    serviceCont.append(textContainer);

    mainDiv.append(serviceCont);
}

export {servicesLoad}
