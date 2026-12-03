
// ===============================
// TO-DO LIST
// ===============================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
} catch (error) {
    tasks = [];
}

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function displayTasks() {
    if (!taskList) return;

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const taskName = document.createElement("span");
        taskName.textContent = task.name;

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.onclick = function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function () {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(taskName);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

if (addTaskBtn) {
    addTaskBtn.addEventListener("click", function () {
        const name = taskInput.value.trim();

        if (name === "") {
            alert("Please enter a task!");
            return;
        }

        tasks.push({
            name: name,
            completed: false
        });

        saveTasks();
        displayTasks();
        taskInput.value = "";
    });
}

if (clearBtn) {
    clearBtn.addEventListener("click", function () {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        displayTasks();
    });
}

displayTasks();


// ===============================
// PRODUCT LISTING
// ===============================

const products = [
    { name: "Laptop", category: "electronics", price: 45000, rating: 4.5, icon: "💻" },
    { name: "Smartphone", category: "electronics", price: 20000, rating: 4.3, icon: "📱" },
    { name: "Headphones", category: "electronics", price: 1500, rating: 4.2, icon: "🎧" },
    { name: "T-Shirt", category: "fashion", price: 500, rating: 4.0, icon: "👕" },
    { name: "Shoes", category: "fashion", price: 1800, rating: 4.4, icon: "👟" },
    { name: "Watch", category: "fashion", price: 2500, rating: 4.6, icon: "⌚" },
    { name: "Table Lamp", category: "home", price: 1200, rating: 4.1, icon: "💡" },
    { name: "Chair", category: "home", price: 3000, rating: 4.2, icon: "🪑" },
    { name: "Flower Pot", category: "home", price: 400, rating: 4.0, icon: "🪴" }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const productContainer = document.getElementById("productContainer");
const noProducts = document.getElementById("noProducts");

function displayProducts() {
    if (!productContainer) return;

    let filteredProducts = [...products];

    if (searchInput) {
        const searchText = searchInput.value.toLowerCase();

        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchText)
        );
    }

    if (categoryFilter && categoryFilter.value !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === categoryFilter.value
        );
    }

    if (sortSelect) {
        if (sortSelect.value === "low") {
            filteredProducts.sort((a, b) => a.price - b.price);
        }

        if (sortSelect.value === "high") {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        if (sortSelect.value === "rating") {
            filteredProducts.sort((a, b) => b.rating - a.rating);
        }
    }

    productContainer.innerHTML = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <p>Rating: ⭐ ${product.rating}</p>
        `;

        productContainer.appendChild(card);
    });

    if (noProducts) {
        noProducts.style.display =
            filteredProducts.length === 0 ? "block" : "none";
    }
}

if (searchInput) {
    searchInput.addEventListener("input", displayProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", displayProducts);
}

if (sortSelect) {
    sortSelect.addEventListener("change", displayProducts);
}

displayProducts();


// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        message.textContent =
            "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
    });
}
