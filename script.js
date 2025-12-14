/* =========================
   BLOG LIST (index.html)
========================= */

const blogList = document.getElementById("blogList");

if (blogList) {
    let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

    if (blogs.length === 0) {
        blogList.innerHTML = "<p style='text-align:center'>No blogs published yet.</p>";
    } else {
        blogList.innerHTML = "";

        blogs.forEach((blog, index) => {
            blogList.innerHTML += `
                <div class="blog-card">
    <img src="${blog.image}" alt="Blog Image">

    <div class="blog-content">
        <h3>${blog.title}</h3>
        <small>✍️ ${blog.author} | 📅 ${blog.date}</small>

        <p>${blog.description.substring(0, 100)}...</p>

        <div class="blog-actions">
            <a href="view.html?id=${index}" class="read-more">
                <i class="fas fa-book-open"></i> Read
            </a>

            <a href="edit.html?id=${index}" class="edit-btn">
                <i class="fas fa-pen"></i> Edit
            </a>

            <button class="delete-btn" onclick="deleteBlog(${index})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    </div>
</div>

            `;
        });
    }
}

/* =========================
   CREATE BLOG (create.html)
========================= */

const blogForm = document.getElementById("blogForm");

if (blogForm) {
    blogForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const image = document.getElementById("image").value.trim();
        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("content").value.trim();
        const author = document.getElementById("author").value.trim();

        if (!image || !title || !description || !author) {
            alert("Please fill all fields!");
            return;
        }

        const date = new Date().toLocaleDateString();

        let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

        blogs.push({
            image,
            title,
            description,
            author,
            date
        });

        localStorage.setItem("blogs", JSON.stringify(blogs));

        alert("Blog Published Successfully! 🎉");
        blogForm.reset();
        window.location.href = "index.html";
    });
}

/* =========================
   VIEW BLOG (view.html)
========================= */

const blogTitle = document.getElementById("blogTitle");
const blogImage = document.getElementById("blogImage");
const blogDescription = document.getElementById("blogDescription");
const blogMeta = document.getElementById("blogMeta");

if (blogTitle && blogImage && blogDescription) {
    const params = new URLSearchParams(window.location.search);
    const blogId = params.get("id");

    let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

    if (blogs[blogId]) {
        blogTitle.innerText = blogs[blogId].title;
        blogImage.src = blogs[blogId].image;
        blogDescription.innerText = blogs[blogId].description;

        if (blogMeta) {
            blogMeta.innerText = `✍️ ${blogs[blogId].author} | 📅 ${blogs[blogId].date}`;
        }
    } else {
        blogTitle.innerText = "Blog Not Found";
        blogDescription.innerText = "This blog does not exist.";
    }
}

/* =========================
   DELETE BLOG
========================= */

function deleteBlog(index) {
    if (confirm("Are you sure you want to delete this blog?")) {
        let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
        blogs.splice(index, 1);
        localStorage.setItem("blogs", JSON.stringify(blogs));
        location.reload();
    }
}

/* =========================
   EDIT BLOG (edit.html)
========================= */

const editForm = document.getElementById("editForm");

if (editForm) {
    const params = new URLSearchParams(window.location.search);
    const blogId = params.get("id");

    let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const blog = blogs[blogId];

    if (blog) {
        document.getElementById("editImage").value = blog.image;
        document.getElementById("editTitle").value = blog.title;
        document.getElementById("editAuthor").value = blog.author;
        document.getElementById("editContent").value = blog.description;
    }

    editForm.addEventListener("submit", function (e) {
        e.preventDefault();

        blogs[blogId] = {
            image: editImage.value.trim(),
            title: editTitle.value.trim(),
            author: editAuthor.value.trim(),
            description: editContent.value.trim(),
            date: blog.date
        };

        localStorage.setItem("blogs", JSON.stringify(blogs));
        alert("Blog Updated Successfully! ✨");
        window.location.href = "index.html";
    });
}
