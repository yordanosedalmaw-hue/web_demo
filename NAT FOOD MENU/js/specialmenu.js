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
    // DISPLAY ALL MENU
      // DISPLAY ALL MENU
   fetch("json/special _menu.json")
    .then(response => response.json())
    .then(menu => {

        const container = document.querySelector(".allspecialmenus");

        menu.forEach(item => {

            const card = document.createElement("div");
            card.className = "specialmenus";

            card.innerHTML = `
               
                <img src="${item.image}" alt="${item.name["en"]}">
                <div class="textdisplay">
                <h2>${item.name["en"]}</h2>
                <p style="width: 300px;">${item.title["en"]}</p>
                <p>${item.detail["en"]}</p>
                <span class="price">$${item.price}</span>
                <button>ORDER NOW</button>
                <br>
                <br>
                <hr>
            `;

            container.appendChild(card);
        });

    })
    .catch(error => console.error(error)); 
    function special_menu_load(languge){
         fetch("json/special _menu.json")
    .then(response => response.json())
    .then(menu => {

        const container = document.querySelector(".allspecialmenus");
        container.innerHTML="";

        menu.forEach(item => {

            const card = document.createElement("div");
            card.className = "specialmenus";

            card.innerHTML = `
               
                <img src="${item.image}" alt="${item.name[languge]}">
                <div class="textdisplay">
                <h2>${item.name[languge]}</h2>
                <p style="width: 300px;">${item.title[languge]}</p>
                <p>${item.detail[languge]}</p>
                <span class="price">$${item.price}</span>
                <button>ORDER NOW</button>
                <br>
                <br>
                <hr>
            `;

            container.appendChild(card);
        });

    })
    .catch(error => console.error(error)); 
    }
    const lachooser=document.getElementById("lachooser");
    lachooser.addEventListener("click",()=>{
        const languges=document.getElementById("languges");
        languges.style.display="flex";
    })
    const Amharic=document.getElementById("Amharic");
    const English=document.getElementById("English");
    const Oromic=document.getElementById("Oromic");
    const Tigrinya=document.getElementById("Tigrinya");
    const languges=document.getElementById("languges");
    Amharic.addEventListener("click",()=>{
        special_menu_load("am");
        languges.style.display="none";
    });
     English.addEventListener("click",()=>{
        special_menu_load("en");
        languges.style.display="none";
    });
     Oromic.addEventListener("click",()=>{
        special_menu_load("om");
        languges.style.display="none";
    });
     Tigrinya.addEventListener("click",()=>{
        special_menu_load("ti");
        languges.style.display="none";
    })