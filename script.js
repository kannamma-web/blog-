let blogPosts = JSON.parse(localStorage.getItem('blogPosts')) || [
    {
        id: 1,
        title: "Getting Started with Web Development",
        description: "Learn the basics of HTML, CSS, and JavaScript to build your first website.",
        content: "Web development is an exciting field that combines creativity with technical skills. In this post, we'll explore the fundamental technologies that power the modern web.",
        image: "https://via.placeholder.com/400x200/007bff/ffffff?text=Web+Development",
        date: new Date().toLocaleDateString()
    },
    {
        id: 2,
        title: "CSS Grid vs Flexbox",
        description: "Understanding when to use CSS Grid and when to use Flexbox for layouts.",
        content: "CSS Grid and Flexbox are two powerful layout systems in CSS. While they might seem similar, they serve different purposes.",
        image: "https://via.placeholder.com/400x200/28a745/ffffff?text=CSS+Layouts",
        date: new Date().toLocaleDateString()
    }
];

document.addEventListener('DOMContentLoaded', function() {
    loadPosts();
    document.getElementById('add-post-form').addEventListener('submit', addPost);
});

function loadPosts() {
    const container = document.getElementById('posts-container');
    container.innerHTML = '';
    
    blogPosts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.onclick = () => showPost(post.id);
        
        card.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="post-image">
            <div class="post-content">
                <h3 class="post-title">${post.title}</h3>
                <p class="post-description">${post.description}</p>
                <p class="post-date">${post.date}</p>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function showPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;
    
    document.getElementById('single-post').innerHTML = `
        <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
        <h1>${post.title}</h1>
        <p style="color: #666; margin-bottom: 1rem;">${post.date}</p>
        <div style="line-height: 1.8; font-size: 1.1rem;">${post.content}</div>
    `;
    
    showPage('post-page');
}

function showHome() {
    loadPosts();
    showPage('home-page');
}

function showAbout() {
    showPage('about-page');
}

function showContact() {
    showPage('contact-page');
}

function showAddPost() {
    showPage('add-post-page');
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function addPost(e) {
    e.preventDefault();
    
    const newPost = {
        id: Date.now(),
        title: document.getElementById('post-title').value,
        description: document.getElementById('post-description').value,
        content: document.getElementById('post-content').value,
        image: document.getElementById('post-image').value || 'https://via.placeholder.com/400x200/6c757d/ffffff?text=No+Image',
        date: new Date().toLocaleDateString()
    };
    
    blogPosts.unshift(newPost);
    localStorage.setItem('blogPosts', JSON.stringify(blogPosts));
    
    document.getElementById('add-post-form').reset();
    alert('Post added successfully!');
    showHome();
}

showHome();