// Registrazione
async function handleSignup(email, password, fullName) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

    if (error) throw error;

    alert('Registrazione completata! Controlla la tua email per confermare.');
    closeAuthModal();
    return true;
  } catch (error) {
    handleError(error, 'Errore durante la registrazione');
    return false;
  }
}

// Login
async function handleLogin(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    closeAuthModal();
    window.location.reload();
    return true;
  } catch (error) {
    handleError(error, 'Errore durante il login');
    return false;
  }
}

// Logout
async function handleLogout() {
  await supabase.auth.signOut();
  window.location.href = '/';
}

// Controlla autenticazione
async function checkAuth() {
  const { data: { session }, error } = await supabase.auth.getSession();
  
  if (error) {
    console.error('Auth error:', error);
    return null;
  }
  
  return session;
}

// Ottieni utente corrente
async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error) {
    console.error('User error:', error);
    return null;
  }
  
  return user;
}

// Modal management
function showAuthModal(mode = 'login') {
  const modal = document.getElementById('auth-modal');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  
  if (!modal) return;
  
  modal.style.display = 'block';
  
  if (mode === 'login') {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
  }
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.style.display = 'none';
}

// Inizializzazione
document.addEventListener('DOMContentLoaded', () => {
  // Setup login form
  const loginBtn = document.getElementById('login-submit');
  if (loginBtn) {
    loginBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      await handleLogin(email, password);
    });
  }
  
  // Setup signup form
  const signupBtn = document.getElementById('signup-submit');
  if (signupBtn) {
    signupBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const fullName = document.getElementById('signup-name').value;
      await handleSignup(email, password, fullName);
    });
  }
  
  // Close modal on outside click
  window.addEventListener('click', (e) => {
    const modal = document.getElementById('auth-modal');
    if (e.target === modal) {
      closeAuthModal();
    }
  });
  
  // Update nav based on auth state
  updateNavAuth();
});

// Aggiorna navigazione in base allo stato auth
async function updateNavAuth() {
  const session = await checkAuth();
  const loginBtn = document.getElementById('nav-login-btn');
  const dashboardLink = document.getElementById('nav-dashboard-link');
  const logoutBtn = document.getElementById('nav-logout-btn');
  
  if (session) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (dashboardLink) dashboardLink.style.display = 'block';
    if (logoutBtn) {
      logoutBtn.style.display = 'block';
      logoutBtn.onclick = handleLogout;
    }
  } else {
    if (loginBtn) {
      loginBtn.style.display = 'block';
      loginBtn.onclick = () => showAuthModal('login');
    }
    if (dashboardLink) dashboardLink.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
  }
}