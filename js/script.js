$(function () {
  const $menuToggle = $(".menu-toggle");
  const $navLinks = $(".nav-links");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  $(".nav-links a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).attr("aria-current", "page");
    }
  });

  $(".current-year").text(new Date().getFullYear());

  function closeMenu() {
    $menuToggle.attr({ "aria-expanded": "false", "aria-label": "Open navigation menu" });
    $navLinks.removeClass("is-open");
  }

  $menuToggle.on("click", function () {
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).attr({
      "aria-expanded": String(!isExpanded),
      "aria-label": isExpanded ? "Open navigation menu" : "Close navigation menu"
    });
    $navLinks.toggleClass("is-open", !isExpanded);
  });

  $navLinks.find("a").on("click", closeMenu);
  $(document).on("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
  $(window).on("resize", function () {
    if (window.innerWidth > 680) closeMenu();
  });

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("body").addClass("motion-ready");
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    $("[data-reveal]").each(function () {
      revealObserver.observe(this);
    });
  } else {
    $("[data-reveal]").addClass("is-visible");
  }

  const $backToTop = $(".back-to-top");
  function updateBackToTop() {
    if ($(window).scrollTop() > 420) {
      $backToTop.stop(true, true).fadeIn(140);
    } else {
      $backToTop.stop(true, true).fadeOut(140);
    }
  }

  $(window).on("scroll", updateBackToTop);
  updateBackToTop();
  $backToTop.on("click", function () {
    $("html, body").stop().animate({ scrollTop: 0 }, 450);
  });

  $("a[href^='#']").on("click", function (event) {
    const target = $(this).attr("href");
    const $target = target && target.length > 1 ? $(target) : $();
    if ($target.length) {
      event.preventDefault();
      $("html, body").stop().animate({ scrollTop: $target.offset().top - 84 }, 350);
    }
  });

  $("#print-resume").on("click", function () {
    window.print();
  });
});
