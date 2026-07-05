document.addEventListener('DOMContentLoaded', function() {
    // 1. Toast Notification Auto-Dismissal
    const alerts = document.querySelectorAll('.alert-dismissible');
    alerts.forEach(function(alert) {
        setTimeout(function() {
            // Smoothly fade out using Bootstrap utilities
            alert.classList.remove('show');
            // Give time for fade transition to finish, then remove from DOM
            setTimeout(() => alert.remove(), 300);
        }, 4500);
    });

    // 2. Real-time Search Filter (Client Side)
    const searchInput = document.getElementById('search-input');
    const tableRows = document.querySelectorAll('.custom-table tbody tr:not(.empty-row)');
    const gridCards = document.querySelectorAll('.student-card-col');
    const tableEmptyState = document.getElementById('table-empty-state');
    const gridEmptyState = document.getElementById('grid-empty-state');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase().trim();
            
            // Check rows
            let visibleRowsCount = 0;
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(query)) {
                    row.style.setProperty('display', '', 'important');
                    visibleRowsCount++;
                } else {
                    row.style.setProperty('display', 'none', 'important');
                }
            });

            // Check grid cards
            let visibleCardsCount = 0;
            gridCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(query)) {
                    card.style.setProperty('display', '', 'important');
                    visibleCardsCount++;
                } else {
                    card.style.setProperty('display', 'none', 'important');
                }
            });

            // Handle Empty State visual triggers
            if (tableEmptyState) {
                if (visibleRowsCount === 0 && tableRows.length > 0) {
                    tableEmptyState.style.setProperty('display', '', 'important');
                } else {
                    tableEmptyState.style.setProperty('display', 'none', 'important');
                }
            }

            if (gridEmptyState) {
                if (visibleCardsCount === 0 && gridCards.length > 0) {
                    gridEmptyState.style.setProperty('display', '', 'important');
                } else {
                    gridEmptyState.style.setProperty('display', 'none', 'important');
                }
            }
        });
    }

    // 3. View Switcher (Table vs Grid Cards)
    const viewTableBtn = document.getElementById('view-table-btn');
    const viewGridBtn = document.getElementById('view-grid-btn');
    const tableViewContainer = document.getElementById('table-view-container');
    const gridViewContainer = document.getElementById('grid-view-container');

    if (viewTableBtn && viewGridBtn && tableViewContainer && gridViewContainer) {
        // Retrieve view state from localstorage
        const savedView = localStorage.getItem('student_view') || 'table';
        setView(savedView);

        viewTableBtn.addEventListener('click', () => setView('table'));
        viewGridBtn.addEventListener('click', () => setView('grid'));
    }

    function setView(viewType) {
        if (viewType === 'grid') {
            tableViewContainer.classList.add('d-none');
            gridViewContainer.classList.remove('d-none');
            viewTableBtn.classList.remove('active');
            viewGridBtn.classList.add('active');
        } else {
            gridViewContainer.classList.add('d-none');
            tableViewContainer.classList.remove('d-none');
            viewGridBtn.classList.remove('active');
            viewTableBtn.classList.add('active');
        }
        localStorage.setItem('student_view', viewType);
    }

    // 4. Delete Confirmation Modal Form Binding
    const deleteModal = document.getElementById('deleteConfirmModal');
    if (deleteModal) {
        deleteModal.addEventListener('show.bs.modal', function(event) {
            // Button that triggered the modal
            const button = event.relatedTarget;
            // Extract info from data-bs-* attributes
            const id = button.getAttribute('data-bs-id');
            const name = button.getAttribute('data-bs-name');
            const stuId = button.getAttribute('data-bs-stuid');

            // Update modal text content
            const studentNameSpan = deleteModal.querySelector('#delete-student-name');
            const studentIdSpan = deleteModal.querySelector('#delete-student-id');
            studentNameSpan.textContent = name;
            studentIdSpan.textContent = `(${stuId})`;

            // Set delete form action dynamically
            const deleteForm = deleteModal.querySelector('#delete-confirm-form');
            deleteForm.action = `/student/delete/${id}`;
        });
    }

    // 5. Student Details Modal Viewer Binding
    const detailsModal = document.getElementById('studentDetailsModal');
    if (detailsModal) {
        detailsModal.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            
            // Extract details attributes
            const id = button.getAttribute('data-bs-id');
            const name = button.getAttribute('data-bs-name');
            const email = button.getAttribute('data-bs-email');
            const phone = button.getAttribute('data-bs-phone');
            const course = button.getAttribute('data-bs-course');
            const dob = button.getAttribute('data-bs-dob');
            const address = button.getAttribute('data-bs-address');
            const created = button.getAttribute('data-bs-created');
            
            // Format dates
            let formattedDob = dob;
            try {
                const d = new Date(dob);
                if (!isNaN(d)) {
                    formattedDob = d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
                }
            } catch(e){}

            let formattedCreated = created;
            try {
                const c = new Date(created);
                if (!isNaN(c)) {
                    formattedCreated = c.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
                }
            } catch(e){}

            // Update modal elements
            detailsModal.querySelector('#detail-name').textContent = name;
            detailsModal.querySelector('#detail-student-id').textContent = id;
            detailsModal.querySelector('#detail-email').textContent = email;
            detailsModal.querySelector('#detail-email-link').href = `mailto:${email}`;
            detailsModal.querySelector('#detail-phone').textContent = phone;
            detailsModal.querySelector('#detail-phone-link').href = `tel:${phone}`;
            detailsModal.querySelector('#detail-course').textContent = course;
            detailsModal.querySelector('#detail-dob').textContent = formattedDob;
            detailsModal.querySelector('#detail-address').textContent = address;
            detailsModal.querySelector('#detail-created').textContent = formattedCreated;

            // Set edit button redirect
            const editBtn = detailsModal.querySelector('#detail-edit-btn');
            const editUrl = button.getAttribute('data-bs-editurl');
            editBtn.href = editUrl;
        });
    }
});
