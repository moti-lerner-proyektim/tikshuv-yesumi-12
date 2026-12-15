/* דוגמאות פרויקטים — נתוני העבודות והצגתן ככרטיסים.
   להוספת עבודה: מוסיפים אובייקט לרשימה, מעלים את ה-PDF לתיקייה downloads/... ואת התמונה ל-images/projects/.
   חשוב: לפני העלאה למחוק מהקובץ פרטים אישיים כמו מספר תעודת זהות. */
(function () {
  var RAW = "https://raw.githubusercontent.com/moti-lerner-proyektim/tikshuv-yesumi-12/main/";

  var EXAMPLES = [
    {
      kind: "עבודת גמר",
      topic: "רשת ארגונית לחברת חומרה ומחשבים",
      title: "MSUS",
      student: "עומר בוימן",
      img: "images/projects/msus-boyman.jpg", bg: "#000",
      file: "downloads/avodot/ת. בוימן עומר.pdf", pages: 93,
      summary: "תכנון והקמה של רשת לחברה בשלושה סניפים: תל אביב, חיפה ובאר שבע. העבודה כוללת חלוקה ל-VLAN, שרתי DHCP, FTP, WEB ו-IoT, ניתוב סטטי ודינמי, רשת WAN ורשת אלחוטית, ומנגנוני אבטחה והרשאות גישה."
    },
    {
      kind: "עבודת גמר",
      topic: "רשת לחברת טכנולוגיה ביטחונית",
      title: "EDIT Systems",
      student: "אורי בלום",
      img: "images/projects/edit-blum.jpg", bg: "#fff",
      file: "downloads/avodot/ת. בלום אורי.pdf", pages: 90,
      summary: "רשת לחברה עם מטה פיתוח בתל אביב, סניף תעופה ומערכות בלתי מאוישות בחיפה ומרכז סייבר בבאר שבע. העבודה כוללת תכנון כתובות ותתי-רשתות, VLAN ו-VTP, ניתוב OSPF ו-EIGRP, NAT, רשימות גישה, SSH ו-Port Security."
    },
    {
      kind: "עבודת גמר",
      topic: "רשת לחברת רכבי יוקרה",
      title: "Mercelevi",
      student: "אורי לוי",
      img: "images/projects/mercelevi-levi.jpg", bg: "#fff",
      file: "downloads/avodot/ת.לוי אורי.pdf", pages: 74,
      summary: "רשת לחברת רכב בדויה עם סניפים בתל אביב, חיפה ואילת, כ-90 עמדות מחשב. העבודה כוללת טופולוגיה פיזית ולוגית, VLAN ו-DHCP, שרתי DNS ו-WEB, ניתוב סטטי, OSPF ו-EIGRP, NAT, רשימות גישה ו-Port Security."
    },
    {
      kind: "עבודת גמר",
      topic: "רשת לרשת חנויות מוזיקה",
      title: "Tokyo Funky Beats",
      student: "אליאב לוי",
      img: "images/projects/tokyo-funky-beats-levi.jpg", bg: "#000",
      file: "downloads/avodot/ת.לוי אליאב.pdf", pages: 73,
      summary: "רשת לרשת חנויות ממוצא יפני עם סניפים בתל אביב, גבעת שמואל ופתח תקווה. העבודה כוללת VLAN ו-Router on a Stick, שרתי DHCP, DNS, WEB, MAIL, FTP ו-IoT, וחיבור בין הסניפים ב-Metro Ethernet."
    },
    {
      kind: "הצעת פרויקט",
      topic: "רשת מאובטחת לחברת ענן",
      title: "CloudWave Technologies",
      student: "אריה שליו בכר",
      img: "images/projects/cloudwave-bachar.jpg", bg: "#fff",
      file: "downloads/klali/שליו בכר.pdf", pages: 4,
      summary: "טופס הצעת פרויקט מלא: למה נבחרה החברה, רקע ומטרות, מבנה העבודה ותיאור הארגון. דוגמה טובה לשלב הראשון, לפני שמתחילים לכתוב את הספר עצמו."
    }
  ];

  var ICON_VIEW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg>';

  function enc(path) { return path.split("/").map(encodeURIComponent).join("/"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function cardHtml(e, i) {
    return '<article class="ex-card">' +
      '<div class="ex-media" style="background:' + e.bg + '">' +
        '<img src="' + e.img + '" alt="' + esc(e.title) + '" loading="lazy">' +
        '<span class="ex-kind">' + esc(e.kind) + '</span>' +
      '</div>' +
      '<div class="ex-body">' +
        '<div class="ex-topic">' + esc(e.topic) + '</div>' +
        '<div class="ex-title">' + esc(e.title) + '</div>' +
        '<div class="ex-sum">' + esc(e.summary) + '</div>' +
        '<div class="ex-meta">' + esc(e.student) + ' · ' + e.pages + ' עמודים · PDF</div>' +
        '<div class="ex-actions">' +
          '<button type="button" class="ex-btn view" data-ex="' + i + '">צפייה ' + ICON_VIEW + '</button>' +
          '<a class="ex-btn dl" href="' + RAW + enc(e.file) + '" download>הורדה ' + ICON_DL + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  var modal, frame, modalTitle, modalOpen;
  function buildModal() {
    modal = document.createElement("div");
    modal.className = "ex-modal";
    modal.innerHTML = '<div class="ex-modal-box" role="dialog" aria-modal="true">' +
      '<div class="ex-modal-bar"><b></b><div class="tools">' +
      '<a class="ex-btn dl" target="_blank" rel="noopener">פתיחה בלשונית חדשה</a>' +
      '<button type="button" class="ex-close" aria-label="סגירה">×</button></div></div>' +
      '<iframe title="צפייה בעבודה"></iframe></div>';
    document.body.appendChild(modal);
    frame = modal.querySelector("iframe");
    modalTitle = modal.querySelector("b");
    modalOpen = modal.querySelector(".tools a");
    modal.querySelector(".ex-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (ev) { if (ev.target === modal) closeModal(); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeModal(); });
  }
  function closeModal() { if (!modal) return; modal.classList.remove("open"); frame.src = "about:blank"; }
  function openViewer(e) {
    var url = enc(e.file);
    // בטלפונים רוב הדפדפנים לא מציגים PDF בתוך הדף, לכן פותחים בלשונית חדשה
    var small = window.matchMedia("(max-width: 760px)").matches;
    if (small || navigator.pdfViewerEnabled === false) { window.open(url, "_blank", "noopener"); return; }
    if (!modal) buildModal();
    modalTitle.textContent = e.title + " · " + e.student;
    modalOpen.href = url;
    frame.src = url;
    modal.classList.add("open");
  }

  function render() {
    var boxes = document.querySelectorAll("[data-examples]");
    boxes.forEach(function (box) {
      box.innerHTML = EXAMPLES.map(cardHtml).join("");
      box.addEventListener("click", function (ev) {
        var b = ev.target.closest(".ex-btn.view");
        if (b) openViewer(EXAMPLES[+b.getAttribute("data-ex")]);
      });
    });
    document.querySelectorAll("[data-examples-count]").forEach(function (el) { el.textContent = EXAMPLES.length; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
