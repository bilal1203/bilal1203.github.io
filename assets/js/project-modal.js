// ========================================
// PROJECT MODAL SYSTEM
// openModal(id, [trigger]) / closeModal(id) are used by index.html and the category pages.
// Accessible dialog: focus moves into the modal, Tab stays inside it,
// Escape or the close button closes it, and focus returns to what opened it.
// ========================================

var modalReturnFocus = null;

function modalFocusable(modal) {
    var selector = 'a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])';
    return Array.prototype.filter.call(modal.querySelectorAll(selector), function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement;
    });
}

function openModal(modalId, trigger) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modalReturnFocus = trigger || document.activeElement;

    if (!modal.hasAttribute('role')) {
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
    }
    var title = modal.querySelector('.modal-title');
    if (title && !modal.hasAttribute('aria-labelledby')) {
        if (!title.id) title.id = modalId + '-title';
        modal.setAttribute('aria-labelledby', title.id);
    }

    modal.classList.add('active');
    document.body.classList.add('modal-open');

    var closeBtn = modal.querySelector('.modal-close');
    var content = modal.querySelector('.modal-content');
    if (content && !content.hasAttribute('tabindex')) content.setAttribute('tabindex', '-1');
    setTimeout(function () {
        (closeBtn || content || modal).focus();
    }, 50);
}

function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal || !modal.classList.contains('active')) return;
    modal.classList.remove('active');
    if (!document.querySelector('.modal-overlay.active')) {
        document.body.classList.remove('modal-open');
    }
    if (modalReturnFocus && typeof modalReturnFocus.focus === 'function') {
        modalReturnFocus.focus();
    }
    modalReturnFocus = null;
}

// Close on backdrop click or close button
document.addEventListener('click', function (event) {
    if (event.target.classList.contains('modal-overlay')) {
        closeModal(event.target.id);
        return;
    }
    var closeBtn = event.target.closest && event.target.closest('.modal-close');
    if (closeBtn) {
        var overlay = closeBtn.closest('.modal-overlay');
        if (overlay) closeModal(overlay.id);
    }
});

// Escape closes; Tab is kept inside the open modal
document.addEventListener('keydown', function (event) {
    var activeModal = document.querySelector('.modal-overlay.active');
    if (!activeModal) return;

    if (event.key === 'Escape') {
        closeModal(activeModal.id);
        return;
    }

    if (event.key === 'Tab') {
        var items = modalFocusable(activeModal);
        if (!items.length) {
            event.preventDefault();
            return;
        }
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !activeModal.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
        }
    }
});
