/* ==========================================================
   Şelale Alağaş – profil sayfası
   Alt bilgideki yılı otomatik günceller.
   ========================================================== */

var year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}
