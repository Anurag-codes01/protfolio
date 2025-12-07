$(document).ready(function () {
    $('.hamburger').click(function () {
        $('.nav-links').slideToggle(300);
    });

    var path = window.location.pathname;
    var page = path.split("/").pop();

    if (page === "") page = "index.html";

    $('.nav-links a').each(function () {
        var href = $(this).attr('href');
        if (href === page) {
            $(this).addClass('active');
        }
    });

    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('#scrollToTop').fadeIn();
        } else {
            $('#scrollToTop').fadeOut();
        }
    });

    $('#scrollToTop').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 800);
        return false;
    });

    $('.hero-content, .section-padding').hide().fadeIn(1500);

    $('.card').hover(
        function () {
            $(this).animate({ marginTop: "-10px" }, 200);
        },
        function () {
            $(this).animate({ marginTop: "0px" }, 200);
        }
    );

});
