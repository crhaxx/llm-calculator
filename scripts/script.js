(function () {
  var modely = [
    {
      jmeno: "Claude Haiku 5.5",
      firma: "Anthropic",
      min: 0,
      max: 4,
      typy: ["kratky", "psani"],
      duvod: "Krátké a jasné zadání. Levný a rychlý model stačí.",
    },
    {
      jmeno: "GPT-6 Luna",
      firma: "OpenAI",
      min: 0,
      max: 4,
      typy: ["kratky", "psani"],
      duvod: "Drobný textový úkol. Levný model od OpenAI.",
    },
    {
      jmeno: "Gemini 3.8 Flash",
      firma: "Google",
      min: 0,
      max: 5,
      typy: ["kratky", "obrazek"],
      duvod: "Krátké shrnutí nebo jednoduchý obrázek. Levný model od Googlu.",
    },
    {
      jmeno: "GPT-6.2 Sol",
      firma: "OpenAI",
      min: 4,
      max: 8,
      typy: ["psani", "kratky", "analyza"],
      duvod: "Běžná práce s delším textem. Slušný výkon za rozumnou cenu.",
    },
    {
      jmeno: "Grok 4.7",
      firma: "xAI",
      min: 4,
      max: 10,
      typy: ["kod"],
      duvod: "Kód a technické zadání. Na programování se hodí líp než levné textové modely.",
    },
    {
      jmeno: "Llama 4 Maverick",
      firma: "Meta",
      min: 4,
      max: 10,
      typy: ["obrazek", "psani"],
      duvod: "Delší dokument nebo snímek. Otevřený model, provoz vyjde levně.",
    },
    {
      jmeno: "Claude Opus 5.5",
      firma: "Anthropic",
      min: 8,
      max: 12,
      typy: ["analyza", "psani", "kod"],
      duvod: "Analýza, porovnání a důraz na přesnost. Silnější model od Anthropic.",
    },
    {
      jmeno: "Claude Fable 5.2",
      firma: "Anthropic",
      min: 11,
      max: 99,
      typy: ["analyza", "kod", "obrazek", "psani"],
      duvod: "Nejdelší a nejtěžší zadání s mnoha kroky. Nejdražší model ve výběru.",
    },
  ];

  var poskytovatele = {
    libovolny: {
      nazev: "Libovolný",
      firmy: [],
    },
    cursor: {
      nazev: "Cursor",
      firmy: ["Anthropic", "OpenAI", "Google", "xAI"],
    },
    codex: {
      nazev: "Codex",
      firmy: ["OpenAI"],
    },
    "claude-code": {
      nazev: "Claude Code",
      firmy: ["Anthropic"],
    },
    antigravity: {
      nazev: "Antigravity",
      firmy: ["Google"],
    },
  };

  var klicovaSlova = [
    { vzor: /porovnej|srovnej|analyz/i, body: 2 },
    { vzor: /tabulk|json|csv|sloupc/i, body: 1 },
    { vzor: /krok|nejprve|potom|nakonec/i, body: 1 },
    { vzor: /přesn|zdroj|nekontroluj|nevymýšlej|fact/i, body: 2 },
    { vzor: /kód|code|funkc|bug|debug|api/i, body: 1 },
    { vzor: /obrázek|screenshot|snímek|pdf|dokument/i, body: 1 },
  ];

  function delkaBody(text) {
    var delka = text.trim().length;
    if (delka === 0) {
      return 0;
    }
    if (delka <= 100) {
      return 1;
    }
    if (delka <= 400) {
      return 2;
    }
    if (delka <= 1000) {
      return 3;
    }
    return 4;
  }

  function typBody(typ) {
    if (typ === "psani") {
      return 1;
    }
    if (typ === "kod" || typ === "obrazek") {
      return 2;
    }
    if (typ === "analyza") {
      return 3;
    }
    return 0;
  }

  function pozadavkyBody() {
    var body = 0;
    if (document.getElementById("pozadavek-kroky").checked) {
      body += 2;
    }
    if (document.getElementById("pozadavek-struktura").checked) {
      body += 1;
    }
    if (document.getElementById("pozadavek-presnost").checked) {
      body += 2;
    }
    if (document.getElementById("pozadavek-kontext").checked) {
      body += 2;
    }
    return body;
  }

  function klicovaBody(text) {
    var body = 0;
    var i;
    for (i = 0; i < klicovaSlova.length; i += 1) {
      if (klicovaSlova[i].vzor.test(text)) {
        body += klicovaSlova[i].body;
      }
    }
    return body;
  }

  function podkladyBody(pocet) {
    if (pocet <= 0) {
      return 0;
    }
    if (pocet <= 2) {
      return 1;
    }
    if (pocet <= 5) {
      return 2;
    }
    return 3;
  }

  function spocitejSkore(text, typ, pocetPodkladu) {
    return (
      delkaBody(text) +
      typBody(typ) +
      pozadavkyBody() +
      klicovaBody(text) +
      podkladyBody(pocetPodkladu)
    );
  }

  function urovenSkore(skore) {
    if (skore <= 4) {
      return "nízká náročnost";
    }
    if (skore <= 8) {
      return "střední náročnost";
    }
    return "vysoká náročnost";
  }

  function nactiPoskytovatele(kod) {
    return poskytovatele[kod] || poskytovatele.libovolny;
  }

  function vyberModel(skore, typ, kodPoskytovatele) {
    var kandidati = [];
    var i;
    var j;
    var model;
    var poskytovatel = nactiPoskytovatele(kodPoskytovatele);
    var firmy = poskytovatel.firmy;

    for (i = 0; i < modely.length; i += 1) {
      model = modely[i];
      if (skore >= model.min && skore <= model.max) {
        kandidati.push(model);
      }
    }

    if (kandidati.length === 0) {
      return modely[modely.length - 1];
    }

    var podleTypu = [];
    for (i = 0; i < kandidati.length; i += 1) {
      if (kandidati[i].typy.indexOf(typ) !== -1) {
        podleTypu.push(kandidati[i]);
      }
    }
    if (podleTypu.length > 0) {
      kandidati = podleTypu;
    }

    if (firmy.length > 0) {
      for (j = 0; j < firmy.length; j += 1) {
        for (i = 0; i < kandidati.length; i += 1) {
          if (kandidati[i].firma === firmy[j]) {
            return kandidati[i];
          }
        }
      }

      for (j = 0; j < firmy.length; j += 1) {
        for (i = 0; i < modely.length; i += 1) {
          model = modely[i];
          if (
            model.firma === firmy[j] &&
            skore >= model.min - 2 &&
            skore <= model.max + 2
          ) {
            return model;
          }
        }
      }
    }

    return kandidati[0];
  }

  function zobrazVysledek(skore, model, kodPoskytovatele) {
    var poskytovatel = nactiPoskytovatele(kodPoskytovatele);
    var vysledek = document.getElementById("vysledek");
    var duvod = model.duvod;

    if (kodPoskytovatele !== "libovolny") {
      duvod +=
        " Hodí se do " + poskytovatel.nazev + " (modely od " + model.firma + ").";
    }

    document.getElementById("skore-hodnota").textContent = String(skore);
    document.getElementById("skore-uroven").textContent =
      "(" + urovenSkore(skore) + ")";
    document.getElementById("doporuceny-model").textContent = model.jmeno;
    document.getElementById("doporucena-firma").textContent =
      "Poskytovatel: " +
      poskytovatel.nazev +
      " · firma modelu: " +
      model.firma;
    document.getElementById("duvod-doporuceni").textContent = duvod;
    vysledek.className = "vysledek";
  }

  function nactiVybranyTyp() {
    var volby = document.getElementsByName("typ-ulohy");
    var i;
    for (i = 0; i < volby.length; i += 1) {
      if (volby[i].checked) {
        return volby[i].value;
      }
    }
    return "kratky";
  }

  function zpracujAnalyzu(udalost) {
    udalost.preventDefault();

    var text = document.getElementById("text-promptu").value;
    var pocetPodkladu = Number(document.getElementById("pocet-podkladu").value);
    var poskytovatel = document.getElementById("poskytovatel").value;
    var typ = nactiVybranyTyp();

    if (!text.trim()) {
      document.getElementById("vysledek").className = "vysledek";
      document.getElementById("skore-hodnota").textContent = "0";
      document.getElementById("skore-uroven").textContent = "";
      document.getElementById("doporuceny-model").textContent = "—";
      document.getElementById("doporucena-firma").textContent = "";
      document.getElementById("duvod-doporuceni").textContent =
        "Nejdřív vložte text promptu.";
      return;
    }

    if (isNaN(pocetPodkladu) || pocetPodkladu < 0) {
      pocetPodkladu = 0;
      document.getElementById("pocet-podkladu").value = "0";
    }
    if (pocetPodkladu > 50) {
      pocetPodkladu = 50;
      document.getElementById("pocet-podkladu").value = "50";
    }

    var skore = spocitejSkore(text, typ, pocetPodkladu);
    var model = vyberModel(skore, typ, poskytovatel);
    zobrazVysledek(skore, model, poskytovatel);
  }

  function resetujFormular() {
    document.getElementById("vysledek").className = "vysledek skryty";
  }

  function doplnPocetPodkladu() {
    var pole = document.getElementById("pocet-podkladu");
    var napoveda = document.getElementById("doplnit-podklady");
    var odpoved = prompt(
      "Kolik podkladů / souborů máte? (0–50)",
      pole.value || "0"
    );

    if (odpoved === null) {
      return;
    }

    var pocet = Number(odpoved);
    if (isNaN(pocet) || pocet < 0) {
      pocet = 0;
    }
    if (pocet > 50) {
      pocet = 50;
    }

    pole.value = String(pocet);

    if (napoveda) {
      napoveda.textContent = "Počet podkladů doplněn přes prompt.";
      napoveda.onmouseover = null;
    }
  }

  function inicializujMenu() {
    var navigace = document.querySelector("nav");
    var tlacitko = document.querySelector(".hamburger");

    if (!navigace || !tlacitko) {
      return;
    }

    function zavriMenu() {
      navigace.classList.remove("menu-otevrene");
      tlacitko.setAttribute("aria-expanded", "false");
      tlacitko.setAttribute("aria-label", "Otevřít menu");
    }

    function otevriMenu() {
      navigace.classList.add("menu-otevrene");
      tlacitko.setAttribute("aria-expanded", "true");
      tlacitko.setAttribute("aria-label", "Zavřít menu");
    }

    tlacitko.addEventListener("click", function () {
      if (navigace.classList.contains("menu-otevrene")) {
        zavriMenu();
      } else {
        otevriMenu();
      }
    });

    navigace.querySelectorAll("ul a").forEach(function (odkaz) {
      odkaz.addEventListener("click", zavriMenu);
    });

    document.addEventListener("keydown", function (udalost) {
      if (udalost.key === "Escape") {
        zavriMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 800) {
        zavriMenu();
      }
    });
  }

  function inicializuj() {
    inicializujMenu();

    var formular = document.getElementById("formular-analyzy");
    var tlacitkoReset = document.getElementById("tlacitko-reset");
    var doplnitPodklady = document.getElementById("doplnit-podklady");

    if (!formular) {
      return;
    }

    formular.addEventListener("submit", zpracujAnalyzu);

    if (tlacitkoReset) {
      tlacitkoReset.addEventListener("click", function () {
        window.setTimeout(resetujFormular, 0);
      });
    }

    if (doplnitPodklady) {
      doplnitPodklady.onmouseover = doplnPocetPodkladu;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializuj);
  } else {
    inicializuj();
  }
})();
