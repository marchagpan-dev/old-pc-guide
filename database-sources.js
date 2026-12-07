(function () {
  const CHECKED_ON = "2026-12-07";

  const references = {
    pentium4: ["https://en.wikipedia.org/wiki/Pentium_4", "Pentium 4 reference"],
    atom: ["https://en.wikipedia.org/wiki/Intel_Atom", "Intel Atom reference"],
    intelPentium: ["https://en.wikipedia.org/wiki/List_of_Intel_Pentium_processors", "Intel Pentium processor list"],
    intelCeleron: ["https://en.wikipedia.org/wiki/List_of_Intel_Celeron_processors", "Intel Celeron processor list"],
    conroe: ["https://en.wikipedia.org/wiki/Conroe_(microprocessor)", "Conroe processor family"],
    wolfdale: ["https://en.wikipedia.org/wiki/Wolfdale_(microprocessor)", "Wolfdale processor family"],
    kentsfield: ["https://en.wikipedia.org/wiki/Kentsfield_(microprocessor)", "Kentsfield processor family"],
    yorkfield: ["https://en.wikipedia.org/wiki/Yorkfield", "Yorkfield processor family"],
    intelCoreDesktop: ["https://en.wikipedia.org/wiki/List_of_Intel_Core_desktop_processors", "Intel Core desktop processor list"],
    intelCoreMobile: ["https://en.wikipedia.org/wiki/List_of_Intel_Core_mobile_processors", "Intel Core mobile processor list"],
    intelXeon: ["https://en.wikipedia.org/wiki/List_of_Intel_Xeon_processors", "Intel Xeon processor list"],
    amdAthlonXp: ["https://en.wikipedia.org/wiki/List_of_AMD_Athlon_XP_processors", "AMD Athlon XP processor list"],
    amdSempron: ["https://en.wikipedia.org/wiki/List_of_AMD_Sempron_processors", "AMD Sempron processor list"],
    amdAthlon64: ["https://en.wikipedia.org/wiki/List_of_AMD_Athlon_64_processors", "AMD Athlon 64 processor list"],
    amdAthlonII: ["https://en.wikipedia.org/wiki/List_of_AMD_Athlon_II_processors", "AMD Athlon II processor list"],
    amdPhenom: ["https://en.wikipedia.org/wiki/List_of_AMD_Phenom_processors", "AMD Phenom processor list"],
    amdFx: ["https://en.wikipedia.org/wiki/List_of_AMD_FX_processors", "AMD FX processor list"],
    amdAthlon: ["https://en.wikipedia.org/wiki/List_of_AMD_Athlon_processors", "AMD Athlon processor list"],
    amdRyzen: ["https://en.wikipedia.org/wiki/List_of_AMD_Ryzen_processors", "AMD Ryzen processor list"],
    amdEpyc: ["https://en.wikipedia.org/wiki/Epyc", "AMD EPYC reference"],
    appleM1: ["https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/", "Apple: M1 announcement"],
    appleM2: ["https://en.wikipedia.org/wiki/Apple_M2", "Apple M2 reference"],
    appleM3: ["https://en.wikipedia.org/wiki/Apple_M3", "Apple M3 reference"],
    appleM4: ["https://en.wikipedia.org/wiki/Apple_M4", "Apple M4 reference"],
    nvidiaGpu: ["https://en.wikipedia.org/wiki/List_of_Nvidia_graphics_processing_units", "NVIDIA GPU specifications list"],
    amdGpu: ["https://en.wikipedia.org/wiki/List_of_AMD_graphics_processing_units", "AMD GPU specifications list"],
    intelGpu: ["https://en.wikipedia.org/wiki/List_of_Intel_graphics_processing_units", "Intel GPU reference list"],
    antiX: ["https://antixlinux.com/download/", "antiX 26.1 official downloads"],
    debian12: ["https://www.debian.org/releases/bookworm/", "Debian 12 release and support"],
    mintXfce: ["https://www.linuxmint.com/edition.php?id=327", "Linux Mint Xfce edition"],
    xubuntu: ["https://xubuntu.org/download/", "Xubuntu official downloads"],
    lubuntu: ["https://ubuntu.com/desktop/flavors", "Ubuntu flavors: Lubuntu"],
    zorin: ["https://zorin.com/os/download/", "Zorin OS official editions"],
    debianStable: ["https://www.debian.org/releases/stable/amd64/", "Debian stable installation guide"],
    ubuntuLts: ["https://ubuntu.com/download/desktop", "Ubuntu Desktop LTS"],
    fedora: ["https://fedoraproject.org/workstation/download/", "Fedora Workstation"],
    manjaro: ["https://manjaro.org/products/download/x86/", "Manjaro official downloads"],
    arch: ["https://wiki.archlinux.org/title/Installation_guide", "Arch Linux installation guide"]
  };

  const modelCards = {
    "Qwen3 0.6B": "Qwen/Qwen3-0.6B",
    "Qwen2.5 0.5B Instruct": "Qwen/Qwen2.5-0.5B-Instruct",
    "Qwen2.5 1.5B Instruct": "Qwen/Qwen2.5-1.5B-Instruct",
    "Llama 3.2 1B Instruct": "meta-llama/Llama-3.2-1B-Instruct",
    "SmolLM2 1.7B Instruct": "HuggingFaceTB/SmolLM2-1.7B-Instruct",
    "Qwen3 1.7B": "Qwen/Qwen3-1.7B",
    "Granite 3.3 2B Instruct": "ibm-granite/granite-3.3-2b-instruct",
    "Ministral 3 3B": "mistralai/Ministral-3-3B-Instruct-2512",
    "Qwen2.5 3B": "Qwen/Qwen2.5-3B",
    "Llama 3.2 3B Instruct": "meta-llama/Llama-3.2-3B-Instruct",
    "Phi-4-mini-instruct": "microsoft/Phi-4-mini-instruct",
    "Qwen3 4B": "Qwen/Qwen3-4B",
    "Gemma 3 4B": "google/gemma-3-4b-it",
    "Mistral 7B Instruct v0.3": "mistralai/Mistral-7B-Instruct-v0.3",
    "Qwen2.5 7B Instruct": "Qwen/Qwen2.5-7B-Instruct",
    "Llama 3.1 8B Instruct": "meta-llama/Llama-3.1-8B-Instruct",
    "Qwen3 8B": "Qwen/Qwen3-8B",
    "Gemma 3 12B": "google/gemma-3-12b-it",
    "Qwen2.5 14B Instruct": "Qwen/Qwen2.5-14B-Instruct",
    "Qwen3 14B": "Qwen/Qwen3-14B",
    "Phi-4 14B": "microsoft/phi-4",
    "Mistral Small 3.1 24B": "mistralai/Mistral-Small-3.1-24B-Instruct-2503",
    "Gemma 3 27B": "google/gemma-3-27b-it",
    "Qwen3 30B-A3B (MoE)": "Qwen/Qwen3-30B-A3B",
    "Qwen3 32B": "Qwen/Qwen3-32B",
    "DeepSeek-R1-Distill-Llama-70B": "deepseek-ai/DeepSeek-R1-Distill-Llama-70B",
    "Llama 3.3 70B Instruct": "meta-llama/Llama-3.3-70B-Instruct",
    "GPT-OSS 120B (MoE)": "openai/gpt-oss-120b",
    "Qwen2.5-Coder 1.5B": "Qwen/Qwen2.5-Coder-1.5B",
    "DeepSeek-Coder 6.7B": "deepseek-ai/deepseek-coder-6.7b-instruct",
    "Qwen2.5-Coder 7B": "Qwen/Qwen2.5-Coder-7B-Instruct",
    "Qwen2.5-Coder 14B": "Qwen/Qwen2.5-Coder-14B-Instruct",
    "Qwen3-Coder 30B-A3B": "Qwen/Qwen3-Coder-30B-A3B-Instruct",
    "DeepSeek-R1-Distill-Qwen-1.5B": "deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B",
    "DeepSeek-R1-Distill-Qwen-7B": "deepseek-ai/DeepSeek-R1-Distill-Qwen-7B",
    "SmolVLM2 2.2B": "HuggingFaceTB/SmolVLM2-2.2B-Instruct",
    "Qwen2.5-VL 3B": "Qwen/Qwen2.5-VL-3B-Instruct"
  };

  function linked(key, status, noteEn, noteIt) {
    const ref = references[key];
    return {
      sources: [{ url: ref[0], title: ref[1] }],
      sourceChecked: CHECKED_ON,
      sourceStatus: status || "reference",
      sourceNoteEn: noteEn,
      sourceNoteIt: noteIt
    };
  }

  function noExactSource(noteEn, noteIt) {
    return {
      sources: [],
      sourceChecked: "",
      sourceStatus: "generic",
      sourceNoteEn: noteEn,
      sourceNoteIt: noteIt
    };
  }

  function addMetadata(record, metadata) {
    Object.assign(record, metadata);
  }

  for (const [family, entries] of Object.entries(DB_CPU)) {
    entries.forEach((record, index) => {
      const name = record.n.toLowerCase();
      let metadata;

      if (name.includes("apple m1")) metadata = linked("appleM1", "official", "Apple announcement; the CPU index and speed estimate are site heuristics.", "Annuncio Apple; indice CPU e velocità sono stime del sito.");
      else if (name.includes("apple m2")) metadata = linked("appleM2", "reference", "Chip reference; the CPU index and speed estimate are site heuristics.", "Riferimento al chip; indice CPU e velocità sono stime del sito.");
      else if (name.includes("apple m3")) metadata = linked("appleM3", "reference", "Chip reference; the CPU index and speed estimate are site heuristics.", "Riferimento al chip; indice CPU e velocità sono stime del sito.");
      else if (name.includes("apple m4")) metadata = linked("appleM4", "reference", "Chip reference; the CPU index and speed estimate are site heuristics.", "Riferimento al chip; indice CPU e velocità sono stime del sito.");
      else if (family === "p4" && index === 3) metadata = linked("atom", "reference", "Family reference for Atom N270; the CPU index is a site heuristic.", "Riferimento alla famiglia Atom per N270; l'indice CPU è una stima del sito.");
      else if (family === "p4" && index > 0) metadata = linked("pentium4", "ambiguous", "Family reference only: the entry does not identify an exact Celeron D/Prescott SKU.", "Solo riferimento alla famiglia: la voce non identifica uno specifico modello Celeron D/Prescott.");
      else if (family === "p4") metadata = linked("pentium4", "reference", "Processor-family reference; the CPU index is a site heuristic.", "Riferimento alla famiglia del processore; l'indice CPU è una stima del sito.");
      else if (family === "c2" && name.includes("pentium")) metadata = linked("intelPentium", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "c2" && name.includes("celeron")) metadata = linked("intelCeleron", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "c2" && name.includes("e6600")) metadata = linked("conroe", "reference", "Microarchitecture reference; the CPU index is a site heuristic.", "Riferimento alla microarchitettura; l'indice CPU è una stima del sito.");
      else if (family === "c2" && name.includes("e8400")) metadata = linked("wolfdale", "reference", "Microarchitecture reference; the CPU index is a site heuristic.", "Riferimento alla microarchitettura; l'indice CPU è una stima del sito.");
      else if (family === "c2" && name.includes("q6600")) metadata = linked("kentsfield", "reference", "Microarchitecture reference; the CPU index is a site heuristic.", "Riferimento alla microarchitettura; l'indice CPU è una stima del sito.");
      else if (family === "c2" && name.includes("q9400")) metadata = linked("yorkfield", "reference", "Microarchitecture reference; the CPU index is a site heuristic.", "Riferimento alla microarchitettura; l'indice CPU è una stima del sito.");
      else if (family === "nhm" || family === "hz") metadata = linked("intelCoreDesktop", "reference", "Intel Core product-list reference; exact board limits and the CPU index are not site measurements.", "Elenco di riferimento Intel Core; limiti della scheda e indice CPU non sono misure del sito.");
      else if (family === "alder" && (name.includes("laptop") || name.includes("portatile") || name.includes("13700h") || name.includes("155h"))) metadata = linked("intelCoreMobile", "reference", "Mobile processor-list reference; the CPU index is a site heuristic.", "Elenco di riferimento processori mobili; l'indice CPU è una stima del sito.");
      else if (family === "alder") metadata = linked("intelCoreDesktop", "reference", "Intel Core product-list reference; the CPU index is a site heuristic.", "Elenco di riferimento Intel Core; l'indice CPU è una stima del sito.");
      else if (family === "xe" && name.includes("epyc")) metadata = linked("amdEpyc", "reference", "AMD EPYC family reference; the CPU index is a site heuristic.", "Riferimento alla famiglia AMD EPYC; l'indice CPU è una stima del sito.");
      else if (family === "xe") metadata = linked("intelXeon", "reference", "Intel Xeon product-list reference; the CPU index is a site heuristic.", "Elenco di riferimento Intel Xeon; l'indice CPU è una stima del sito.");
      else if (family === "amdold" && name.includes("athlon xp")) metadata = linked("amdAthlonXp", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "amdold" && name.includes("sempron")) metadata = linked("amdSempron", "ambiguous", "Family list only: this generic profile does not name a Sempron model.", "Solo elenco della famiglia: questo profilo generico non specifica il modello Sempron.");
      else if (family === "amdold" && name.includes("athlon 64")) metadata = linked("amdAthlon64", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "amdold" && name.includes("athlon ii")) metadata = linked("amdAthlonII", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "amdold" && name.includes("phenom")) metadata = linked("amdPhenom", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "amdfx" && name.includes("fx-")) metadata = linked("amdFx", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "amdfx" && name.includes("athlon")) metadata = linked("amdAthlon", "reference", "Processor list reference; the CPU index is a site heuristic.", "Riferimento all'elenco processori; l'indice CPU è una stima del sito.");
      else if (family === "amdfx" || family === "ryzen") metadata = linked("amdRyzen", "reference", "AMD Ryzen product-list reference; the CPU index and speed estimate are site heuristics.", "Elenco di riferimento AMD Ryzen; indice CPU e velocità sono stime del sito.");
      else if (family === "mob") metadata = linked("intelCoreMobile", "reference", "Intel mobile processor-list reference; the CPU index is a site heuristic.", "Elenco di riferimento Intel per processori mobili; l'indice CPU è una stima del sito.");
      else metadata = noExactSource("No exact product source was identified for this entry.", "Non è stata individuata una fonte precisa per questo elemento.");

      addMetadata(record, metadata);
    });
  }

  for (const entries of Object.values(DB_GPU)) {
    entries.forEach(record => {
      const name = record.n.toLowerCase();
      let metadata;
      if (name.includes("geforce")) metadata = linked("nvidiaGpu", "reference", "Cited specifications catalogue; board-partner variants may differ. The speed factor is a site heuristic.", "Catalogo di specifiche citato; le varianti dei produttori di schede possono differire. Il fattore velocità è una stima del sito.");
      else if (name.includes("radeon")) metadata = linked("amdGpu", "reference", "Cited specifications catalogue; board-partner variants may differ. The speed factor is a site heuristic.", "Catalogo di specifiche citato; le varianti dei produttori di schede possono differire. Il fattore velocità è una stima del sito.");
      else if (name.includes("arc")) metadata = linked("intelGpu", "reference", "Intel GPU reference list; the speed factor is a site heuristic.", "Elenco di riferimento GPU Intel; il fattore velocità è una stima del sito.");
      else metadata = noExactSource("Generic/manual GPU profile; no named device to cite.", "Profilo GPU generico/manuale: non c'è un dispositivo specifico da citare.");
      addMetadata(record, metadata);
    });
  }

  for (const record of DB_MODELLI) {
    const repo = modelCards[record.n];
    if (!repo) {
      addMetadata(record, noExactSource("No exact model card was identified.", "Non è stata individuata una model card precisa."));
      continue;
    }
    const restricted = repo.startsWith("meta-llama/")
      || repo.startsWith("google/gemma-3-");
    const sources = [{ url: "https://huggingface.co/" + repo, title: repo + " model card" }];
    let sourceNoteEn = restricted
      ? "Official model repository; access approval or acceptance of its terms may be required. File size and RAM estimates remain site estimates."
      : "Official model card for identity and parameter count; file size, quantization and RAM estimates remain site estimates.";
    let sourceNoteIt = restricted
      ? "Repository ufficiale; potrebbe essere necessario ottenere l'accesso o accettarne i termini. Dimensione file e RAM restano stime del sito."
      : "Model card ufficiale per identità e parametri; dimensione file, quantizzazione e RAM restano stime del sito.";

    if (record.n === "Ministral 3 3B") {
      sources.push(
        {
          url: "https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512-GGUF/blob/main/Ministral-3-3B-Instruct-2512-Q4_K_M.gguf",
          title: "Ministral 3 3B Q4_K_M GGUF (2.147 GB)"
        },
        {
          url: "https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512-GGUF/blob/main/Ministral-3-3B-Instruct-2512-BF16-mmproj.gguf",
          title: "Ministral 3 3B vision projector BF16 GGUF (0.842 GB)"
        },
        {
          url: "https://ollama.com/library/ministral-3:3b",
          title: "Ollama Ministral 3 3B tag and runtime requirement"
        }
      );
      sourceNoteEn = "Official model card and GGUF files verified. The Q4_K_M model file is 2.147 GB; the separate BF16 vision projector is 0.842 GB (2.989 GB combined, shown as 3.0 GB). The 5.0 GB RAM budget follows the catalog's comparable Qwen2.5-VL 3B profile for a 2,048-token context; it is an estimate and excludes a universal OS/app reserve. Ollama lists the tag as requiring version 0.13.1, noted as pre-release on its page when checked.";
      sourceNoteIt = "Model card ufficiale e file GGUF verificati. Il file modello Q4_K_M è di 2,147 GB; il proiettore visivo BF16 separato è di 0,842 GB (2,989 GB complessivi, mostrati come 3,0 GB). Il budget RAM di 5,0 GB segue il profilo comparabile Qwen2.5-VL 3B del catalogo per un contesto di 2.048 token: è una stima e non include una riserva universale per sistema e app. Al controllo, la pagina Ollama indicava il tag per la versione 0.13.1, segnalata come pre-release.";
    }

    addMetadata(record, {
      sources,
      sourceChecked: CHECKED_ON,
      sourceStatus: restricted ? "restricted" : "official",
      sourceNoteEn,
      sourceNoteIt
    });
  }

  const distroRefs = [
    ["antiX 26.1 official downloads", "Official release/download information; suitability score is a site estimate."],
    ["Debian 12 release and support", "Official release and LTS information; suitability score is a site estimate."],
    ["Linux Mint Xfce edition", "Official edition page; suitability score is a site estimate."],
    ["Xubuntu official downloads", "Official download page; check the selected release's support dates."],
    ["Ubuntu flavors: Lubuntu", "Canonical's official flavor directory; check the Lubuntu release page for lifecycle details."],
    ["Zorin OS official editions", "Official page lists current editions; verify version-specific support separately."],
    ["Debian stable installation guide", "Official installation documentation; suitability score is a site estimate."],
    ["Ubuntu Desktop LTS", "Official download and LTS information; suitability score is a site estimate."],
    ["Fedora Workstation", "Official release/download information; suitability score is a site estimate."],
    ["Manjaro official downloads", "Official Manjaro releases; Arch Linux is a separate distribution and is linked separately."]
  ];
  const distroKeys = ["antiX", "debian12", "mintXfce", "xubuntu", "lubuntu", "zorin", "debianStable", "ubuntuLts", "fedora", "manjaro"];
  DB_DISTRO.forEach((record, index) => {
    const key = distroKeys[index];
    const ref = references[key];
    const noteEn = distroRefs[index][1];
    const noteIt = [
      "Pagina ufficiale di download/release; il punteggio di compatibilità è una stima del sito.",
      "Release e supporto LTS ufficiali; il punteggio di compatibilità è una stima del sito.",
      "Pagina ufficiale dell'edizione; il punteggio di compatibilità è una stima del sito.",
      "Pagina ufficiale dei download; controlla la scadenza del supporto della release scelta.",
      "Elenco ufficiale delle flavor Canonical; controlla il ciclo di supporto della release Lubuntu.",
      "Pagina ufficiale delle edizioni; verifica separatamente il supporto della versione.",
      "Documentazione ufficiale d'installazione; il punteggio di compatibilità è una stima del sito.",
      "Download e supporto LTS ufficiali; il punteggio di compatibilità è una stima del sito.",
      "Download e informazioni ufficiali della release; il punteggio di compatibilità è una stima del sito.",
      "Release ufficiali Manjaro; Arch Linux è una distribuzione distinta ed è collegata separatamente."
    ][index];
    const sources = [{ url: ref[0], title: ref[1] }];
    if (index === 9) sources.push({ url: references.arch[0], title: references.arch[1] });
    addMetadata(record, {
      sources,
      sourceChecked: CHECKED_ON,
      sourceStatus: "official",
      sourceNoteEn: noteEn,
      sourceNoteIt: noteIt
    });
  });

  function renderDatabaseSources(targetId) {
    const root = document.getElementById(targetId);
    if (!root) return;
    const italian = document.documentElement.lang.toLowerCase().startsWith("it");
    const labels = italian
      ? { cpu: "Processori", gpu: "Schede grafiche", models: "Modelli AI", distros: "Distribuzioni Linux", source: "Fonte", checked: "URL verificato", status: "Stato", record: "Voce", open: "Apri fonte" }
      : { cpu: "Processors", gpu: "Graphics cards", models: "AI models", distros: "Linux distributions", source: "Source", checked: "URL checked", status: "Status", record: "Entry", open: "Open source" };
    const groups = [
      [labels.cpu, db_tutteCpu()],
      [labels.gpu, db_tutteGpu()],
      [labels.models, DB_MODELLI],
      [labels.distros, DB_DISTRO]
    ];

    groups.forEach(([title, records]) => {
      const details = document.createElement("details");
      details.className = "sourceGroup";
      const summary = document.createElement("summary");
      summary.textContent = title + " (" + records.length + ")";
      details.appendChild(summary);
      const wrapper = document.createElement("div");
      wrapper.className = "tablewrap";
      const table = document.createElement("table");
      table.className = "cmp";
      const thead = document.createElement("thead");
      const headerRow = document.createElement("tr");
      [labels.record, labels.source, labels.status, labels.checked].forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        headerRow.appendChild(th);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");

      records.forEach(record => {
        const row = document.createElement("tr");
        const name = document.createElement("td");
        name.textContent = record.n;
        row.appendChild(name);
        const sources = document.createElement("td");
        (record.sources || []).forEach((source, index) => {
          if (index) sources.appendChild(document.createTextNode("; "));
          const link = document.createElement("a");
          link.href = source.url;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = source.title;
          sources.appendChild(link);
        });
        if (!(record.sources || []).length) {
          sources.textContent = italian ? "Nessuna fonte di prodotto precisa" : "No exact product source";
        }
        row.appendChild(sources);
        const status = document.createElement("td");
        status.textContent = record.sourceStatus === "generic"
          ? (italian ? "Generica / non specificata" : "Generic / unspecified")
          : record.sourceStatus === "restricted"
            ? (italian ? "Accesso limitato" : "Access restricted")
            : record.sourceStatus === "ambiguous"
              ? (italian ? "Modello esatto non specificato" : "Exact model unspecified")
              : record.sourceStatus === "official"
                  ? (italian ? "Fonte ufficiale" : "Official source")
                  : (italian ? "Riferimento di famiglia/catalogo" : "Family/catalogue reference");
        row.appendChild(status);
        const checked = document.createElement("td");
        checked.textContent = record.sourceChecked || "—";
        row.appendChild(checked);
        tbody.appendChild(row);
        const note = document.createElement("tr");
        note.className = "sourceNoteRow";
        const noteCell = document.createElement("td");
        noteCell.colSpan = 4;
        noteCell.textContent = italian ? record.sourceNoteIt : record.sourceNoteEn;
        note.appendChild(noteCell);
        tbody.appendChild(note);
      });
      table.appendChild(tbody);
      wrapper.appendChild(table);
      details.appendChild(wrapper);
      root.appendChild(details);
    });
  }

  window.renderDatabaseSources = renderDatabaseSources;
})();
