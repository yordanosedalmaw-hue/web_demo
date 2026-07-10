 const home=document.getElementById("home");
    const special=document.getElementById("special_menu");
    const menu=document.getElementById("menu");
   
    // load pages
   function loadpag(path) {
    window.location.href = path;
     }
     //lisen
     home.addEventListener("click", () => {
    loadpag("index.html")
    });
     special.addEventListener("click", () => {
    loadpag("specialmenu.html")
});
      menu.addEventListener("click", () => {
    loadpag("menu.html")
});
fetch("json/home.json")
    .then(response => response.json())
    .then(menu => {

        const display= document.querySelector(".display");

        menu.forEach(item => {

            

            display.innerHTML = `
           <div class="txtdisplay">
           <div class="onestop">
            <h2>${item.firstTxt}</h2>
           </div>
           <h1>${item.secondTxt}</h1>
           <h2>${item.thredTxt}</h2>
           <p >${item.forthTxt}</p>
           <button>ORDER NOW</button>
           </div>
           <div class="imag">
            <img src="${item.image}" alt="">
           </div>
            `;

            container.appendChild(card);
        });

    })
    .catch(error => console.error(error)); 