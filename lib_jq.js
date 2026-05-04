/**

 
 * Strategy:
 *  - All content is embedded in `siteData` below as a fallback.
 *  - $.getJSON loads contents.json via AJAX and overrides siteData if successful.
 *  - This means the site works both via file:// AND via a local HTTP server.
 *  - Fetch API: GET + POST requests on index.html (always work, use external API).
 */

$(document).ready(function () {

  /* ============================================================
     EMBEDDED FALLBACK DATA (mirrors contents.json exactly)
     Used when AJAX cannot load the file (e.g. file:// protocol).
     When served via HTTP, $.getJSON will override this with the
     actual contents.json so AJAX/JSON requirement is fulfilled.
     ============================================================ */
  var siteData = {
    nav: [
      { href: "index.html",    label: "Home"     },
      { href: "cv.html",       label: "CV"       },
      { href: "horario.html",  label: "Schedule" },
      { href: "contacto.html", label: "Contact"  }
    ],
    home: {
      intro: "Welcome to my personal website. Here you can find biographical information, as well as updates on my current activities. I am a 2nd year Computer Engineering student at IPBeja, passionate about web technologies, software development, and continuous learning."
    },
    cv: {
      identification: {
        name:    "Soufiane Achouch",
        address: "Rua do IPBeja, Beja, Portugal",
        tel:     "123456789",
        id:      "28638 - Beja Identification Archive"
      },
      education:  "Bachelor's degree in Computer Engineering obtained in 2027 at VIKO / EIF. ",
      experience: "Currently a 2nd year Computer Engineering student at IPBeja / ESTIG. "
    },
    schedule: {
      description: "Below is my weekly schedule for April/2026, for the 2nd year of the Computer Engineering degree at IPBeja."
    },
    contact: {
      email:    "soufiane.achouch@example.com",
      website:  "http://soufiane.achouch.pt",
      linkedin: "https://www.linkedin.com/in/soufiane-achouch",
      skype:    "soufiane.achouch"
    }
  };


  /* ============================================================
     RENDER FUNCTIONS — called with siteData (fallback or JSON)
     ============================================================ */

  function renderAll(data) {
    renderHeader();
    renderFooter();
    renderNav(data.nav);
    renderHomeIntro(data.home);
    renderCV(data.cv);
    renderScheduleDesc(data.schedule);
    renderContact(data.contact);
  }

  /* 1. Header */
  function renderHeader() {
    $("header.site-header").html("<h1>My Personal Website</h1>");
  }

  /* 2. Footer */
  function renderFooter() {
    $("footer.site-footer").html(
      "<p>Last updated: 05/05/2026. &nbsp; Author: Soufiane Achouch</p>" +
      "<p>The HTML code of this page is validated by " +
      "<a href='https://validator.w3.org/'>HTML W3C Validator</a>.</p>" +
      "<p>The CSS code is validated by " +
      "<a href='https://jigsaw.w3.org/css-validator/'>CSS W3C Validator</a>.</p>"
    );
  }

  /* 3. Navigation menu */
  function renderNav(links) {
    var fullPath    = window.location.pathname;
    var currentPage = fullPath.substring(fullPath.lastIndexOf("/") + 1);
    if (currentPage === "" || currentPage === "/") currentPage = "index.html";

    var $navUl = $("ul.navbar-nav");
    $navUl.empty();

    $.each(links, function (i, link) {
      var $li = $("<li>").addClass("nav-item");
      if (link.href === currentPage) {
        $li.append(
          $("<span>").addClass("nav-link active-page").text(link.label)
        );
      } else {
        $li.append(
          $("<a>").addClass("nav-link").attr("href", link.href).text(link.label)
        );
      }
      $navUl.append($li);
    });
  }

  /* 4. Home intro text */
  function renderHomeIntro(home) {
    if ($("#home-intro").length) {
      $("#home-intro").text(home.intro);
    }
  }

  /* 5. CV sections */
  function renderCV(cv) {
    /* Section 1: Identification / Personal Details */
    if ($("#cv-identification").length) {
      var id = cv.identification;
      $("#cv-identification").empty();

      var $photo = $("<img>")
        .attr("src", "moi.jpg")
        .attr("alt", "Profile photo of " + id.name)
        .addClass("cv-photo rounded-circle float-end");

      $("#cv-identification")
        .append($photo)
        .append($("<p>").html("<strong>Name:</strong> " + id.name))
        .append($("<p>").html("<strong>Address:</strong> " + id.address))
        .append($("<p>").html("<strong>Tel:</strong> " + id.tel))
        .append($("<p>").html("<strong>ID:</strong> " + id.id))
        .append($("<div>").addClass("clearfix"));
    }

    /* Section 2: Academic Qualifications */
    if ($("#cv-education").length) {
      $("#cv-education").empty().append($("<p>").text(cv.education));
    }

    /* Section 3: Professional Experience */
    if ($("#cv-experience").length) {
      $("#cv-experience").empty().append($("<p>").text(cv.experience));
    }
  }

  /* 6. Schedule page description */
  function renderScheduleDesc(schedule) {
    if ($("#schedule-description").length) {
      $("#schedule-description").text(schedule.description);
    }
  }

  /* 7. Contact personal details */
  function renderContact(contact) {
    if ($("#contact-details").length) {
      $("#contact-details").empty()
        .append(
          $("<p>").html(
            '<i class="bi bi-envelope me-2"></i>' +
            '<a href="mailto:' + contact.email + '">' + contact.email + '</a>'
          )
        )
        .append(
          $("<p>").html(
            '<i class="bi bi-globe me-2"></i>' +
            '<a href="' + contact.website + '">' + contact.website + '</a>'
          )
        )
        .append(
          $("<p>").html(
            '<i class="bi bi-linkedin me-2"></i>' +
            '<a href="' + contact.linkedin + '">' + contact.linkedin + '</a>'
          )
        )
        .append(
          $("<p>").html(
            '<i class="bi bi-skype me-2"></i> ' + contact.skype
          )
        );
    }
  }


  /* ============================================================
     INITIAL RENDER — always runs immediately with embedded data
     ============================================================ */
  renderAll(siteData);


  /* ============================================================
     AJAX — load contents.json and re-render with JSON data
     (fulfills Task 2: AJAX/JSON requirement)
     When served via HTTP server, this overrides the fallback data.
     ============================================================ */
  $.getJSON("contents.json", function (data) {
    renderAll(data);
  }).fail(function () {
    console.warn(
      "Hello,I am Soufiane welcome to my Personal Website"
    );
  });


  /* ============================================================
     SCHEDULE TABLE (horario.html only)
     buildScheduleTable() is defined in lib.js
     ============================================================ */
  if ($("#schedule-container").length) {

    var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    var timeSlots = [
      "09:00", "10:00", "11:00", "12:00",
      "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
    ];

    var courses = [
      {
        name: "Data Structures & Algorithms", type: "(PL)",
        room: "Lab. 10 ESTIG - TB",
        days: [1], startRow: 1, rowSpan: 3, colorClass: "cu-eda"
      },
      {
        name: "Web & Mobile Technologies", type: "(PL)",
        room: "Lab. 12 ESTIG - TB",
        days: [4], startRow: 1, rowSpan: 3, colorClass: "cu-twam"
      },
      {
        name: "Data Structures & Algorithms", type: "(TP)",
        room: "Lab. 10 ESTIG - TA",
        days: [0], startRow: 5, rowSpan: 3, colorClass: "cu-eda"
      },
      {
        name: "Computer Networks II", type: "(TP)",
        room: "Lab. 11 ESTIG - TA",
        days: [1], startRow: 5, rowSpan: 3, colorClass: "cu-rc"
      },
      {
        name: "Web & Mobile Technologies", type: "(TP)",
        room: "Lab. 10 ESTIG - TA",
        days: [2], startRow: 5, rowSpan: 3, colorClass: "cu-twam"
      },
      {
        name: "Software Engineering", type: "(TP)",
        room: "Lab. 12 ESTIG - TA",
        days: [3], startRow: 5, rowSpan: 3, colorClass: "cu-es"
      },
      {
        name: "Human-Computer Interaction", type: "(TP)",
        room: "Lab. 8 ESTIG - TA",
        days: [4], startRow: 5, rowSpan: 3, colorClass: "cu-ipc"
      }
    ];

    buildScheduleTable("schedule-container", days, timeSlots, courses);
  }


  /* ============================================================
     CV SHOW / HIDE TOGGLE (cv.html only)
     Uses $(document).on() so it works even after AJAX re-render
     ============================================================ */
  $(document).on("click", ".cv-toggle-btn", function () {
    var $btn  = $(this);
    var $body = $btn.closest(".cv-card").find(".cv-card-body");
    var $icon = $btn.find("i");

    if ($body.is(":visible")) {
      $body.css("visibility", "hidden").slideUp(200);
      $icon.removeClass("bi-eye-slash").addClass("bi-eye");
      $btn.attr("title", "Show section");
    } else {
      $body.slideDown(200, function () {
        $(this).css("visibility", "visible");
      });
      $icon.removeClass("bi-eye").addClass("bi-eye-slash");
      $btn.attr("title", "Hide section");
    }
  });


  /* ============================================================
     CONTACT FORM VALIDATION (contacto.html only)
     ============================================================ */
  $("#contact-form").on("submit", function (e) {
    e.preventDefault();

    var errors    = [];
    var $messages = $("#form-messages");
    $messages.empty();

    /* Name */
    var nameVal = $.trim($("#nome").val());
    var words   = nameVal.split(/\s+/).filter(function (w) { return w.length > 0; });

    if (words.length < 2) {
      errors.push("⚠ Full name: please enter your first <strong>and</strong> last name.");
      $("#nome").addClass("is-invalid").removeClass("is-valid");
    } else if (!words.every(function (w) { return /^[A-Za-zÀ-ÿ]{2,}$/.test(w); })) {
      errors.push("⚠ Full name: each word must have at least 2 letters (no numbers or symbols).");
      $("#nome").addClass("is-invalid").removeClass("is-valid");
    } else {
      $("#nome").addClass("is-valid").removeClass("is-invalid");
    }

    /* Email */
    var emailVal = $.trim($("#email").val());
    if (emailVal === "") {
      errors.push("⚠ Email: this field is required.");
      $("#email").addClass("is-invalid").removeClass("is-valid");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errors.push("⚠ Email: please enter a valid email address.");
      $("#email").addClass("is-invalid").removeClass("is-valid");
    } else {
      $("#email").addClass("is-valid").removeClass("is-invalid");
    }

    /* Contact type */
    if ($("#tipo").val() === "") {
      errors.push("⚠ Contact type: please select an option.");
      $("#tipo").addClass("is-invalid").removeClass("is-valid");
    } else {
      $("#tipo").addClass("is-valid").removeClass("is-invalid");
    }

    if (errors.length > 0) {
      var $alert = $("<div>").addClass("alert alert-danger mt-2").attr("role", "alert");
      errors.forEach(function (msg) {
        $alert.append($("<p>").addClass("mb-1").html(msg));
      });
      $messages.append($alert);
    } else {
      $messages.append(
        $("<div>").addClass("alert alert-success mt-2").attr("role", "alert")
          .text("✔ Message sent successfully. Thank you, " + words[0] + "!")
      );
    }
  });

  /* Live name field feedback */
  $("#nome").on("blur", function () {
    var val   = $.trim($(this).val());
    var words = val.split(/\s+/).filter(function (w) { return w.length > 0; });
    if (val === "") return;
    if (words.length >= 2 && words.every(function (w) { return /^[A-Za-zÀ-ÿ]{2,}$/.test(w); })) {
      $(this).addClass("is-valid").removeClass("is-invalid");
    } else {
      $(this).addClass("is-invalid").removeClass("is-valid");
    }
  });


  /* ============================================================
     FETCH API — GET REQUEST (index.html only)
     GET a user profile from JSONPlaceholder
     ============================================================ */
  if ($("#btn-get").length) {
    $("#btn-get").on("click", function () {
      var $result = $("#get-result");
      $result.html('<p class="text-muted"><i class="bi bi-hourglass-split me-1"></i>Loading...</p>');

      var randomUserId = Math.floor(Math.random() * 10) + 1;
      fetch("https://jsonplaceholder.typicode.com/users/" + randomUserId, {
        method: "GET"
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP error: " + response.status);
          return response.json();
        })
        .then(function (user) {
          $result.html(
            '<div class="alert alert-success mt-1" role="alert">' +
            '<strong>Response received (GET):</strong><br>' +
            '<span><i class="bi bi-person me-1"></i><strong>Name:</strong> ' + user.name + '</span><br>' +
            '<span><i class="bi bi-envelope me-1"></i><strong>Email:</strong> ' + user.email + '</span><br>' +
            '<span><i class="bi bi-globe me-1"></i><strong>Website:</strong> ' + user.website + '</span><br>' +
            '<span><i class="bi bi-building me-1"></i><strong>Company:</strong> ' + user.company.name + '</span>' +
            '</div>'
          );
        })
        .catch(function (err) {
          $result.html('<div class="alert alert-danger mt-1" role="alert">GET request failed: ' + err.message + '</div>');
        });
    });
  }


  /* ============================================================
     FETCH API — POST REQUEST (index.html only)
     POST a new entry to JSONPlaceholder
     ============================================================ */
  if ($("#btn-post").length) {
    $("#btn-post").on("click", function () {
      var $result = $("#post-result");
      $result.html('<p class="text-muted"><i class="bi bi-hourglass-split me-1"></i>Sending...</p>');

      var randomPostUserId = Math.floor(Math.random() * 10) + 1;
      var randomPostNum  = Math.floor(Math.random() * 100) + 1;
      var payload = {
        title:  "Random Post #" + randomPostNum,
        body:   "This is randomly generated post number " + randomPostNum + ", created via Fetch API POST.",
        userId: randomPostUserId
      };

      fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP error: " + response.status);
          return response.json();
        })
        .then(function (created) {
          $result.html(
            '<div class="alert alert-success mt-1" role="alert">' +
            '<strong>Response received (POST) — Resource created:</strong><br>' +
            '<span><strong>ID:</strong> '    + created.id    + '</span><br>' +
            '<span><strong>Title:</strong> ' + created.title + '</span><br>' +
            '<span><strong>Body:</strong> '  + created.body  + '</span>' +
            '</div>'
          );
        })
        .catch(function (err) {
          $result.html('<div class="alert alert-danger mt-1" role="alert">POST request failed: ' + err.message + '</div>');
        });
    });
  }

});
