const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const mainNav = document.querySelector('.main-nav');
const filterButtons = document.querySelectorAll('.filter-btn');
const revealItems = document.querySelectorAll('.reveal');
const currentYear = document.getElementById('current-year');
const prayerForm = document.querySelector('#prayer-form');
const contactForm = document.querySelector('#contact-form');
const adminLoginForm = document.querySelector('#admin-login-form');
const noticeForm = document.querySelector('#notice-form');
const noticeList = document.querySelector('#notice-list');
const noticeAdminPanel = document.querySelector('#notice-admin-panel');
const logoutButton = document.querySelector('#admin-logout');
const userForm = document.querySelector('#user-form');
const scheduleList = document.querySelector('#monthly-schedule-list');
const scheduleAdminPanel = document.querySelector('#schedule-admin-panel');
const scheduleForm = document.querySelector('#schedule-form');
const sacramentButtons = document.querySelectorAll('.sacrament-info-button');
const sacramentModal = document.querySelector('#sacrament-modal');
const sacramentRegistrationForm = document.querySelector('#sacrament-registration-form');

const NOTICE_STORAGE_KEY = 'picm-avisos';
const SCHEDULE_STORAGE_KEY = 'picm-agenda-mensual';
const ADMIN_SESSION_KEY = 'picm-admin-session';
const USERS_STORAGE_KEY = 'picm-admin-users';
const SUPERADMIN_USER = 'superadmin';
const SUPERADMIN_PASSWORD = 'PICM2026!';
const SACRAMENT_REGISTRATION_KEY = 'picm-inscripciones-sacramentos';

const savedTheme = localStorage.getItem('iglesia-theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
  if (themeToggle) {
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark-mode');
    localStorage.setItem('iglesia-theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });
}

if (mobileNavToggle && mainNav) {
  mobileNavToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  mainNav.querySelectorAll('a').forEach((item) => {
    item.addEventListener('click', () => mainNav.classList.remove('open'));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));

    const cards = document.querySelectorAll('.event-card');
    cards.forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.style.display = visible ? 'block' : 'none';
    });
  });
});

const showToast = (message) => {
  let toast = document.querySelector('.toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('visible');

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove('visible');
  }, 2600);
};

const sacramentDetails = {
  bautismo: {
    title: 'Bautismo',
    description: 'El Bautismo es el inicio de la vida cristiana y la incorporación a la comunidad de fe.',
    requirements: ['Acta de nacimiento del niño o niña.', 'Documento de identidad de los padres y padrinos.', 'Participar en el encuentro de preparación.'],
    registrationOpen: true,
  },
  comunion: {
    title: 'Primera Comunión',
    description: 'Un camino de preparación para recibir a Cristo en la Eucaristía y crecer en la vida comunitaria.',
    requirements: ['Edad escolar y asistencia a catequesis.', 'Acta de nacimiento.', 'Participar en las reuniones familiares.'],
    registrationOpen: true,
  },
  confirmacion: {
    title: 'Confirmación',
    description: 'Un proceso de formación para fortalecer la fe y vivir con alegría la misión cristiana.',
    requirements: ['Edad recomendada desde los 14 años.', 'Acta de nacimiento o bautismo.', 'Asistencia al proceso de formación.'],
    registrationOpen: true,
  },
  matrimonio: {
    title: 'Matrimonio',
    description: 'Acompañamiento pastoral para las parejas que desean celebrar su unión sacramental.',
    requirements: ['Entrevista inicial con la parroquia.', 'Documentos personales y sacramentales.', 'Participar en la preparación matrimonial.'],
    registrationOpen: false,
  },
  confesion: {
    title: 'Confesión',
    description: 'Un encuentro con la misericordia de Dios a través de la reconciliación y el perdón.',
    requirements: ['Consultar los horarios disponibles.', 'Acercarse con libertad y disposición de corazón.'],
    registrationOpen: false,
  },
  uncion: {
    title: 'Unción de los enfermos',
    description: 'La comunidad acompaña con oración y esperanza a quienes viven una enfermedad o fragilidad.',
    requirements: ['Solicitar acompañamiento pastoral.', 'Indicar la ubicación de la persona enferma.'],
    registrationOpen: false,
  },
};

let activeSacrament = null;

const closeSacramentModal = () => {
  if (!sacramentModal) return;
  sacramentModal.hidden = true;
  document.body.classList.remove('modal-open');
  sacramentRegistrationForm?.reset();
};

const openSacramentModal = (sacramentKey) => {
  const details = sacramentDetails[sacramentKey];
  if (!sacramentModal || !details) return;
  activeSacrament = details;
  document.querySelector('#sacrament-modal-title').textContent = details.title;
  document.querySelector('#sacrament-modal-description').textContent = details.description;
  const requirements = document.querySelector('#sacrament-modal-requirements');
  requirements.replaceChildren();
  details.requirements.forEach((requirement) => {
    const item = document.createElement('li');
    item.textContent = requirement;
    requirements.append(item);
  });
  const status = document.querySelector('#sacrament-registration-status');
  status.className = `registration-status ${details.registrationOpen ? 'is-open' : 'is-closed'}`;
  status.textContent = details.registrationOpen ? 'Inscripciones abiertas' : 'Inscripciones cerradas por el momento';
  document.querySelector('#sacrament-registration-panel').hidden = !details.registrationOpen;
  sacramentModal.hidden = false;
  document.body.classList.add('modal-open');
};

sacramentButtons.forEach((button) => {
  button.addEventListener('click', () => openSacramentModal(button.dataset.sacrament));
});

document.querySelectorAll('[data-close-sacrament]').forEach((element) => {
  element.addEventListener('click', closeSacramentModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && sacramentModal && !sacramentModal.hidden) closeSacramentModal();
});

if (sacramentRegistrationForm) {
  sacramentRegistrationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!activeSacrament?.registrationOpen) return;
    const formData = new FormData(sacramentRegistrationForm);
    const registrations = JSON.parse(localStorage.getItem(SACRAMENT_REGISTRATION_KEY) || '[]');
    registrations.push({
      id: Date.now(),
      sacrament: activeSacrament.title,
      name: formData.get('name')?.toString().trim(),
      email: formData.get('email')?.toString().trim(),
      phone: formData.get('phone')?.toString().trim(),
    });
    localStorage.setItem(SACRAMENT_REGISTRATION_KEY, JSON.stringify(registrations));
    closeSacramentModal();
    showToast(`Inscripción enviada para ${activeSacrament.title}.`);
  });
}

if (prayerForm) {
  prayerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(prayerForm);
    const name = formData.get('name')?.toString().trim() || 'persona';
    showToast(`Gracias, ${name}. Nuestra comunidad estará en oración por ti.`);
    prayerForm.reset();
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name')?.toString().trim() || 'amiga(o)';
    showToast(`Gracias, ${name}. Pronto nos pondremos en contacto.`);
    contactForm.reset();
  });
}

const getNotices = () => JSON.parse(localStorage.getItem(NOTICE_STORAGE_KEY) || '[]');

const getUsers = () => {
  const savedUsers = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || 'null');
  if (savedUsers) return savedUsers;

  const defaultUsers = [{ username: SUPERADMIN_USER, password: SUPERADMIN_PASSWORD, role: 'superadmin', blocked: false }];
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
};

const getAdminSession = () => {
  const savedSession = sessionStorage.getItem(ADMIN_SESSION_KEY);
  if (savedSession === 'true') return { username: SUPERADMIN_USER, role: 'superadmin' };
  if (!savedSession) return null;

  try {
    return JSON.parse(savedSession);
  } catch {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    return null;
  }
};

const updateAdminNavigation = () => {
  const navActions = document.querySelector('.nav-actions');
  const currentPath = window.location.pathname;
  const authLink = document.querySelector('[data-auth-link]');
  const session = getAdminSession();

  if (authLink) authLink.remove();
  if (!navActions || currentPath.endsWith('/admin.html')) return;

  const link = document.createElement('a');
  link.className = 'admin-nav-link text-link';
  link.dataset.authLink = 'true';
  link.href = currentPath.includes('/pages/') ? 'admin.html' : 'pages/admin.html';
  link.innerHTML = session
    ? '<i class="fa-solid fa-users-gear"></i> Usuarios'
    : '<i class="fa-solid fa-right-to-bracket"></i> Iniciar sesión';
  navActions.prepend(link);
};

const renderNotices = () => {
  if (!noticeList) return;

  const notices = getNotices();
  const emptyState = document.querySelector('#empty-notices');
  notices.forEach((notice) => {
    const article = document.createElement('article');
    article.className = 'news-card notice-card reveal visible';

    const body = document.createElement('div');
    body.className = 'news-body';
    const tag = document.createElement('span');
    tag.className = 'news-tag';
    tag.textContent = notice.category;
    const date = document.createElement('p');
    date.className = 'news-date';
    date.textContent = notice.date;
    const title = document.createElement('h3');
    title.textContent = notice.title;
    const summary = document.createElement('p');
    summary.textContent = notice.summary;
    const content = document.createElement('p');
    content.className = 'notice-content';
    content.textContent = notice.content;

    body.append(tag, date, title, summary, content);
    article.append(body);
    noticeList.prepend(article);
  });

  if (emptyState) emptyState.hidden = noticeList.children.length > 0;
};

const setAdminVisibility = () => {
  const dashboard = document.querySelector('#admin-dashboard');
  const loginPanel = document.querySelector('#admin-login-panel');
  const userManagement = document.querySelector('#user-management');
  const session = getAdminSession();
  const isLoggedIn = Boolean(session);
  if (dashboard) dashboard.hidden = !isLoggedIn;
  if (loginPanel) loginPanel.hidden = isLoggedIn;
  if (noticeAdminPanel) noticeAdminPanel.hidden = !isLoggedIn;
  if (scheduleAdminPanel) scheduleAdminPanel.hidden = !isLoggedIn;
  document.querySelectorAll('[data-admin-only]').forEach((item) => {
    item.hidden = !isLoggedIn;
  });
  if (userManagement) userManagement.hidden = !isLoggedIn || session.role !== 'superadmin';
  const welcome = document.querySelector('#admin-welcome');
  if (welcome && session) welcome.textContent = `Sesión activa: ${session.username}`;
  updateAdminNavigation();
};

const getSchedule = () => {
  const savedSchedule = JSON.parse(localStorage.getItem(SCHEDULE_STORAGE_KEY) || 'null');
  if (savedSchedule) return savedSchedule;

  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const defaultSchedule = [
    { id: `${month}-01-misa`, date: `${month}-01`, time: '07:00', activity: 'Santa Misa', location: 'Iglesia parroquial' },
    { id: `${month}-05-rosario`, date: `${month}-05`, time: '18:30', activity: 'Rosario comunitario', location: 'Capilla' },
    { id: `${month}-10-adoracion`, date: `${month}-10`, time: '19:00', activity: 'Adoración', location: 'Salón parroquial' },
    { id: `${month}-15-formacion`, date: `${month}-15`, time: '18:00', activity: 'Formación bíblica', location: 'Aula de formación' },
    { id: `${month}-20-via-crucis`, date: `${month}-20`, time: '18:00', activity: 'Via Crucis', location: 'Patio central' },
    { id: `${month}-25-misa`, date: `${month}-25`, time: '19:00', activity: 'Santa Misa', location: 'Iglesia parroquial' },
    { id: `${month}-30-encuentro`, date: `${month}-30`, time: '10:00', activity: 'Encuentro comunitario', location: 'Salón parroquial' },
  ];
  localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(defaultSchedule));
  return defaultSchedule;
};

const formatScheduleDate = (date) => new Intl.DateTimeFormat('es-DO', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date(`${date}T12:00:00`));

const renderSchedule = () => {
  if (!scheduleList) return;
  const schedule = getSchedule().sort((first, second) => `${first.date}${first.time}`.localeCompare(`${second.date}${second.time}`));
  const monthLabel = document.querySelector('#schedule-month-label');
  const emptyState = document.querySelector('#empty-schedule');
  if (monthLabel) {
    const firstDate = schedule[0]?.date ? new Date(`${schedule[0].date}T12:00:00`) : new Date();
    monthLabel.textContent = new Intl.DateTimeFormat('es-DO', { month: 'long', year: 'numeric' }).format(firstDate);
  }
  scheduleList.replaceChildren();

  schedule.forEach((entry) => {
    const row = document.createElement('tr');
    [formatScheduleDate(entry.date), entry.time, entry.activity, entry.location].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    const actions = document.createElement('td');
    actions.dataset.adminOnly = 'true';
    const editButton = document.createElement('button');
    editButton.className = 'icon-button';
    editButton.type = 'button';
    editButton.title = 'Editar actividad';
    editButton.setAttribute('aria-label', `Editar ${entry.activity}`);
    editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';
    editButton.addEventListener('click', () => {
      document.querySelector('#schedule-edit-id').value = entry.id;
      document.querySelector('#schedule-date').value = entry.date;
      document.querySelector('#schedule-time').value = entry.time;
      document.querySelector('#schedule-activity').value = entry.activity;
      document.querySelector('#schedule-location').value = entry.location;
      document.querySelector('#schedule-form-title').textContent = 'Editar actividad';
      document.querySelector('#schedule-submit-label').textContent = 'Guardar cambios';
      document.querySelector('#schedule-cancel-edit').hidden = false;
      document.querySelector('#schedule-admin-panel').scrollIntoView({ behavior: 'smooth' });
    });
    const deleteButton = document.createElement('button');
    deleteButton.className = 'icon-button';
    deleteButton.type = 'button';
    deleteButton.title = 'Eliminar actividad';
    deleteButton.setAttribute('aria-label', `Eliminar ${entry.activity}`);
    deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteButton.addEventListener('click', () => {
      localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(getSchedule().filter((item) => item.id !== entry.id)));
      renderSchedule();
      showToast('Actividad eliminada.');
    });
    actions.append(editButton, deleteButton);
    row.append(actions);
    scheduleList.append(row);
  });
  if (emptyState) emptyState.hidden = schedule.length > 0;
  setAdminVisibility();
};

const resetScheduleForm = () => {
  if (!scheduleForm) return;
  scheduleForm.reset();
  document.querySelector('#schedule-edit-id').value = '';
  document.querySelector('#schedule-form-title').textContent = 'Agregar actividad';
  document.querySelector('#schedule-submit-label').textContent = 'Agregar actividad';
  document.querySelector('#schedule-cancel-edit').hidden = true;
};

if (scheduleList) renderSchedule();

if (scheduleForm) {
  scheduleForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!getAdminSession()) return;
    const formData = new FormData(scheduleForm);
    const editId = formData.get('editId')?.toString();
    const entry = {
      id: editId || `schedule-${Date.now()}`,
      date: formData.get('date')?.toString(),
      time: formData.get('time')?.toString(),
      activity: formData.get('activity')?.toString().trim(),
      location: formData.get('location')?.toString().trim(),
    };
    const schedule = getSchedule();
    const updatedSchedule = editId ? schedule.map((item) => item.id === editId ? entry : item) : [...schedule, entry];
    localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(updatedSchedule));
    resetScheduleForm();
    renderSchedule();
    showToast(editId ? 'Actividad actualizada.' : 'Actividad agregada al mes.');
  });
}

const cancelScheduleEdit = document.querySelector('#schedule-cancel-edit');
if (cancelScheduleEdit) cancelScheduleEdit.addEventListener('click', resetScheduleForm);

if (noticeList) renderNotices();

if (adminLoginForm) {
  setAdminVisibility();
  adminLoginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(adminLoginForm);
    const username = formData.get('username')?.toString().trim();
    const password = formData.get('password')?.toString();

    const user = getUsers().find((item) => item.username === username && item.password === password);

    if (user && !user.blocked) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ username: user.username, role: user.role }));
      setAdminVisibility();
      showToast('Sesión iniciada. Ya puedes publicar avisos.');
      adminLoginForm.reset();
    } else if (user?.blocked) {
      showToast('Este usuario está bloqueado.');
    } else {
      showToast('El usuario o la contraseña no son correctos.');
    }
  });
}

if (noticeForm) {
  noticeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(noticeForm);
    const notice = {
      id: Date.now(),
      title: formData.get('title')?.toString().trim(),
      category: formData.get('category')?.toString().trim() || 'Comunidad',
      summary: formData.get('summary')?.toString().trim(),
      content: formData.get('content')?.toString().trim(),
      date: new Intl.DateTimeFormat('es-DO', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
    };
    const notices = getNotices();
    localStorage.setItem(NOTICE_STORAGE_KEY, JSON.stringify([...notices, notice]));
    noticeForm.reset();
    showToast('Aviso publicado en el periódico comunitario.');
    renderAdminNotices();
  });
}

const renderAdminNotices = () => {
  const adminNoticeList = document.querySelector('#admin-notice-list');
  if (!adminNoticeList) return;
  adminNoticeList.replaceChildren();
  getNotices().reverse().forEach((notice) => {
    const item = document.createElement('li');
    item.className = 'admin-notice-item';
    const details = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = notice.title;
    const date = document.createElement('small');
    date.textContent = `${notice.category} · ${notice.date}`;
    details.append(title, date);
    const deleteButton = document.createElement('button');
    deleteButton.className = 'icon-button';
    deleteButton.type = 'button';
    deleteButton.setAttribute('aria-label', `Eliminar ${notice.title}`);
    deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteButton.addEventListener('click', () => {
      localStorage.setItem(NOTICE_STORAGE_KEY, JSON.stringify(getNotices().filter((item) => item.id !== notice.id)));
      renderAdminNotices();
      showToast('Aviso eliminado.');
    });
    item.append(details, deleteButton);
    adminNoticeList.append(item);
  });
};

if (noticeAdminPanel) {
  setAdminVisibility();
  renderAdminNotices();
}

const renderUsers = () => {
  const userList = document.querySelector('#admin-user-list');
  if (!userList) return;
  const users = getUsers();
  const userCount = document.querySelector('#admin-user-count');
  if (userCount) userCount.textContent = `${users.length} usuario${users.length === 1 ? '' : 's'}`;
  userList.replaceChildren();

  users.forEach((user) => {
    const item = document.createElement('li');
    item.className = 'admin-notice-item';
    const details = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = user.username;
    const status = document.createElement('small');
    status.textContent = user.role === 'superadmin' ? 'Superadministrador' : user.blocked ? 'Administrador bloqueado' : 'Administrador';
    details.append(name, status);
    item.append(details);

    if (user.role !== 'superadmin') {
      const actions = document.createElement('div');
      actions.className = 'admin-user-actions';
      const blockButton = document.createElement('button');
      blockButton.className = 'user-action-button user-action-secondary';
      blockButton.type = 'button';
      blockButton.setAttribute('aria-label', `${user.blocked ? 'Activar' : 'Desactivar'} ${user.username}`);
      blockButton.innerHTML = `<i class="fa-solid ${user.blocked ? 'fa-unlock' : 'fa-ban'}"></i><span>${user.blocked ? 'Activar' : 'Desactivar'}</span>`;
      blockButton.addEventListener('click', () => {
        const users = getUsers().map((item) => item.username === user.username ? { ...item, blocked: !item.blocked } : item);
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
        renderUsers();
        showToast(user.blocked ? 'Usuario activado.' : 'Usuario desactivado.');
      });
      const deleteButton = document.createElement('button');
      deleteButton.className = 'user-action-button user-action-danger';
      deleteButton.type = 'button';
      deleteButton.setAttribute('aria-label', `Eliminar ${user.username}`);
      deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i><span>Eliminar</span>';
      deleteButton.addEventListener('click', () => {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(getUsers().filter((item) => item.username !== user.username)));
        renderUsers();
        showToast('Usuario eliminado.');
      });
      actions.append(blockButton, deleteButton);
      item.append(actions);
    }
    userList.append(item);
  });
};

if (userForm) {
  userForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const session = getAdminSession();
    if (!session || session.role !== 'superadmin') return;

    const formData = new FormData(userForm);
    const username = formData.get('username')?.toString().trim();
    const password = formData.get('password')?.toString();
    const users = getUsers();
    if (users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
      showToast('Ese nombre de usuario ya existe.');
      return;
    }

    users.push({ username, password, role: 'admin', blocked: false });
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    userForm.reset();
    renderUsers();
    showToast('Administrador creado correctamente.');
  });
}

if (document.querySelector('#admin-dashboard')) {
  setAdminVisibility();
  renderAdminNotices();
  getUsers();
  renderUsers();
}

if (logoutButton) {
  logoutButton.addEventListener('click', () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAdminVisibility();
    showToast('Sesión cerrada.');
  });
}

updateAdminNavigation();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));
