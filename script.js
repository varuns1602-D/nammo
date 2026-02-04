$(document).ready(function() {
    // Smooth scrolling for navigation links
    $('nav a').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });

    // Toggle sections on click (for resume and bio pages)
    $('.section h2').on('click', function() {
        $(this).next('ul').slideToggle();
    });

    // Add some interactivity to the footer
    $('footer p').hover(function() {
        $(this).css('color', '#fff');
    }, function() {
        $(this).css('color', '#ccc');
    });
});
