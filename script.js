const words=["Web Developer","Frontend Developer","Backend Learner"];

let i=0;
let j=0;
let current="";
let isDeleting=false;

function type(){

current=words[i];

if(!isDeleting){

document.getElementById("typing").innerHTML=current.substring(0,j++);
if(j>current.length){
isDeleting=true;
setTimeout(type,1000);
return;
}

}else{

document.getElementById("typing").innerHTML=current.substring(0,j--);

if(j==0){
isDeleting=false;
i=(i+1)%words.length;
}

}

setTimeout(type,isDeleting?70:120);

}

type();

document.getElementById("theme").onclick=function(){

document.body.classList.toggle("light");

}

window.onscroll=function(){

let btn=document.getElementById("top");

if(document.documentElement.scrollTop>300)
btn.style.display="block";
else
btn.style.display="none";

}

document.getElementById("top").onclick=function(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}



particlesJS("particles-js", {
  particles: {
    number: {
      value: 120,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: "#00e5ff"
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5
    },
    size: {
      value: 3,
      random: true
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#00e5ff",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 3,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "grab"
      },
      onclick: {
        enable: true,
        mode: "push"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 180,
        line_linked: {
          opacity: 1
        }
      },
      push: {
        particles_nb: 4
      }
    }
  },
  retina_detect: true
});




const particleCount = window.innerWidth < 768 ? 50 : 120;

particlesJS("particles-js", {
  particles: {
    number: {
      value: particleCount,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: { value: "#00e5ff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: {
      value: 3,
      random: true
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#00e5ff",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 2
    }
  },
  interactivity: {
    events: {
      onhover: {
        enable: window.innerWidth > 768,
        mode: "grab"
      },
      onclick: {
        enable: true,
        mode: "push"
      }
    }
  },
  retina_detect: true
});




document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("successMessage").innerHTML =
        "✅ Thank you! Your message has been sent successfully.";

    document.getElementById("successMessage").style.color = "#00E5FF";
    document.getElementById("successMessage").style.fontSize = "18px";
    document.getElementById("successMessage").style.marginTop = "15px";

    // Get values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Store in localStorage
    localStorage.setItem("Name",name);
    localStorage.setItem("Email",email);
    localStorage.setItem("Message",message);

    alert("Data saved successfully!");

    this.reset();
});