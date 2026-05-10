 
   let  recipesContainer =document.querySelector(".recipesContainer")
    let x = new XMLHttpRequest();

    x.open("GET", 'https://dummyjson.com/recipes' , true);

    x.onload = function () {

        if (x.readyState == 4 && x.status == 200) {

            let response = JSON.parse(x.responseText);

            let recipes = response.recipes;
            recipesContainer.innerHTML = "";

           recipes.map((ele) => {

                recipesContainer.innerHTML += `

                <div class="card">

                    <img src="${ele.image}">

                    <h3>${ele.name}</h3>

                    <p>${ele.cuisine}</p>

                    <p>${ele.rating}</p>

                </div>

                `;
            });

        }

    }

    x.send();
 
const searchInput = document.getElementById('recipeSearch');
const searchBtn = document.getElementById('searchBtn');

 
function performSearch() {
    const query = searchInput.value.trim();
    if (query !== "") {
        alert("Searching for: " + query);
        
    } else {
        alert("Please enter a recipe name!");
    }
}
 
searchBtn.addEventListener('click', performSearch);

 
searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});
 