document.addEventListener('DOMContentLoaded', function () {

  // Scrollspy for navigation
  let scrollSpy = new bootstrap.ScrollSpy(document.body, {
    target: '#mainNavbar'
  });

  // Filter and search projects
  const filterButtons = document.querySelectorAll('[data-filter]');
  const searchBox = document.getElementById('projectSearch');
  const cards = document.querySelectorAll('.project-item');
  let selectedYear = 'all';

  function updateProjects() {
    const text = searchBox.value.trim().toLowerCase();
    let count = 0;

    cards.forEach(function (card) {
      const year = card.dataset.year;
      const keywords = card.dataset.search.toLowerCase();

      let yearOk = false;
      if (selectedYear === 'all') {
        yearOk = true;
      } else if (year === selectedYear) {
        yearOk = true;
      }

      let textOk = false;
      if (keywords.includes(text)) {
        textOk = true;
      }

      if (yearOk && textOk) {
        card.classList.remove('d-none');
        count = count + 1;
      } else {
        card.classList.add('d-none');
      }
    });

    if (count === 0) {
      document.getElementById('projectCount').textContent = 'No projects found.';
    } else {
      document.getElementById('projectCount').textContent = 'Showing ' + count + ' projects';
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      filterButtons.forEach(function (btn) {
        btn.classList.remove('btn-dark');
        btn.classList.remove('active');
        btn.classList.add('btn-outline-dark');
      });

      button.classList.remove('btn-outline-dark');
      button.classList.add('btn-dark');
      button.classList.add('active');

      selectedYear = button.dataset.filter;
      updateProjects();
    });
  });

  searchBox.addEventListener('input', updateProjects);

  // Modal details for projects
  const projectModal = document.getElementById('projectModal');
  projectModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('projectModalTitle').textContent = button.dataset.title;
    document.getElementById('projectModalTech').textContent = 'Tools used: ' + button.dataset.tech;
    document.getElementById('projectModalDesc').textContent = button.dataset.desc;
  });

  // Contact form validation
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const feedback = document.getElementById('formFeedback');
    feedback.classList.add('d-none');
    contactForm.classList.add('was-validated');

    if (!contactForm.checkValidity()) {
      const firstInvalid = contactForm.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    const values = new FormData(contactForm);
    const firstName = String(values.get('visitorName')).trim();

    feedback.textContent = 'Thanks ' + firstName + '! Your message has been validated. (Demo form: no email was sent).';
    feedback.classList.remove('d-none');

    contactForm.reset();
    contactForm.classList.remove('was-validated');
  });

});