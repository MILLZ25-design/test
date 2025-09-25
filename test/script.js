 const button = document.getElementById("change");

    button.addEventListener("click", () => {
      const currentColor = document.body.style.backgroundColor;
      document.body.style.backgroundColor = currentColor === "black" ? "white" : "black";
    });
    


