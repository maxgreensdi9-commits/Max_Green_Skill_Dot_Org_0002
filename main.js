$(document).ready(function(){
    // Mobile Menu Toggle
    $('.menu-toggle').click(function() {
        $('.main-menu').toggleClass('active');
    });
    
    // Close mobile menu when clicking outside
    $(document).click(function(event) {
        if (!$(event.target).closest('.main-menu, .menu-toggle').length) {
            $('.main-menu').removeClass('active');
        }
    });
    
    // Smooth Scrolling for same-page links
    $('a[href*="#"]').on('click', function(e) {
        if (this.hash && $(this.hash).length) {
            e.preventDefault();
            const hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80
            }, 800);
        }
    });
    
    // Sticky header
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('.header-bottom').addClass('sticky');
        } else {
            $('.header-bottom').removeClass('sticky');
        }
    });
});