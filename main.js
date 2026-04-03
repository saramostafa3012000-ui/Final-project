// Main JavaScript file - separated from HTML

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== DARK / LIGHT MODE ==========
    function initTheme() {
        // Get saved theme from localStorage or default to 'dark'
        const savedTheme = localStorage.getItem('theme') || 'dark';
        
        if (savedTheme === 'light') {
            document.documentElement.classList.add('light');
            document.documentElement.classList.remove('dark');
            // Update icon
            const themeIcon = document.getElementById('themeIcon');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        } else {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
            // Update icon
            const themeIcon = document.getElementById('themeIcon');
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }
    }
    
    // Toggle theme function
    function toggleTheme() {
        const themeIcon = document.getElementById('themeIcon');
        const isDark = document.documentElement.classList.contains('dark');
        
        if (isDark) {
            // Switch to light mode
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
            localStorage.setItem('theme', 'light');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        } else {
            // Switch to dark mode
            document.documentElement.classList.remove('light');
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }
    }
    
    // Initialize theme on page load
    initTheme();
    
    // Add event listener to theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // ========== ACTIVE NAVIGATION LINK ==========
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage) {
                link.classList.add('text-purple-400');
                link.classList.add('dark:text-purple-600');
            } else {
                link.classList.remove('text-purple-400', 'dark:text-purple-600');
            }
        });
    }
    setActiveNavLink();
    
    // ========== CONTACT FORM HANDLER ==========
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const submitBtn = document.getElementById('submitBtn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const subject = document.getElementById('subject')?.value.trim() || '';
            const message = document.getElementById('message')?.value.trim() || '';
            
            if (!name) {
                showFormMessage('❌ Please enter your name', 'error');
                return;
            }
            
            if (!email) {
                showFormMessage('❌ Please enter your email address', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage('❌ Please enter a valid email address', 'error');
                return;
            }
            
            if (!message) {
                showFormMessage('❌ Please enter your message', 'error');
                return;
            }
            
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
            }
            
            setTimeout(() => {
                showFormMessage(`✅ Thank you ${name}! Your message has been sent successfully. I'll get back to you within 24 hours.`, 'success');
                
                document.getElementById('name').value = '';
                document.getElementById('email').value = '';
                document.getElementById('subject').value = '';
                document.getElementById('message').value = '';
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i> SEND MESSAGE';
                }
                
                setTimeout(() => {
                    if (formMessage) {
                        formMessage.classList.add('hidden');
                    }
                }, 5000);
                
            }, 1500);
        });
    }
    
    function showFormMessage(text, type) {
        if (!formMessage) return;
        
        formMessage.textContent = text;
        formMessage.classList.remove('hidden', 'text-green-400', 'text-red-400', 'bg-green-500/10', 'bg-red-500/10', 'p-3', 'rounded-full');
        
        if (type === 'success') {
            formMessage.classList.add('text-green-400', 'bg-green-500/10', 'p-3', 'rounded-full');
            formMessage.classList.add('dark:text-green-600', 'dark:bg-green-200/50');
        } else {
            formMessage.classList.add('text-red-400', 'bg-red-500/10', 'p-3', 'rounded-full');
            formMessage.classList.add('dark:text-red-600', 'dark:bg-red-200/50');
        }
        
        formMessage.classList.remove('hidden');
    }
    
    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ========== CONSOLE LOG ==========
    console.log('✨ Sara Mostafa Portfolio | Dark/Light Mode Enabled on all pages | JavaScript loaded');
});