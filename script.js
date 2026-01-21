// Store for live posts
let livePosts = [];

// Markdown parser - simple implementation
function parseMarkdown(markdown) {
    let html = markdown;
    
    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // Code blocks
    html = html.replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>');
    
    // Inline code
    html = html.replace(/`([^`]+)`/gim, '<code>$1</code>');
    
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');
    
    // Italic
    html = html.replace(/\*(.*?)\*/gim, '<em>$1</em>');
    
    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2">$1</a>');
    
    // Blockquotes
    html = html.replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>');
    
    // Lists
    html = html.replace(/^\* (.*$)/gim, '<li>$1</li>');
    html = html.replace(/^- (.*$)/gim, '<li>$1</li>');
    html = html.replace(/^\d+\. (.*$)/gim, '<li>$1</li>');
    
    // Wrap consecutive list items in ul tags
    html = html.replace(/(<li>.*<\/li>)/gims, function(match) {
        return '<ul>' + match + '</ul>';
    });
    
    // Line breaks
    html = html.replace(/\n\n/gim, '</p><p>');
    html = '<p>' + html + '</p>';
    
    // Clean up empty paragraphs
    html = html.replace(/<p><\/p>/gim, '');
    html = html.replace(/<p>(<h[1-6]>)/gim, '$1');
    html = html.replace(/(<\/h[1-6]>)<\/p>/gim, '$1');
    html = html.replace(/<p>(<ul>)/gim, '$1');
    html = html.replace(/(<\/ul>)<\/p>/gim, '$1');
    html = html.replace(/<p>(<pre>)/gim, '$1');
    html = html.replace(/(<\/pre>)<\/p>/gim, '$1');
    html = html.replace(/<p>(<blockquote>)/gim, '$1');
    html = html.replace(/(<\/blockquote>)<\/p>/gim, '$1');
    
    return html;
}

// Set current date
function setCurrentDate() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    document.getElementById('current-date').textContent = now.toLocaleDateString('en-US', options);
}

// Load markdown files
async function loadPosts() {
    const postsContainer = document.getElementById('posts-container');
    const loading = document.getElementById('loading');
    
    // First load live posts from localStorage
    loadLivePosts();
    
    // List of markdown files to load
    const postFiles = [
        'posts/welcome.md',
        'posts/javascript-tips.md',
        'posts/css-tricks.md'
    ];
    
    try {
        for (let i = 0; i < postFiles.length; i++) {
            const file = postFiles[i];
            try {
                const response = await fetch(file);
                if (response.ok) {
                    const markdown = await response.text();
                    const html = parseMarkdown(markdown);
                    
                    const postElement = document.createElement('div');
                    postElement.className = 'post';
                    postElement.innerHTML = html;
                    postElement.style.animationDelay = `${(livePosts.length + i) * 0.2}s`;
                    
                    postsContainer.appendChild(postElement);
                }
            } catch (error) {
                console.log(`Could not load ${file}:`, error);
            }
        }
        
        // If no posts were loaded (including live posts), show a message
        if (postsContainer.children.length === 0) {
            postsContainer.innerHTML = `
                <div class="post">
                    <h2>Welcome to the Developer's Notebook</h2>
                    <p>No posts found. Create some markdown files in the <code>posts/</code> directory to get started!</p>
                    <p>Or click the "✏️ Write New Post" button above to create your first post!</p>
                    <p>Expected files:</p>
                    <ul>
                        <li><code>posts/welcome.md</code></li>
                        <li><code>posts/javascript-tips.md</code></li>
                        <li><code>posts/css-tricks.md</code></li>
                    </ul>
                </div>
            `;
        }
        
    } catch (error) {
        console.error('Error loading posts:', error);
        if (postsContainer.children.length === 0) {
            postsContainer.innerHTML = `
                <div class="post">
                    <h2>Error Loading Posts</h2>
                    <p>There was an error loading the blog posts. You can still create new posts using the editor above!</p>
                </div>
            `;
        }
    } finally {
        loading.classList.add('hidden');
    }
}

// Initialize the blog
document.addEventListener('DOMContentLoaded', function() {
    setCurrentDate();
    loadPosts();
    initializeEditor();
});

// Editor functionality
function initializeEditor() {
    const toggleBtn = document.getElementById('toggle-editor');
    const editorContainer = document.getElementById('editor-container');
    const previewBtn = document.getElementById('preview-btn');
    const publishBtn = document.getElementById('publish-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const markdownEditor = document.getElementById('markdown-editor');
    const previewContainer = document.getElementById('preview-container');
    const previewContent = document.getElementById('preview-content');
    const titleInput = document.getElementById('post-title');
    
    // Toggle editor visibility
    toggleBtn.addEventListener('click', function() {
        editorContainer.classList.toggle('hidden');
        if (!editorContainer.classList.contains('hidden')) {
            titleInput.focus();
        }
    });
    
    // Preview functionality
    previewBtn.addEventListener('click', function() {
        const markdown = markdownEditor.value;
        const title = titleInput.value || 'Untitled Post';
        
        if (markdown.trim()) {
            const html = parseMarkdown(markdown);
            previewContent.innerHTML = `<h2>${title}</h2>${html}`;
            previewContainer.classList.toggle('hidden');
            
            previewBtn.textContent = previewContainer.classList.contains('hidden') 
                ? '👁️ Preview' 
                : '📝 Edit';
        }
    });
    
    // Publish functionality
    publishBtn.addEventListener('click', function() {
        const markdown = markdownEditor.value;
        const title = titleInput.value || 'Untitled Post';
        
        if (markdown.trim()) {
            publishLivePost(title, markdown);
            
            // Clear editor
            markdownEditor.value = '';
            titleInput.value = '';
            previewContainer.classList.add('hidden');
            editorContainer.classList.add('hidden');
            previewBtn.textContent = '👁️ Preview';
        } else {
            alert('Please write some content before publishing!');
        }
    });
    
    // Cancel functionality
    cancelBtn.addEventListener('click', function() {
        if (markdownEditor.value.trim() || titleInput.value.trim()) {
            if (confirm('Are you sure you want to cancel? Your changes will be lost.')) {
                markdownEditor.value = '';
                titleInput.value = '';
                previewContainer.classList.add('hidden');
                editorContainer.classList.add('hidden');
                previewBtn.textContent = '👁️ Preview';
            }
        } else {
            editorContainer.classList.add('hidden');
        }
    });
    
    // Auto-resize textarea
    markdownEditor.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.max(300, this.scrollHeight) + 'px';
    });
}

// Publish a live post
function publishLivePost(title, markdown) {
    const post = {
        id: Date.now(),
        title: title,
        content: markdown,
        timestamp: new Date()
    };
    
    // Add to live posts array at the beginning
    livePosts.unshift(post);
    
    // Create and insert the post element
    const postsContainer = document.getElementById('posts-container');
    const postElement = createPostElement(title, markdown, true);
    
    // Insert at the beginning
    postsContainer.insertBefore(postElement, postsContainer.firstChild);
    
    // Animate in
    setTimeout(() => {
        postElement.style.opacity = '1';
        postElement.style.transform = 'translateY(0)';
    }, 100);
    
    // Save to localStorage for persistence
    localStorage.setItem('livePosts', JSON.stringify(livePosts));
    
    // Show success message
    showNotification('Post published successfully! 🎉');
}

// Create a post element
function createPostElement(title, markdown, isLive = false) {
    const postElement = document.createElement('div');
    postElement.className = 'post';
    
    if (isLive) {
        postElement.style.opacity = '0';
        postElement.style.transform = 'translateY(-20px)';
        postElement.style.transition = 'all 0.6s ease';
        postElement.style.borderLeftColor = '#ff6b6b'; // Different color for live posts
    }
    
    const html = parseMarkdown(markdown);
    postElement.innerHTML = `<h2>${title}</h2>${html}`;
    
    return postElement;
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #81c784;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.9rem;
        z-index: 1000;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Load live posts from localStorage
function loadLivePosts() {
    const saved = localStorage.getItem('livePosts');
    if (saved) {
        livePosts = JSON.parse(saved);
        
        const postsContainer = document.getElementById('posts-container');
        
        // Add live posts to the beginning
        livePosts.forEach((post, index) => {
            const postElement = createPostElement(post.title, post.content, true);
            postElement.style.animationDelay = `${index * 0.1}s`;
            postsContainer.appendChild(postElement);
        });
    }
}