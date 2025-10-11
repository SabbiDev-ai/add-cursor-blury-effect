window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");

  // Loader fade effect
  loader.style.transition = "opacity 0.5s ease";

  // একটু delay দিচ্ছি (যেমন 2.5 second)
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
      content.style.display = "block";
    }, 500); // fade out time
  }, 1000); // এখানে 2000 মানে 2 second, চাইলে বাড়াও বা কমাও
});
