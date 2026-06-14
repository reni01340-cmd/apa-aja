const items = document.querySelectorAll(".box, .item");


window.addEventListener("scroll", () => {
  items.forEach(item => {
    const top = item.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }
  });
});

alert("Selamat datang di Website Nusantara Heritage");