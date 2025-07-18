
let lastScrollTop = 0;
const header = document.getElementById("header");
let seen = false
window.addEventListener("scroll", function () {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
  if (currentScroll > lastScrollTop && currentScroll > 120 && seen === false) {
    // Scrolling down
    header.style.top = "-160px"; // Hide header

  } else {
    // Scrolling up

    header.style.top = "-30px"; // Show header
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Prevent negative values
});


document.querySelector('.phone').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '');
});
document.querySelector('.contactphone').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '');
});

const offers = document.querySelectorAll('.offer');
offers.forEach(offer => {
  offer.addEventListener("mouseenter", function () {
    offer.setAttribute("hover", "true");
    const titlee = offer.querySelector('.offertitle');
    const descHeight = offer.querySelector('.offerdesc').clientHeight;
    titlee.style.marginBottom = descHeight + 95 + "px";
  });

  offer.addEventListener("mouseleave", function () {
    offer.setAttribute("hover", "false");
    const titlee = offer.querySelector('.offertitle'); // <== re-select inside this scope
    titlee.style.marginBottom = "0px";
  });
});

const burgers = document.querySelectorAll('.burgerchoice');
burgers.forEach(offer => {
  let isOpen = false;
  offer.addEventListener("click", function () {
    /* offer.setAttribute("open", isOpen ? "false" : "true"); */
    isOpen = !isOpen
    if (isOpen === true) {
      offer.style.maxHeight = offer.querySelector('.burger-choicelist').scrollHeight + 70 + "px";
      offer.querySelector('.burger-choicelist').style.maxHeight = (offer.querySelector('.burger-choicelist').scrollHeight) + "px";
      offer.style.paddingTop = "5px";
      offer.style.paddingBottom = "10px";

      offer.querySelector('.burger-arrowlist').style.transform = "rotate(180deg)"
    }
    if (isOpen === false) {
      offer.querySelector('.burger-choicelist').style.maxHeight = "0px";
      offer.style.maxHeight = "auto";
      offer.style.paddingTop = "0px";
      offer.style.paddingBottom = "0px";
      offer.querySelector('.burger-arrowlist').style.transform = "rotate(0deg)"
    }
  });
});
const observer = new IntersectionObserver((entries, observer) => {
  // Sort entries by vertical position to stagger top to bottom
  const visibleEntries = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => a.target.offsetTop - b.target.offsetTop);

  visibleEntries.forEach((entry, index) => {
    setTimeout(() => {
      entry.target.setAttribute("appear", "true");
      observer.unobserve(entry.target);
    }, index * 30);
  });
}, {
  threshold: 0.2
});

offers.forEach(offer => {
  observer.observe(offer);
});
observer.observe(document.getElementById("users"))
observer.observe(document.querySelector('.blogslabel'))
observer.observe(document.querySelector('.topmainimg'))
observer.observe(document.querySelector('.tools-nav'))
observer.observe(document.querySelector('.offerslabel'))
observer.observe(document.querySelector('.contact'))
observer.observe(document.querySelector('.site-footer'))
observer.observe(document.querySelector('.contacttg'))
const blogs = document.querySelectorAll('.blog')
blogs.forEach(offer => {
  observer.observe(offer);
});


const listofstuff = [document.querySelector('.header-list'), document.querySelector('.header-choices')]
listofstuff.forEach(offer => {
  offer.addEventListener("mouseenter", function () {
    document.getElementById("header-choices").setAttribute("hover", "true");
    seen = true
  });
  offer.addEventListener("mouseleave", function () {
    seen = false
    setTimeout(() => {
      if (seen === false) {
        document.getElementById("header-choices").setAttribute("hover", "false");
      }
    }, 75);

  });
});

const burgerButton = document.getElementById("burgerbutton");
let cooldown = false;
const cooldownTime = 300;
let pressed = false;
burgerButton.addEventListener("click", () => {
  if (cooldown) return;
  pressed = !pressed;
  burgerButton.setAttribute("pressed", pressed ? "true" : "false");
  document.querySelector('.burgermenu').setAttribute("pressed", pressed ? "true" : "false");
  seen = pressed;
  if (pressed) {
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  } else {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }
  cooldown = true;
  setTimeout(() => {
    cooldown = false;
  }, cooldownTime);
});

