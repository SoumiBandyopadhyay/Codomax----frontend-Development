// Login Form Validation

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(event){

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if(email === "" || password === ""){

            alert("Please fill all fields.");

        }else{

            alert("Login Successful!");

            window.location.href = "dashboard.html";

        }

    });

}

// Register Form Validation

const registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(event){

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if(name === "" || email === "" || password === "" || confirmPassword === ""){

            alert("Please fill all fields.");
            return;

        }

        if(password.length < 6){

            alert("Password must be at least 6 characters.");
            return;

        }

        if(password !== confirmPassword){

            alert("Passwords do not match.");
            return;

        }

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}

// Delete Button Functionality

const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach(button => {

    button.addEventListener("click", function(){

        const blogCard = this.closest(".blog-card");

        if(confirm("Are you sure you want to delete this blog?")){

            blogCard.remove();

        }

    });

});

// Edit Button Functionality

const editButtons = document.querySelectorAll(".edit-btn");

editButtons.forEach(button => {

    button.addEventListener("click", function(){

        const card = this.closest(".blog-card");

        const title = card.querySelector("h2").innerText;
        const content = card.querySelector("p").innerText;

        const blogData = {
            title: title,
            category: "Technology", // Default category
            content: content
        };

        localStorage.setItem("editBlog", JSON.stringify(blogData));

        window.location.href = "create-blog.html";

    });

});

// Create Blog Form

const blogForm = document.getElementById("blogForm");

if(blogForm){

    blogForm.addEventListener("submit", function(event){

        event.preventDefault();

        const title = document.getElementById("title").value;
        const category = document.getElementById("category").value;
        const content = document.getElementById("content").value;

        if(title==="" || category==="" || content===""){

            alert("Please fill all fields.");
            return;

        }

        if(localStorage.getItem("editBlog")){

            alert("Blog Updated Successfully!");

            localStorage.removeItem("editBlog");

        }else{

            alert("Blog Published Successfully!");

        }

        window.location.href="dashboard.html";

    });

}


// Load Blog for Editing

const savedBlog = JSON.parse(localStorage.getItem("editBlog"));

if(savedBlog){

    document.getElementById("formTitle").innerText = "Edit Blog";

    document.getElementById("title").value = savedBlog.title;

    document.getElementById("category").value = savedBlog.category;

    document.getElementById("content").value = savedBlog.content;

}