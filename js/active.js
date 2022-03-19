(function ($) {
    "use strict";
    $(document).on('ready', function () {
        /*====================================
            Sticky Header JS
        ======================================*/
        jQuery(window).on('scroll', function () {
            if ($(this).scrollTop() > 50) {
                $('.site-header').addClass("sticky");
            } else {
                $('.site-header').removeClass("sticky");
            }
        });

        /*====================================
            Mobile Menu
        ======================================*/
        $('.menu').slicknav({
            prependTo: ".mobile-nav",
            duration: 400,
            closeOnClick: true,
        });

        /*====================================
            Onepage Nav JS
        ======================================*/
        $('.menu').onePageNav({
            currentClass: 'active',
            changeHash: true,
            scrollSpeed: 1200,
            scrollThreshold: 0.2,
            filter: '',
            easing: 'easeInOutExpo',
            begin: function () {
                //I get fired when the animation is starting
            },
            end: function () {
                //I get fired when the animation is ending
            },
            scrollChange: function ($currentListItem) {
                //I get fired when you enter a section and I pass the list item of the section
            }
        });


        /*===============================
            Brand Carousel JS
        =================================*/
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

        /*=======================
            Extra Scroll JS
        =========================*/
        $('.scroll').on("click", function (e) {
            var anchor = $(this);
            $('html, body').stop().animate({
                scrollTop: $(anchor.attr('href')).offset().top - 0
            }, 900);
            e.preventDefault();
        });

        /*===============================
            Testimonial Slider JS
        =================================*/
        // $(".testimonial-slider").owlCarousel({
        //     loop: true,
        //     autoplay: false,
        //     smartSpeed: 500,
        //     autoplayTimeout: 3500,
        //     singleItem: true,
        //     autoplayHoverPause: true,
        //     items: 1,
        //     nav: false,
        //     navText: ['<i class="fa fa-angle-left" aria-hidden="true"></i>', '<i class="fa fa-angle-right" aria-hidden="true"></i>'],
        //     dots: true,
        //     responsive: {
        //         300: {
        //             items: 1,
        //         },
        //         480: {
        //             items: 1,
        //         },
        //         768: {
        //             items: 2,
        //         },
        //         1170: {
        //             items: 2,
        //         },
        //     }
        // });

        /*===============================
            Counter JS
        =================================*/
        // $('.number').counterUp({
        //     time: 1000
        // });

        /*====================================
            Wow JS
        ======================================*/
        var window_width = $(window).width();
        if (window_width > 767) {
            new WOW().init();
        }


        /*====================================
            14. Scroll Up JS
        ======================================*/
        $.scrollUp({
            scrollText: '<span><i class="fa fa-angle-up"></i></span>',
            easingType: 'easeInOutExpo',
            scrollSpeed: 900,
            animation: 'fade'
        });

    });
   
    /*====================================
        Preloader JS
    ======================================*/
    $(window).on('load', function () {
        "use strict";
        $(".preeloader").fadeOut(1000);

    });

    $('.currentYear').text(new Date().getFullYear())
})(jQuery);
