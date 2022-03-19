(function ($) {
    "use strict";
    $(document).on('ready', function () {
        jQuery(window).on('scroll', function () {
            if ($(this).scrollTop() > 50) {
                $('.site-header').addClass("sticky");
            } else {
                $('.site-header').removeClass("sticky");
            }
        });

        $('.menu').slicknav({
            prependTo: ".mobile-nav",
            duration: 400,
            closeOnClick: true,
        });


        $('.menu').onePageNav({
            currentClass: 'active',
            changeHash: true,
            scrollSpeed: 1200,
            scrollThreshold: 0.2,
            filter: '',
            easing: 'easeInOutExpo',
            begin: function () {
            },
            end: function () {
            },
            scrollChange: function ($currentListItem) {
            }
        });


        $(".brand-slider").owlCarousel({
            loop: true,
            autoplay: true,
            smartSpeed: 500,
            autoplayTimeout: 2000,
            singleItem: true,
            autoplayHoverPause: true,
            center: true,
            margin: 30,
            nav: false,
            dots: false,
            responsive: {
                0: {
                    items: 1,
                },
                300: {
                    items: 1,
                },
                480: {
                    items: 2,
                },
                768: {
                    items: 3,
                },
                1170: {
                    items: 3,
                },
            }
        });

        $('.scroll').on("click", function (e) {
            var anchor = $(this);
            $('html, body').stop().animate({
                scrollTop: $(anchor.attr('href')).offset().top - 0
            }, 900);
            e.preventDefault();
        });

        var window_width = $(window).width();
        if (window_width > 767) {
            new WOW().init();
        }

        $.scrollUp({
            scrollText: '<span><i class="fa fa-angle-up"></i></span>',
            easingType: 'easeInOutExpo',
            scrollSpeed: 900,
            animation: 'fade'
        });

    });
   

    $(window).on('load', function () {
        "use strict";
        $(".preeloader").fadeOut(1000);

    });

    $('.currentYear').text(new Date().getFullYear())
})(jQuery);
