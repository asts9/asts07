// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");
// let input = document.querySelector("input");

// // Only ONE event listener for the main button
// btn.addEventListener("click", function() {
//     console.log("Button clicked");
//     if (input.value.trim() === "") return; // Prevents adding empty items
  
//     let item = document.createElement("li");
//     item.innerText = input.value;
    
//     // Create the delete button
//     let deleteBtn = document.createElement("button");
    
//     // Add the icon and text
//     deleteBtn.innerHTML = '<i class="fa-solid fa-circle-minus"></i> ';
    
//     // Add a class for styling
//     deleteBtn.classList.add("delete-btn");

//     // Add the delete functionality
//  deleteBtn.addEventListener("click", function() {
//         item.remove();
//     });

//     // Append everything
//     item.appendChild(deleteBtn);
//     ul.appendChild(item);
    
//     // Clear the input
//     input.value = "";
// });


const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault();  // stops page reload
  
  console.log("Form submitted without refreshing");
});
document.querySelector("a"),addEventListener ("click", function(e){
    e.preventDefault();
    console.log("stoped navigation")
})