document.addEventListener("alpine:init", () => {
  Alpine.data("product", () => ({
    items: [
      { id: 1, name: "alamak", img: "sepatu 5.jfif", price: 20000 },
      { id: 2, name: "cihuy", img: "sepatu 4.jfif", price: 20000 },
      { id: 3, name: "woi", img: "sepatu 3.jfif", price: 20000 },
      { id: 4, name: "apasoh", img: "sepatu 2.jfif", price: 20000 },
      { id: 5, name: "speed", img: "sepatu 1.jfif", price: 20000 },
    ],
  }));
});
