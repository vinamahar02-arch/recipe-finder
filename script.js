const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const result = document.getElementById("result");

// Fungsi mencari resep
function cariResep() {

    const keyword = searchInput.value.trim();

    if (keyword === "") {
        result.innerHTML = "<p>⚠️ Silakan masukkan nama makanan.</p>";
        return;
    }

    // Loading
    result.innerHTML = "<p>🔄 Sedang mencari resep...</p>";

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`)
        .then(response => response.json())
        .then(data => {

            if (data.meals === null) {
                result.innerHTML = "<h3>❌ Resep tidak ditemukan.</h3>";
                return;
            }

            const meal = data.meals[0];

            // Membuat daftar bahan
            let bahan = "";

            for (let i = 1; i <= 20; i++) {

                let namaBahan = meal[`strIngredient${i}`];
                let ukuran = meal[`strMeasure${i}`];

                if (namaBahan && namaBahan.trim() !== "") {

                    bahan += `
                        <li>${namaBahan} - ${ukuran}</li>
                    `;
                }
            }

            result.innerHTML = `
                <div class="recipe-card">

                    <h2>${meal.strMeal}</h2>

                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

                    <p><strong>🍽️ Kategori :</strong> ${meal.strCategory}</p>

                    <p><strong>🌍 Asal :</strong> ${meal.strArea}</p>

                    <h3>🥩 Bahan-bahan</h3>

                    <ul style="text-align:left; margin:20px;">
                        ${bahan}
                    </ul>

                    <h3>📖 Cara Membuat</h3>

                    <p>${meal.strInstructions}</p>

                    <a href="${meal.strYoutube}" target="_blank">
                        ▶ Tonton Video
                    </a>

                </div>
            `;

        })
        .catch(error => {

            result.innerHTML = "<p>Terjadi kesalahan.</p>";

            console.log(error);

        });

}

// Klik tombol
searchBtn.addEventListener("click", cariResep);

// Tekan Enter
searchInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        cariResep();
    }

});