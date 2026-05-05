(function () {
    "use strict";

    function initSlideshows() {
        var slideshows = document.querySelectorAll('.slideshow');

        slideshows.forEach(function (slideshow) {
            var slides = slideshow.querySelectorAll('.slide');
            var prevBtn = slideshow.querySelector('.prev-slide');
            var nextBtn = slideshow.querySelector('.next-slide');
            var current = 0;
            var timer;

            if (!slides.length || !prevBtn || !nextBtn) {
                return;
            }

            function showSlide(index) {
                slides[current].classList.remove('active');
                current = (index + slides.length) % slides.length;
                slides[current].classList.add('active');
            }

            function nextSlide() {
                showSlide(current + 1);
            }

            function startTimer() {
                timer = window.setInterval(nextSlide, 3500);
            }

            function resetTimer() {
                window.clearInterval(timer);
                startTimer();
            }

            prevBtn.addEventListener('click', function () {
                showSlide(current - 1);
                resetTimer();
            });

            nextBtn.addEventListener('click', function () {
                nextSlide();
                resetTimer();
            });

            startTimer();
        });
    }

    function initDonationForm() {
        var form = document.getElementById('donationForm');
        var amount = document.getElementById('price');
        var firstName = document.getElementById('fname');
        var lastName = document.getElementById('lname');
        var previewName = document.getElementById('previewName');
        var previewAmount = document.getElementById('previewAmount');
        var previewDate = document.getElementById('previewDate');
        var dateField = document.getElementById('donation-date');
        var message = document.getElementById('formMessage');

        if (!form) {
            return;
        }

        function updatePreview() {
            var fullName = (firstName.value + ' ' + lastName.value).trim();
            previewName.textContent = fullName || 'Your name will appear here';
            previewAmount.textContent = amount.value ? '$' + Number(amount.value).toFixed(2) : '$0.00';
            previewDate.textContent = dateField.value || 'No date selected';
        }

        if (dateField && !dateField.value) {
            dateField.valueAsDate = new Date();
        }

        form.addEventListener('input', updatePreview);
        form.addEventListener('change', updatePreview);

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            message.textContent = 'Thank you! Your donation form demo was submitted successfully.';
            updatePreview();
        });

        form.addEventListener('reset', function () {
            window.setTimeout(function () {
                message.textContent = '';
                if (dateField) {
                    dateField.valueAsDate = new Date();
                }
                updatePreview();
            }, 0);
        });

        updatePreview();
    }

    document.addEventListener('DOMContentLoaded', function () {
        initSlideshows();
        initDonationForm();
    });
}());
