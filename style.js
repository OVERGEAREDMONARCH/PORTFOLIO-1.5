$(document).ready(function(){

    // Sticky navbar on scroll (only applies on home page where navbar starts transparent)
    $(window).scroll(function(){
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        } else {
            // Don't remove sticky on inner pages (they always start sticky)
            if(!$('.navbar').hasClass('always-sticky')){
                $('.navbar').removeClass("sticky");
            }
        }

        // Scroll-up button show/hide
        if(this.scrollY > 300){
            $('.scroll-up-btn').addClass("show");
        } else {
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // Scroll to top on button click
    $('.scroll-up-btn').click(function(){
        $('html').animate({ scrollTop: 0 });
        $('html').css("scrollBehavior", "auto");
    });

    // Re-enable smooth scroll on nav link click
    $('.navbar .menu li a').click(function(){
        $('html').css("scrollBehavior", "smooth");
    });

    // Toggle mobile menu
    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // Close mobile menu when a link is clicked
    $('.navbar .menu li a').click(function(){
        $('.navbar .menu').removeClass("active");
        $('.menu-btn i').removeClass("active");
    });

});
