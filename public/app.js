(function () {
    const signinForm = document.getElementById('signin-form');
    const signupForm = document.getElementById('signup-form');
    const signinCard = document.getElementById('signin-card');
    const signupCard = document.getElementById('signup-card');
    const showSignup = document.getElementById('show-signup');
    const showSignin = document.getElementById('show-signin');
    const signinError = document.getElementById('signin-error');
    const signupError = document.getElementById('signup-error');
    const authSection = document.getElementById('auth-section');
    const appSection = document.getElementById('app-section');
    const attractionsEl = document.getElementById('attractions');
    const userArea = document.getElementById('user-area');
    const signoutBtn = document.getElementById('signout');

    function showElement(el) { el.style.display = ''; }
    function hideElement(el) { el.style.display = 'none'; }

    function setUserUI(user) {
        if (user) {
            userArea.innerHTML = `<div class="user">Welcome, ${user.name}</div>`;
        } else {
            userArea.innerHTML = '';
        }
    }

    function getToken() { return localStorage.getItem('token'); }
    function setToken(t) { if (t) localStorage.setItem('token', t); else localStorage.removeItem('token'); }

    showSignup.addEventListener('click', (e) => { e.preventDefault(); hideElement(signinCard); showElement(signupCard); });
    showSignin.addEventListener('click', (e) => { e.preventDefault(); showElement(signinCard); hideElement(signupCard); });

    signinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        signinError.textContent = '';
        const email = document.getElementById('signin-email').value;
        const password = document.getElementById('signin-password').value;
        try {
            const res = await fetch('/api/signin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Sign in failed');
            setToken(data.token);
            setUserUI(data.user);
            showApp();
        } catch (err) { signinError.textContent = err.message; }
    });

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        signupError.textContent = '';
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        try {
            const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Sign up failed');
            setToken(data.token);
            setUserUI(data.user);
            showApp();
        } catch (err) { signupError.textContent = err.message; }
    });

    signoutBtn.addEventListener('click', () => {
        setToken(null);
        setUserUI(null);
        hideElement(appSection);
        showElement(authSection);
    });

    async function loadAttractions() {
        attractionsEl.innerHTML = 'Loading...';
        try {
            const token = getToken();
            const res = await fetch('/api/attractions', { headers: { Authorization: 'Bearer ' + token } });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to load attractions');
            renderAttractions(data.attractions);
        } catch (err) {
            attractionsEl.innerHTML = `<div class="error">${err.message}</div>`;
        }
    }

    function renderAttractions(list) {
        if (!list || list.length === 0) { attractionsEl.innerHTML = '<p>No attractions available.</p>'; return; }
        attractionsEl.innerHTML = '';
        list.forEach(a => {
            const card = document.createElement('article');
            card.className = 'attraction';
            card.innerHTML = `
        <img src="${a.image}" alt="${a.name}" />
        <h3>${a.name}</h3>
        <p class="loc">${a.location}</p>
        <p>${a.description}</p>
      `;
            attractionsEl.appendChild(card);
        });
    }

    function showApp() {
        hideElement(authSection);
        showElement(appSection);
        loadAttractions();
    }

    // On load, check token
    (function init() {
        const token = getToken();
        if (token) {
            // Optionally, we could decode token to get name, but we will fetch attractions and let server error if invalid.
            showApp();
            // Try to set user name by calling a protected endpoint? We rely on returned user from sign in/up. Keep it simple.
        }
    })();
})();
