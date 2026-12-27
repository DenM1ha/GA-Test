
document.addEventListener('DOMContentLoaded', function () {

    const cardBtn = document.querySelector(".card-button")

    cardBtn.addEventListener("click", () => {
        gtat("event", "card-button-clicked")
    })

    // Universal GA4 event tracking
    function trackEvent(eventName, parameters = {}) {

        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, parameters);
            console.log('GA4 Event sent:', eventName, parameters);
        } else {
            console.warn('Google Analytics is not loaded yet.');
        }
    }

    // Navigation CTA
    document.getElementById('navCta').addEventListener('click', function () {
        trackEvent('navigation_cta_click', {
            button_name: 'nav_cta',
            button_location: 'header'
        });

        document.getElementById('features').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Hero CTA
    document.getElementById('heroCta').addEventListener('click', function () {
        trackEvent('hero_cta_click', {
            button_name: 'hero_cta',
            button_location: 'hero'
        });

        document.getElementById('about').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Feature buttons
    document.querySelectorAll('[data-event]').forEach(function (button) {

        button.addEventListener('click', function () {

            const eventName = button.dataset.event;

            trackEvent(eventName, {
                feature_name: eventName,
                button_location: 'features_section'
            });

        });

    });

    // Custom test event
    document.getElementById('testEvent').addEventListener('click', function () {

        trackEvent('custom_test_event', {
            event_category: 'engagement',
            event_label: 'analytics_demo_button',
            test_value: 100
        });

        document.getElementById('eventStatus').textContent =
            '✓ Тестову подію відправлено!';

    });

    // Form submission
    document.getElementById('testForm').addEventListener('submit', function (event) {

        event.preventDefault();

        const form = event.currentTarget;

        if (!form.reportValidity()) {
            return;
        }

        // Do not send personal information to GA4.
        trackEvent('demo_form_submit', {
            form_name: 'contact_test_form',
            form_location: 'contact_section'
        });

        document.getElementById('formStatus').textContent =
            '✓ Форму успішно протестовано!';

        form.reset();

    });

    // Track clicks on the secondary navigation links
    document.querySelectorAll('.nav-links a').forEach(function (link) {

        link.addEventListener('click', function () {

            trackEvent('navigation_link_click', {
                link_text: link.textContent.trim(),
                link_url: link.getAttribute('href')
            });

        });

    });

});
