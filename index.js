// DOM Elements
const likeButtons = document.querySelectorAll('.like-btn');
const commentInputs = document.querySelectorAll('.add-comment input');
const commentButtons = document.querySelectorAll('.add-comment button');
const stories = document.querySelectorAll('.story');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeLikeButtons();
    initializeCommentSystem();
    initializeStories();
    initializeSearch();
});

// Like functionality
function initializeLikeButtons() {
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            toggleLike(this);
        });
    });
}

function toggleLike(button) {
    const post = button.closest('.post');
    const likesCountElement = post.querySelector('.likes-count');
    let currentLikes = parseInt(likesCountElement.textContent.replace(',', ''));
    
    if (button.classList.contains('liked')) {
        // Unlike
        button.classList.remove('liked');
        button.classList.remove('fas');
        button.classList.add('far');
        currentLikes--;
        
        // Remove animation class
        button.classList.remove('animate');
    } else {
        // Like
        button.classList.add('liked');
        button.classList.remove('far');
        button.classList.add('fas');
        currentLikes++;
        
        // Add animation
        button.classList.add('animate');
        setTimeout(() => {
            button.classList.remove('animate');
        }, 300);
    }
    
    // Update likes count with proper formatting
    likesCountElement.textContent = formatNumber(currentLikes);
}

// Comment system
function initializeCommentSystem() {
    commentInputs.forEach((input, index) => {
        const button = commentButtons[index];
        
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                button.style.opacity = '1';
                button.style.pointerEvents = 'auto';
            } else {
                button.style.opacity = '0.3';
                button.style.pointerEvents = 'none';
            }
        });
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim()) {
                postComment(this);
            }
        });
        
        button.addEventListener('click', function() {
            if (input.value.trim()) {
                postComment(input);
            }
        });
    });
}

function postComment(input) {
    const commentText = input.value.trim();
    if (!commentText) return;
    
    // Simulate posting comment
    console.log('Posting comment:', commentText);
    
    // Clear input
    input.value = '';
    
    // Reset button state
    const button = input.nextElementSibling;
    button.style.opacity = '0.3';
    button.style.pointerEvents = 'none';
    
    // Show success feedback (you could add a toast notification here)
    showNotification('Comment posted!');
}

// Stories functionality
function initializeStories() {
    stories.forEach(story => {
        story.addEventListener('click', function() {
            const username = this.querySelector('span').textContent;
            openStory(username);
        });
    });
}

function openStory(username) {
    // Simulate opening story viewer
    console.log('Opening story for:', username);
    showNotification(`Opening ${username}'s story`);
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 2) {
                performSearch(query);
            }
        });
    }
}

function performSearch(query) {
    // Simulate search functionality
    console.log('Searching for:', query);
}

// Utility functions
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString();
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 70px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 10000;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Infinite scroll simulation
let isLoading = false;

function loadMorePosts() {
    if (isLoading) return;
    
    isLoading = true;
    console.log('Loading more posts...');
    
    // Simulate loading delay
    setTimeout(() => {
        // In a real app, you would fetch more posts from an API
        console.log('More posts loaded');
        isLoading = false;
    }, 1000);
}

// Check if user scrolled to bottom
window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 1000) {
        loadMorePosts();
    }
});

// Double tap to like (mobile)
let lastTap = 0;

document.addEventListener('touchend', function(e) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    
    if (tapLength < 500 && tapLength > 0) {
        // Double tap detected
        const postImage = e.target.closest('.post-image');
        if (postImage) {
            const post = postImage.closest('.post');
            const likeButton = post.querySelector('.like-btn');
            
            if (!likeButton.classList.contains('liked')) {
                toggleLike(likeButton);
                
                // Show heart animation on image
                showHeartAnimation(postImage);
            }
        }
    }
    
    lastTap = currentTime;
});

function showHeartAnimation(container) {
    const heart = document.createElement('i');
    heart.className = 'fas fa-heart';
    heart.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 80px;
        color: white;
        pointer-events: none;
        z-index: 100;
        animation: heartPop 0.8s ease-out forwards;
    `;
    
    // Add keyframes for heart animation
    if (!document.querySelector('#heartAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartAnimation';
        style.textContent = `
            @keyframes heartPop {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 0;
                }
                50% {
                    transform: translate(-50%, -50%) scale(1.2);
                    opacity: 1;
                }
                100% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    container.style.position = 'relative';
    container.appendChild(heart);
    
    setTimeout(() => {
        container.removeChild(heart);
    }, 800);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'L' to like the first visible post
    if (e.key.toLowerCase() === 'l' && !e.target.matches('input, textarea')) {
        const firstPost = document.querySelector('.post');
        if (firstPost) {
            const likeButton = firstPost.querySelector('.like-btn');
            toggleLike(likeButton);
        }
    }
    
    // Press '/' to focus search
    if (e.key === '/' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// Smooth scroll for stories
const storiesContainer = document.querySelector('.stories-container');
if (storiesContainer) {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    storiesContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - storiesContainer.offsetLeft;
        scrollLeft = storiesContainer.scrollLeft;
    });
    
    storiesContainer.addEventListener('mouseleave', () => {
        isDown = false;
    });
    
    storiesContainer.addEventListener('mouseup', () => {
        isDown = false;
    });
    
    storiesContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - storiesContainer.offsetLeft;
        const walk = (x - startX) * 2;
        storiesContainer.scrollLeft = scrollLeft - walk;
    });
}