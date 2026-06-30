const form = document.getElementById("bookForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let title=document.getElementById("title").value;

let author=document.getElementById("author").value;

let price=document.getElementById("price").value;

let category=document.getElementById("category").value;

if(title==""||author==""||price==""){

alert("Please fill all fields");

return;

}

alert("Book Added Successfully!");

form.reset();

});

}