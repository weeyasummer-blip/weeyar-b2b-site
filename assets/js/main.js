const attributionKey = "weeyar_first_visit_v1";
let memory = null;
function captureAttribution() {
  if (typeof window === "undefined") return null;
  try {
    const saved = JSON.parse(
      window.sessionStorage.getItem(attributionKey) || "null",
    );
    if (
      saved &&
      typeof saved.source === "string" &&
      typeof saved.landingPage === "string"
    )
      memory = saved;
  } catch (_) {}
  if (memory) return memory;
  const url = new URL(window.location.href);
  let referrer = "";
  try {
    const ref = new URL(document.referrer);
    if (ref.origin !== url.origin) referrer = ref.origin;
  } catch (_) {}
  memory = {
    source:
      url.searchParams.get("utm_source") ||
      (referrer ? "external_referral" : "direct_or_unknown"),
    medium:
      url.searchParams.get("utm_medium") || (referrer ? "referral" : "none"),
    campaign: url.searchParams.get("utm_campaign") || "none",
    content: url.searchParams.get("utm_content") || "none",
    term: url.searchParams.get("utm_term") || "none",
    landingPage: url.origin + url.pathname,
    referrer: referrer || "Direct / unavailable",
  };
  try {
    window.sessionStorage.setItem(attributionKey, JSON.stringify(memory));
  } catch (_) {}
  return memory;
}

(() => {
  const measurementId = "G-H3QXK4X1K4";
  const testSetting = new URLSearchParams(window.location.search).get(
    "weeyar_test",
  );
  let storedTest = false;
  try {
    if (testSetting === "1") window.sessionStorage.setItem("weeyar_test", "1");
    if (testSetting === "0") window.sessionStorage.removeItem("weeyar_test");
    storedTest = window.sessionStorage.getItem("weeyar_test") === "1";
  } catch (_) {}
  window.weeyarTestMode =
    testSetting === "1" || (testSetting !== "0" && storedTest);
  const isProductionHost = ["weeyar.com", "www.weeyar.com"].includes(window.location.hostname);
  window["ga-disable-" + measurementId] = window.weeyarTestMode || !isProductionHost;
  if (window.weeyarTestMode || !isProductionHost) {
    window.gtag = function () {};
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };
  window.gtag("js", new Date());
  const analyticsPage = new URL(location.href);
  analyticsPage.search="";analyticsPage.hash="";window.gtag("set",{page_location:analyticsPage.href,page_referrer:captureAttribution().referrer});
  window.gtag("config", measurementId, { send_page_view: true, page_location: analyticsPage.href });

  const analyticsScript = document.createElement("script");
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(analyticsScript);
})();

document.addEventListener("DOMContentLoaded", () => {
  // Keep the TikTok profile available in every footer that uses the shared site script.
  document
    .querySelectorAll(
      "footer .home-social, footer .about-social, footer .oem-social, footer .insights-social, footer .contact-social, footer .social-links",
    )
    .forEach((social) => {
      if (social.querySelector('a[href*="tiktok.com/"]')) return;
      const link = document.createElement("a");
      link.href = "https://www.tiktok.com/@weeyar.summer";
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "TikTok");
      link.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3v10.1a4.6 4.6 0 1 1-3.7-4.5v3.1a1.7 1.7 0 1 0 .7 1.4V3h3c.3 2.1 1.5 3.5 3.5 4.1v3.1a8.2 8.2 0 0 1-3.5-1.5V3Z"/></svg>';
      social.appendChild(link);
    });

  document.querySelectorAll("footer .nf-social").forEach((social) => {
    if (social.querySelector('a[href*="tiktok.com/"]')) return;
    const link = document.createElement("a");
    link.href = "https://www.tiktok.com/@weeyar.summer";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "TikTok";
    social.appendChild(link);
  });
  // Storage can be unavailable in restricted browser sessions; inquiries must still work.
  const memory = Object.create(null);
  const storage = {
    getItem(key) {
      try {
        return window.sessionStorage.getItem(key) || memory[key] || null;
      } catch (_) {
        return memory[key] || null;
      }
    },
    setItem(key, value) {
      memory[key] = String(value);
      try {
        window.sessionStorage.setItem(key, value);
      } catch (_) {}
    },
    removeItem(key) {
      delete memory[key];
      try {
        window.sessionStorage.removeItem(key);
      } catch (_) {}
    },
  };
  if (window.weeyarTestMode) {
    const banner = document.createElement("div");
    banner.setAttribute("role", "status");
    banner.style.cssText =
      "padding:12px 16px;background:#fff4cc;color:#312400;font:14px/1.5 Arial,sans-serif;overflow-wrap:anywhere";
    banner.textContent =
      "Test mode: analytics are disabled for this tab. Form submissions still send a real email marked TEST. ";
    const exit = document.createElement("a");
    const exitUrl = new URL(window.location.href);
    exitUrl.searchParams.set("weeyar_test", "0");
    exit.href = exitUrl.href;
    exit.textContent = "Exit test mode";
    exit.style.cssText =
      "color:#312400;text-decoration:underline;font-weight:bold";
    banner.appendChild(exit);
    document.body.prepend(banner);
  }
  const menu = document.querySelector(".menu");
  const links = document.querySelector(".links");

  if (menu && links) {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
    menu.addEventListener("click", () => {
      const expanded = links.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(expanded));
      menu.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
    });
  }

  document.querySelectorAll(".filter[data-f]").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .querySelectorAll(".filter")
        .forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      document.querySelectorAll(".product").forEach((card) => {
        card.style.display =
          button.dataset.f === "all" || card.dataset.c === button.dataset.f
            ? "block"
            : "none";
      });
    });
  });


  // Funnel context contains public paths and fixed groups, never buyer-entered fields.
  const publicPath = (value) => {
    if (!value) return "";
    try {
      const url = new URL(value, location.origin);
      return url.origin === location.origin && /^\/[a-z0-9\/-]*$/i.test(url.pathname)
        ? url.pathname.slice(0, 180) : "";
    } catch { return ""; }
  };
  const isContactPage = /^\/contact(?:\.html)?$/.test(location.pathname);
  const funnelContext = window.wyContext = (link) => {
    const target = new URL(link ? link.href : location.href, location.href);
    const currentQuery = new URLSearchParams(location.search);
    const referrerPath = publicPath(document.referrer);
    const savedEntry = storage.getItem("inquiry_entry_product") === (currentQuery.get("product") || "") ? storage.getItem("inquiry_entry_path") : "";
    const entry = isContactPage
      ? (referrerPath && !/^\/contact(?:\.html)?$/.test(referrerPath) ? referrerPath : savedEntry || "/contact")
      : publicPath(location.href);
    const category = (target.searchParams.get("category") || currentQuery.get("category") || (isContactPage && entry !== "/contact" ? storage.getItem("source_product_category") : "") || "").toLowerCase();
    const selected = target.searchParams.get("product") || currentQuery.get("product") || "";
    let group = "other";
    if (category === "probiotics" || /\/collections\/gut-health-probiotics\/?$/.test(entry)) group = "probiotics";
    else if (/protein/.test(entry) || /Protein Essentials Powder|Clear Whey Protein Sachets/.test(selected)) group = "protein";
    else if (category === "gummies" || /gumm/.test(entry)) group = "gummies";
    else if (category === "liquid drops" || /liquid-drops|drops$/.test(entry)) group = "liquid_drops";
    else if (category === "oral strips" || /glutathione-strips/.test(entry)) group = "oral_strips";
    else if (category === "capsules" || /daily-probiotic|capsules|softgels/.test(entry)) group = "capsules";
    else if (category === "powders" || /powder/.test(entry)) group = "powders";
    else if (isContactPage && entry !== "/contact") group = storage.getItem("inquiry_product_group") || "other";
    if (!["probiotics","protein","gummies","liquid_drops","capsules","powders","oral_strips","other"].includes(group)) group = "other";
    let f=captureAttribution(),src=f.source==='external_referral'?f.referrer:f.source;let channel=/chatgpt|chat\.openai/i.test(src)?'chatgpt':/gemini|claude|perplexity|copilot|deepseek|grok/i.test(src)?'other_ai':/bing/i.test(src)?'bing':/google/i.test(src)?'google':/facebook|instagram|tiktok|linkedin|youtube|twitter|pinterest|x\.com|^fb$|^ig$/i.test(src)?'social':/direct|unknown/i.test(src)?'direct_unknown':'other';const intentKey = target.searchParams.get("request") || currentQuery.get("request"); return { entry_intent: intentKey==="Ingredients and samples"?"sample":intentKey==="Private label and carton"?"private_label":intentKey==="Quote breakdown"?"quote":"other", purchase_route:["stock","neutral","relabel","brand","custom"].find(r=>r===target.searchParams.get("route_id")||r===currentQuery.get("route_id"))||"unspecified", buyer_channel:channel,inquiry_entry_path: publicPath(entry) || "/contact", product_group: group };
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !window.gtag) return;

    const href = link.getAttribute("href") || "";
    const linkText = href.startsWith("mailto:")||href.includes("wa.me/") ? "direct_contact" : link.textContent.trim().replace(/\s+/g, " ").slice(0, 100);
    const inquiryContext = {...funnelContext(link),entry_point:link.closest(".wyBar")?"mobile_bar":link.closest(".wyPicks")?"related":link.closest("[data-purchase-options]")?"purchase":"page"};
    if (/(?:^|\/)contact(?:\.html)?(?:[?#]|$)/.test(href) && !isContactPage) {
      storage.setItem("inquiry_entry_path", inquiryContext.inquiry_entry_path);
      storage.setItem("inquiry_entry_product", new URL(link.href).searchParams.get("product") || "");
      storage.setItem("inquiry_product_group", inquiryContext.product_group);
    }

    const clickedPackaging = new URL(link.href, location.href).searchParams.get("packaging");
    if (link.classList.contains("pkg-button") && Object.prototype.hasOwnProperty.call(packagingNames, clickedPackaging)) {
      try { window.gtag("event", "packaging_inquiry_click", {
        packaging_type: clickedPackaging,
        page_path: window.location.pathname
      }); } catch { /* Analytics must not prevent navigation. */ }
    }


    if (href.includes("tiktok.com/")) {
      window.gtag("event", "social_click", {
        platform: "tiktok",
        link_url: publicPath(link.href),
        page_path: window.location.pathname,
      });
    } else if (href.includes("wa.me/")) {
      window.gtag("event", "whatsapp_click", {
        ...inquiryContext,
        contact_method: "whatsapp",
        link_text: linkText,
        page_path: window.location.pathname,
      });
    } else if (href.startsWith("mailto:")) {
      window.gtag("event", "email_click", {
        ...inquiryContext,
        contact_method: "email",
        link_text: linkText,
        page_path: window.location.pathname,
      });
    } else if (href.includes("Weeyar-B2B-Supplement-Buyer-Checklist.pdf")) {
      window.gtag("event", "checklist_download", {
        file_name: href.split("/").pop(),
        link_text: linkText,
        page_path: window.location.pathname,
      });
    } else if (href.includes("/downloads/") || href.endsWith(".pdf")) {
      window.gtag("event", "catalog_download", {
        file_name: href.split("/").pop(),
        link_text: linkText,
        page_path: window.location.pathname,
      });
    } else if (
      href.includes("product-detail.html") ||
      /(?:^|\/)products\//.test(href)
    ) {
      window.gtag("event", link.dataset.rec?"recommendation_click":"product_detail_click", { ...inquiryContext,
        link_text: linkText,
        link_url: publicPath(link.href),
        page_path: window.location.pathname,
      });
    } else if (
      href.includes("/categories/") ||
      href.startsWith("categories/")
    ) {
      window.gtag("event", "product_category_click", {
        link_text: linkText,
        link_url: publicPath(link.href),
        page_path: window.location.pathname,
      });
    } else if (
      /(?:^|\/)contact(?:\.html)?(?:[?#]|$)/.test(href) ||
      href === "#quote"
    ) {
      const intent = new URL(link.href).searchParams.get("request");
      if (!intent && !link.dataset.wy && !link.dataset.action && !new URL(link.href).search && href !== "#quote" && link.closest("header,footer,nav")) return;
      const eventName = intent === "Ingredients and samples" ? "sample_click" :
        intent === "Private label and carton" ? "private_label_click" : "quote_click";
      window.gtag("event", eventName, {
        ...inquiryContext,
        link_text: linkText,
        page_path: window.location.pathname,
      });
    }
  });

  // Turn generic WhatsApp links into useful, page-aware conversations.
  // Existing product-specific messages are preserved.
  const pageProduct = document.querySelector(".pd-grid h1, .detail-copy h1, .new-hero h1");
  const requestedWhatsAppProduct = new URLSearchParams(
    window.location.search,
  ).get("product");
  const whatsappProduct =
    (pageProduct && pageProduct.textContent.trim()) || requestedWhatsAppProduct;
  const whatsappMessage = whatsappProduct
    ? `Hello Weeyar, I am interested in ${whatsappProduct}.\n\nTarget market:\nEstimated quantity:\nProject route: Ready stock / Private label / Custom formula\nPackaging or label needs:\n\nPlease send the current specification, MOQ, sample and quotation options.\nProduct page: ${window.location.href}`
    : "Hello Weeyar, I found you through weeyar.com.\n\nProduct or format:\nTarget market:\nEstimated quantity:\nPrivate label needed: Yes / No\n\nPlease recommend suitable supplement options.";
  document
    .querySelectorAll('a[href^="https://wa.me/8613802837662"]')
    .forEach((link) => {
      const url = new URL(link.href);
      if (url.searchParams.get("text")) return;
      url.searchParams.set("text", whatsappMessage);
      link.href = url.toString();
    });

  if (/^\/products\//.test(window.location.pathname) && pageProduct) {
    document.querySelectorAll(".pd-hero .actions, .pd-cta .container").forEach(
      (actionArea) => {
        if (actionArea.querySelector(".product-whatsapp")) return;
        const whatsapp = document.createElement("a");
        const whatsappUrl = new URL("https://wa.me/8613802837662");
        whatsappUrl.searchParams.set("text", whatsappMessage);
        whatsapp.href = whatsappUrl.toString();
        whatsapp.target = "_blank";
        whatsapp.rel = "noopener";
        whatsapp.className = "btn product-whatsapp";
        whatsapp.textContent = "Ask on WhatsApp";
        whatsapp.style.borderColor = "#20b85a";
        whatsapp.style.color = "#15743b";
        whatsapp.style.background = "#fff";
        whatsapp.style.margin = "10px 0 0 10px";
        actionArea.appendChild(whatsapp);
      },
    );
  }

  const referenceFile = document.querySelector("#contact-file");
  const referenceFileName = document.querySelector("#contact-file-name");
  if (referenceFile && referenceFileName) {
    referenceFile.addEventListener("change", () => {
      referenceFileName.textContent =
        referenceFile.files && referenceFile.files[0]
          ? referenceFile.files[0].name
          : "No file selected";
    });
  }

  const attributionKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ];
  const query = new URLSearchParams(window.location.search);
  const firstVisit = captureAttribution();
  if (query.get("utm_source"))
    attributionKeys.forEach((key) => storage.removeItem(key));
  if (!storage.getItem("entry_referrer"))
    storage.setItem("entry_referrer",captureAttribution().referrer);
  attributionKeys.forEach((key) => {
    const value = query.get(key);
    if (value) storage.setItem(key, value);
  });
  if (!storage.getItem("landing_page")) {
    storage.setItem("landing_page", location.origin+location.pathname);
  }

  const productHeading = document.querySelector(".pd-grid h1, .detail-copy h1, .new-hero h1");
  if (/^\/products\//.test(window.location.pathname) && productHeading) {
    storage.setItem("source_product", productHeading.textContent.trim());
    storage.setItem("source_product_page", location.origin+location.pathname);
    const categoryLabel = document.querySelector(
      ".pd-grid .badge, .detail-copy .eyebrow",
    );
    if (categoryLabel)
      storage.setItem(
        "source_product_category",
        categoryLabel.textContent.trim(),
      );
    else storage.removeItem("source_product_category");
  }
  const packagingNames = {"container-change":"Container change","label-only":"Label-only customization","capsule-bottle":"Capsule bottles","gummy-bottle":"Gummy bottles","powder-tub":"Powder tubs","stick-sachet":"Stick sachets","dropper-bottle":"Dropper bottles","paper-carton":"Paper cartons","gift-box":"Gift boxes","fitted-insert":"Fitted inserts"};
  const packagingProducts = {"creatine-gummies":"Creatine Gummies", "milk-thistle-drops":"Milk Thistle Herbal Drops"};
  // Accept the older product-name links as well as the current item links.
  const explicitPackagingItem = query.get("item");
  const namedPackagingItem = Object.keys(packagingProducts).find(item =>
    [packagingProducts[item], item, item === "milk-thistle-drops" ? "Milk Thistle Drops" : ""]
      .filter(Boolean).some(name => name.toLowerCase() === (query.get("product") || "").trim().toLowerCase())
  );
  const packagingItem = explicitPackagingItem || namedPackagingItem;
  const packagingProduct = Object.prototype.hasOwnProperty.call(packagingProducts, packagingItem) ? packagingProducts[packagingItem] : "";
  const packagingSource = packagingProduct ? "https://weeyar.com/products/" + packagingItem : "https://weeyar.com/oem#packaging-design";
  if (packagingProduct && document.querySelector(".pkg-showcase")) {
    const note = document.createElement("p");
    note.className = "packaging-product-context";
    note.textContent = "Packaging ideas for " + packagingProduct + ". New packaging is optional; you can also customize the existing bottle label from 500 bottles. ";
    const back = document.createElement("a");back.href = "/products/" + packagingItem;back.textContent = "Return to product";back.style.textDecoration="underline";note.append(back);
    const label = document.createElement("a");label.href="/contact?item="+packagingItem+"&packaging=label-only#quote";label.textContent="Discuss label-only customization";label.className="pkg-button";label.style.margin="12px 0";
    document.querySelector(".pkg-heading").append(note,label);
    document.querySelectorAll(".pkg-button").forEach(a=>{const url=new URL(a.href);url.searchParams.set("item",packagingItem);a.href=url.pathname+url.search+url.hash;});
  }
  const packagingKey = query.get("packaging");
  const selectedPackaging = Object.prototype.hasOwnProperty.call(packagingNames, packagingKey) ? packagingNames[packagingKey] : "";
  if (selectedPackaging) {
    storage.removeItem("source_product_category");
    storage.removeItem("documentation_request");
    storage.setItem("source_product", packagingProduct || "Supplement packaging project");
    storage.setItem("source_product_page", packagingSource);
  }
  const requestedProduct = selectedPackaging ? (packagingProduct || "Supplement packaging project") : query.get("product");
  const requestedCategory = query.get("category");
  const requestedDocumentation = query.get("request");
  if (requestedProduct) {
    if (requestedProduct !== storage.getItem("source_product")) {
      storage.removeItem("source_product_page");
      storage.removeItem("source_product_category");
    }
    storage.setItem("source_product", requestedProduct);
    if (!storage.getItem("source_product_page") && document.referrer) {
      storage.setItem("source_product_page", publicPath(document.referrer));
    }
  }
  if (requestedCategory)
    storage.setItem("source_product_category", requestedCategory);
  if (requestedDocumentation)
    storage.setItem("documentation_request", requestedDocumentation);

  const inquiryForm = document.querySelector("#inquiry");
  if (inquiryForm && selectedPackaging) {
    const details = inquiryForm.querySelector("#contact-details");
    if (details && !details.value.trim()) details.value = "Packaging interest: " + selectedPackaging + (packagingProduct ? "\nProduct: " + packagingProduct + "\nProduct page: " + packagingSource : "") + (packagingKey === "label-only" ? "\nI want to keep the existing bottle and customize the label only. I understand the minimum is 500 bottles. Please confirm label requirements and whether any existing carton artwork needs updating." : "") + "\nI would like to discuss this packaging concept for a supplement project. Please confirm feasibility, available specifications and project requirements.\n\nProduct / formula:\nTarget market:\nEstimated quantity:\nPreferred size / material / artwork:\nReference: https://weeyar.com/oem#packaging-design";
    const status = inquiryForm.querySelector("#request-choice-status");
    if(status) status.textContent = "Selected packaging: " + selectedPackaging + ". Your starting message is ready to edit below.";
  }

  if (inquiryForm) {
    const productInput = inquiryForm.querySelector("#contact-product");
    const productField = inquiryForm.querySelector("#product-context-field");
    const productNote = inquiryForm.querySelector("#product-context-note");
    const categorySelect = inquiryForm.querySelector("#contact-category");
    const documentationSelect = inquiryForm.querySelector(
      "#contact-documentation",
    );
    const productContext =
      requestedProduct || storage.getItem("source_product");
    const categoryContext =
      requestedCategory || storage.getItem("source_product_category");
    const documentationContext =
      requestedDocumentation || storage.getItem("documentation_request");

    if (productContext && productInput && productField) {
      productInput.value = (selectedPackaging ? (packagingProduct ? packagingProduct + " - " : "") + selectedPackaging : productContext.slice(0, 160));
      if (selectedPackaging) {
        const label = inquiryForm.querySelector('label[for="contact-product"]');
        if (label) label.textContent = packagingProduct ? "Product and customization" : "Selected packaging";
        if (productNote) productNote.textContent = "Your selected packaging concept is included below. Specifications and availability will be confirmed for your project.";
      }
      productField.hidden = false;
      if (productNote) productNote.classList.add("show");
    }
    if (documentationContext && documentationSelect) {
      const matchingDocument = Array.from(documentationSelect.options).find(
        (option) =>
          option.value.toLowerCase() === documentationContext.toLowerCase(),
      );
      if (matchingDocument) documentationSelect.value = matchingDocument.value;
      const details = inquiryForm.querySelector("#contact-details");
      if (details)
        details.placeholder =
          "Tell us the product, target market, estimated quantity and documents your team needs to review.";
    }
    if (categoryContext && categorySelect) {
      const matchingOption = Array.from(categorySelect.options).find(
        (option) =>
          option.value.toLowerCase() === categoryContext.toLowerCase(),
      );
      if (matchingOption) categorySelect.value = matchingOption.value;
    }

    // Preserve an explicit inquiry intent without overwriting a buyer's message.
    const requestMessages = {
      "Quote breakdown": "Please clarify the quotation scope for my selected product: product price, label and packaging costs, sample charges and international freight. Please also confirm the delivery terms and whether duties or import charges are included.\n\nProduct / format:\nDestination country / postal code:\nEstimated quantity (if known):",
      "Ingredients and samples": "I would like to review the current ingredient declaration and sample options. Please confirm available sample quantities, charges and shipping.\n\nTarget market / postal code:\nEstimated quantity:",
      "Private label and carton": "I would like to discuss my own label and the original carton artwork for this product. Please confirm the packaging scope, MOQ and available options.\n\nTarget market:\nEstimated quantity:",
      "Specifications and documents": "I would like to review the current product specification and available documents for my project.\n\nProduct / format:\nTarget market:\nEstimated quantity:\nDocuments needed:"
    };
    const explicitRequest = Object.prototype.hasOwnProperty.call(requestMessages, requestedDocumentation) ? requestedDocumentation : "";
    const requestDetails = inquiryForm.querySelector("#contact-details");
    const purchaseBrief = query.get("purchase_brief");
    if (purchaseBrief && requestDetails && !requestDetails.value.trim()) requestDetails.value = purchaseBrief.slice(0,2400);

    if (!selectedPackaging && explicitRequest && requestDetails && !requestDetails.value.trim()) {
      requestDetails.value = requestMessages[explicitRequest];
      const requestStatus = inquiryForm.querySelector("#request-choice-status");
      if (requestStatus) requestStatus.textContent = "Your " + explicitRequest.toLowerCase() + " request is ready to edit below.";
    }

    const supplyExperience = document.querySelector(".response span");
    if (supplyExperience)
      supplyExperience.textContent = "Dietary supplement supply experience";
    const note = inquiryForm.querySelector(".file-note");
    if (note)
      note.textContent = "Images, PDF, Word and Excel files are accepted.";

    // Count a buyer's first edit once; never send field values to analytics.
    let inquiryStarted = false;
    const trackInquiryStart = (event) => {
      if (inquiryStarted || !event.isTrusted || !event.target.matches("input:not([readonly]), textarea, select") || event.target.name === "website") return;
      inquiryStarted = true;
      try {
        if (window.gtag) window.gtag("event", "inquiry_form_start", { ...funnelContext(),
          form_name: "contact_inquiry",
          page_path: window.location.pathname
        });
      } catch { /* Tracking must not interrupt form entry. */ }
    };
    inquiryForm.addEventListener("input", trackInquiryStart);
    inquiryForm.addEventListener("change", trackInquiryStart);

    const status = document.createElement("div");
    status.className = "form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    inquiryForm.querySelector(".submit").before(status);

    inquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = inquiryForm.querySelector(".submit");
      if (submitButton.disabled) return;
      const formData = new FormData(inquiryForm);const more=[document.querySelector("#wyRoute")?.value,document.querySelector("#wyPack")?.value].filter(Boolean);if(more.length)formData.set("Project Details",formData.get("Project Details")+"\nAdditional preferences: "+more.join(" / "));
      formData.set("_replyto", String(formData.get("Email") || "").trim());
      formData.set("email", String(formData.get("Email") || "").trim());
      attributionKeys.forEach((key) => {
        formData.append(key, storage.getItem(key) || "direct");
      });
      if (firstVisit)
        Object.entries(firstVisit).forEach(([key, value]) =>
          formData.append("first_visit_" + key, value),
        );
      formData.append(
        "entry_referrer",
        storage.getItem("entry_referrer") || "not_available",
      );
      formData.append(
        "landing_page",
        storage.getItem("landing_page") || window.location.href,
      );
      formData.append(
        "source_product",
        storage.getItem("source_product") || "not_specified",
      );
      formData.append(
        "source_product_page",
        storage.getItem("source_product_page") || "not_specified",
      );
      formData.append(
        "_subject",
        window.weeyarTestMode
          ? "[TEST] Weeyar Website Inquiry"
          : "New Weeyar Website Inquiry",
      );
      formData.append(
        "submission_type",
        window.weeyarTestMode ? "test" : "customer",
      );
      formData.append("_template", "table");

      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
      status.className = "form-status";
      status.textContent = "";

      let inquiryHttpStatus = 0;
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(
          "/api/inquiry",
          {
            method: "POST",
            signal: controller.signal,
            body: JSON.stringify(Object.fromEntries(formData.entries())),
            headers: { Accept: "application/json", "Content-Type": "application/json" },
          },
        );
        inquiryHttpStatus = response.status;
        const result = await response.json();
        if (!response.ok || (result.success !== true && result.success !== "true"))
          throw new Error(typeof result.message === "string" ? result.message.slice(0, 300) : "Submission not accepted");

        status.className = "form-status show success";
        status.textContent =
          "Thank you. Your inquiry was submitted.";
        try { if (window.gtag) {
          window.gtag("event", "generate_lead", { ...funnelContext(),
            form_name: "contact_inquiry",
              packaging_type: selectedPackaging ? packagingKey : "not_selected",
            request_kind: explicitRequest || "general",
          });
        }
        } catch { /* Analytics must not change submission status. */ }
        inquiryForm.reset();
        if (productInput && productContext)
          productInput.value = (selectedPackaging ? (packagingProduct ? packagingProduct + " - " : "") + selectedPackaging : productContext.slice(0, 160));
      if (selectedPackaging) {
        const label = inquiryForm.querySelector('label[for="contact-product"]');
        if (label) label.textContent = packagingProduct ? "Product and customization" : "Selected packaging";
        if (productNote) productNote.textContent = "Your selected packaging concept is included below. Specifications and availability will be confirmed for your project.";
      }
        if (categorySelect && categoryContext) {
          const option = Array.from(categorySelect.options).find(
            (item) =>
              item.value.toLowerCase() === categoryContext.toLowerCase(),
          );
          if (option) categorySelect.value = option.value;
        }
        if (documentationSelect && documentationContext) {
          const docOption = Array.from(documentationSelect.options).find(
            (item) =>
              item.value.toLowerCase() === documentationContext.toLowerCase(),
          );
          if (docOption) documentationSelect.value = docOption.value;
        }
        if (referenceFileName)
          referenceFileName.textContent = "No file selected";
      } catch (error) {
        try { if (window.gtag) window.gtag("event", "rfq_error", { ...funnelContext(), form_name: "contact_inquiry", http_status: inquiryHttpStatus, error_kind: error && (error.name === "AbortError" || error.name === "TimeoutError") ? "timeout" : inquiryHttpStatus ? "response_not_confirmed" : "network_error" }); } catch {}
        status.className = "form-status show error";
        status.innerHTML =
          'We could not confirm your submission. Your details are still here. If you have not received a reply, please email <a href="mailto:supplements@weeyar.com">supplements@weeyar.com</a> or <a href="https://wa.me/8613802837662" target="_blank" rel="noopener">contact us on WhatsApp</a>.';
        if (error instanceof Error && error.message !== "Failed to fetch") {
          const detail = document.createElement("p");
          detail.textContent = "Details: " + error.message;
          status.append(detail);
        }
      } finally {
        window.clearTimeout(timeout);
        submitButton.disabled = false;
        submitButton.textContent = "Send Inquiry →";
      }
    });
  }
});

// Packaging is part of OEM/ODM; shared navigation also serves the mobile menu.
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = '.pkg-nav{position:relative;display:inline-flex;align-items:center;gap:2px}.pkg-nav-toggle{border:0;background:transparent;color:inherit;cursor:pointer;font:inherit;padding:8px;min-width:32px;min-height:40px}.pkg-nav-panel{position:absolute;top:100%;left:0;min-width:220px;background:#fff;border:1px solid #e6def4;border-radius:12px;padding:12px;box-shadow:0 12px 30px #24143f20;z-index:100}.pkg-nav-panel[hidden]{display:none}.pkg-nav-panel a{display:block!important;padding:12px!important;color:#573399!important;font-size:14px!important;white-space:nowrap}.pkg-nav-toggle:focus-visible{outline:2px solid #7548f5}@media(max-width:980px){.links.open .pkg-nav{display:flex;flex-wrap:wrap;width:100%}.links.open .pkg-nav-panel{position:static;flex-basis:100%;box-shadow:none;margin:4px 0 8px}.links.open .pkg-nav-panel a{white-space:normal}}';
  document.head.append(style);
  document.querySelectorAll('header nav.links a').forEach(link => {
    if (new URL(link.href).pathname.replace(/\/$/,'') !== '/oem') return;
    if (link.closest('.pkg-nav')) return;
    const group = document.createElement('span'); group.className = 'pkg-nav';
    link.before(group); group.append(link);
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'pkg-nav-toggle'; button.textContent = '▾';
    button.setAttribute('aria-label','Show OEM / ODM packaging options');button.setAttribute('aria-expanded','false');
    const panel = document.createElement('span');panel.className = 'pkg-nav-panel';panel.hidden = true;
    panel.id = 'pkg-nav-options';button.setAttribute('aria-controls',panel.id);
    const packaging = document.createElement('a');packaging.href='/oem#packaging-design';packaging.textContent='Packaging & Design';panel.append(packaging);
    const close=()=>{panel.hidden=true;button.setAttribute('aria-expanded','false');};
    button.addEventListener('click',()=>{panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));});
    group.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus();}});
    document.addEventListener('click',e=>{if(!group.contains(e.target))close();});
    packaging.addEventListener('click',()=>{close();document.querySelector('header .links')?.classList.remove('open');});
    group.append(button,panel);
  });
  const footer=document.querySelector('footer');
  if(footer){
    const existing=[...footer.querySelectorAll('a')].find(a=>/packaging/i.test(a.textContent));
    if(existing){existing.href='/oem#packaging-design';existing.textContent='Packaging & Design';}
    else {
      const heading=[...footer.querySelectorAll('h3,h4')].find(h=>/solutions/i.test(h.textContent));
      if(heading){const a=document.createElement('a');a.href='/oem#packaging-design';a.textContent='Packaging & Design';heading.parentElement.append(a);}
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const link = [...document.querySelectorAll('header nav.links > a')].find(a => new URL(a.href).pathname === '/products');
  if (!link) return;
  const group = document.createElement('span'); group.className = 'pkg-nav product-nav'; link.before(group); group.append(link);
  const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'pkg-nav-toggle'; toggle.textContent = '▾';
  toggle.setAttribute('aria-label', 'Show product categories'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-controls', 'product-nav-options');
  const panel = document.createElement('span'); panel.className = 'pkg-nav-panel product-nav-panel'; panel.id = 'product-nav-options'; panel.hidden = true;
  const entries = [['All Products','/products'],['Gummy Supplements','/categories/gummies'],['Capsules & Probiotics','/categories/capsules-probiotics'],['Liquid Drops','/categories/liquid-drops'],['Powders & Other Formats','/categories/powders-functional-formats'],['Gut Health & Probiotic Collection','/collections/gut-health-probiotics']];
  entries.forEach(([name,href],i) => {const a=document.createElement('a');a.textContent=name;a.href=href;if(i===entries.length-1)a.className='collection-nav-link';panel.append(a);});
  const show = value => { panel.hidden = !value; toggle.setAttribute('aria-expanded', String(value)); };
  toggle.addEventListener('click', () => show(panel.hidden));
  group.addEventListener('mouseenter', () => { if (matchMedia('(min-width:1121px)').matches) show(true); });
  group.addEventListener('mouseleave', () => { if (matchMedia('(min-width:1121px)').matches && !group.contains(document.activeElement)) show(false); });
  group.addEventListener('keydown', e => { if(e.key==='Escape'){show(false);toggle.focus();} });
  group.addEventListener('focusout', e => { if(!group.contains(e.relatedTarget))show(false); });
  document.addEventListener('click', e => { if(!group.contains(e.target))show(false); });
  group.append(toggle,panel);
  const style=document.createElement('style');
  style.textContent='.product-nav-panel{min-width:290px;padding:10px;border-radius:12px}.product-nav-panel a{font-size:15px!important;line-height:1.4;padding:13px 16px!important}.product-nav-panel a:hover,.product-nav-panel a:focus-visible{background:#f5f0ff;border-radius:7px}.product-nav-panel .collection-nav-link{border-top:1px solid #e9e1f2;margin-top:6px;padding-top:18px!important}@media(max-width:1120px){header .links.open .product-nav-panel{min-width:0;width:100%;position:static;box-shadow:none}header .links.open .product-nav-panel a{white-space:normal}}';
  document.head.append(style);
});


document.addEventListener('DOMContentLoaded',()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const style=document.createElement('style')
style.textContent='.wyBar{display:none}.wyPicks{max-width:1140px;width:92%;margin:32px auto;padding:22px;border-radius:20px;background:#f8f5ff;color:#241637;box-sizing:border-box}.wyPicks h2{font-size:clamp(22px,3vw,30px);margin:0 0 12px}.wyRows{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:14px 0}.wyRows article{display:flex;flex-direction:column;padding:14px;border:1px solid #e7dffa;background:white;border-radius:14px}.wyRows a{font-weight:700;color:#502ca9;display:flex;align-items:center;min-height:44px;font-size:16px}.wyRows label{display:flex;gap:9px;align-items:center;min-height:44px;margin-top:auto;cursor:pointer}.wyRows input{width:21px;height:21px;accent-color:#6943de}.wyPicks p,.wyRows small{font-size:14px;line-height:1.5}.wyPicks .btn{margin:4px 6px 4px 0}.wyBar a{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:12px;background:#eee9ff;color:#4b299d;font:bold clamp(12px,3.3vw,15px)/1.15 Arial;text-align:center;text-decoration:none}.wyBar a:first-child{background:#6742dc;color:white}.wyBar a:last-child{background:#087855;color:white}@media(max-width:800px){.wyRows{grid-template-columns:1fr}.wyBar{display:grid;grid-template-columns:1fr 1.32fr 1fr;gap:6px;position:fixed;bottom:0;left:0;right:0;background:white;padding:8px 9px;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:950;box-shadow:0 -3px 18px #26144318}.wyDetail .mobile-conversion-bar,.wyDetail .wa{display:none!important}.wyDetail{padding-bottom:calc(78px + env(safe-area-inset-bottom,0px))!important}.wyDetail:focus-within .wyBar{transition:none}html{scroll-padding-bottom:82px}body :is(.btn,.filter,.menu,.view-link,summary){min-height:44px;white-space:normal;box-sizing:border-box}body :is(.view-link,summary){line-height:1.4;padding-block:11px}body .view-link{display:inline-flex;align-items:center}body :is(input,select,textarea){font-size:16px!important;max-width:100%;box-sizing:border-box}body :is(main,article,section,footer,.form){overflow-wrap:anywhere;min-width:0}body :is(.actions,.form,.purchase-grid,.container,.detail-v2-grid,.pd-grid)>*{min-width:0;max-width:100%}body main img:not(.logo){max-width:100%;object-fit:contain}body #inquiry{grid-template-columns:minmax(0,1fr)}body .catalog-card h3{font-size:19px!important;line-height:1.25}body .wyPicks{padding:15px}header .nav{gap:6px!important}header .nav>.menu{min-width:44px!important;padding:0!important}header .nav>.btn{max-width:calc(100% - 158px)!important;padding:7px!important;font-size:12px!important;line-height:1.15!important}body #quote{scroll-margin-top:90px}}'
document.head.append(style)
let pics=all('main img:not(.logo),article img')
pics.forEach((img,i)=>{img.decoding='async';if(!i){img.loading='eager';img.setAttribute('fetchpriority','high')}else if(i>2&&!img.hasAttribute('loading')&&img.getBoundingClientRect().top>innerHeight)img.loading='lazy'})
const id=location.pathname.replace(/^\/products\//,'').replace(/\.html$|\/$/,'')
const form=$('#inquiry'),params=new URLSearchParams(location.search)
if(form){
 let qty=$('#contact-quantity'),note=$('#contact-details'),opts=$('.optional-details')
 if(/^\d{1,8}$/.test(params.get('units'))) {qty.value=params.get('units');opts.open=true}
 const opened=()=>{window.gtag?.('event','inquiry_form_open',window.wyContext?.());obs?.disconnect()}
 let obs
 if('IntersectionObserver' in window){obs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))opened()});obs.observe(form)}else opened()
 let invalid=false
 form.addEventListener('invalid',()=>{if(!invalid)window.gtag?.('event','rfq_error',{...window.wyContext?.(),error_kind:'validation'});invalid=true;setTimeout(()=>invalid=false,300)},true)
 form.querySelectorAll('[data-request-choice]').forEach(btn=>btn.addEventListener('click',()=>{
 let key=btn.dataset.requestChoice
 window.gtag?.('event',key==='sample'?'sample_click':key==='label'?'private_label_click':'quote_click',{...window.wyContext?.(),entry_point:'form'})
 if(params.has('purchase_brief')&&/^(Please quote|Please send)/.test(note.value)&&note.value.includes('https://weeyar.com/products/')){
 note.value=[key==='sample'?'Please quote samples and delivery charges.':key==='label'?'Please quote private label options.':'Please quote tier prices, minimums and freight.',...note.value.split('\n').slice(1)].join('\n')
 if(key==='label')note.value=note.value.replace(/^Route: .*$/m,'Route: Private label')
 note.dispatchEvent(new Event('input',{bubbles:true}))
 }
}))
 return
}
if(!/^\/products\//.test(location.pathname))return
const db={"googeer-herbal-spray-plus":["GOOGEER Herbal Spray Plus","Sprays","30 ml spray bottle with tree-pattern retail carton"],"berberine-yerba-mate-drink-mix":["Berberine & Yerba Mate Drink Mix","Powders","10 sticks × 6 g"],"glutathione-liquid-drops":["Glutathione Liquid Drops","Liquid Drops","60 ml dropper bottle with carton"],"herbal-cleanse-liquid-drops":["Herbal Cleanse Liquid Drops","Liquid Drops","30 ml green-label dropper bottle"],"herbal-patrol-liquid-drops":["Herbal Patrol Liquid Drops","Liquid Drops","30 ml turquoise-label dropper bottle"],"beauty-hydration-electrolyte-sticks":["Beauty & Hydration Electrolyte Sticks","Powders","15 strawberry-yuzu stick packs per pouch"],"myo-d-chiro-inositol-powder-sticks":["Myo & D-Chiro Inositol Powder Sticks","Powders","20 peach-flavored sticks × 3.5 g"],"cortisol-health-myo-inositol-capsules":["Cortisol-Health & Myo-Inositol Capsule Options","Capsules","Two formula references"],"protein-essentials-powder":["Protein Essentials Powder","Powders","600 g strawberry-flavored pouch reference"],"ginger-variety-lollipops":["Ginger Variety Lollipops","Other Formats","21 individually wrapped pops per pouch reference"],"clear-whey-protein-sachets":["Clear Whey Protein Sachets","Powders","9-sachet assorted sampler box reference"],"feminine-balance-capsules":["Feminine Balance Capsules","Capsules","60 capsules in a bottle with retail carton"],"nad-resveratrol-capsules":["NAD+ & Resveratrol Capsules","Capsules","60 capsules per bottle reference"],"beetroot-capsules":["Beetroot Capsules","Capsules","60 capsules per bottle reference"],"chlorella-zeolite-liquid-drops":["Chlorella & Zeolite Liquid Drops","Liquid Drops","60 ml dropper bottle with carton"],"glucosamine-chondroitin-gummies":["Glucosamine & Chondroitin Gummies","Gummies","90 gummies per bottle reference"],"fiber-gummies":["Fiber Gummies","Gummies","90 gummies per bottle"],"moringa-capsules":["Moringa Leaf Capsules","Capsules","120-capsule packaging reference"],"saw-palmetto-capsules":["Saw Palmetto Capsules","Capsules","100 capsules per bottle reference"],"iron-bisglycinate-softgels":["Iron Bisglycinate Softgels","Softgels","90 softgels per bottle reference"],"multi-collagen-powder":["Multi Collagen Powder","Powders","Resealable pouch"],"vitamin-c-effervescent":["Vitamin C Effervescent Tablets","Effervescent Tablets","20 tablets / tube"],"apple-cider-vinegar-gummies-60":["Apple Cider Vinegar Gummies - 60 Count","Gummies","60 gummies per bottle"],"pumpkin-seed-oil-drops":["Pumpkin Seed Oil Liquid Drops","Liquid Drops","30 ml dropper bottle with carton"],"mullein-herbal-drops":["Mullein Herbal Blend Drops","Liquid Drops","60 ml dropper bottle with carton"],"cordyceps-herbal-drops":["Cordyceps Herbal Blend Drops","Liquid Drops","30 ml dropper bottle with carton"],"respiratory-herbal-spray":["Respiratory Herbal Spray","Sprays","30 ml spray bottle with carton"],"creatine-gummies":["Creatine Gummies","Gummies","80 gummies per bottle"],"vitamin-d3-k2":["Vitamin D3 + K2 Capsules","Capsules","120 capsules per bottle"],"melatonin-slumber-gummies":["Melatonin Slumber Gummies","Gummies","Please confirm pack size"],"aged-garlic-softgels":["Aged Odorless Garlic Softgels","Softgels","Please confirm pack size"],"sleep-support-gummies":["Sleep Support Gummies","Gummies","Please confirm pack size"],"vitamin-b12-tablets":["Vitamin B12 Fast-Dissolve Tablets","Tablets","Please confirm pack size"],"liver-detox-drops":["Artichoke & Dandelion Herbal Drops","Liquid Drops","Please confirm pack size"],"tanning-gummies":["Tanning Beauty Gummies","Gummies","Please confirm pack size"],"slippery-elm-drops":["Slippery Elm Herbal Drops","Liquid Drops","Please confirm pack size"],"lymphatic-drainage-drops":["Lymphatic Drainage Herbal Drops","Liquid Drops","Please confirm pack size"],"apple-cider-vinegar":["Apple Cider Vinegar Gummies - 30 Count","Gummies","30 gummies per bottle"],"multi-collagen-gummies":["Hydrolyzed Multi-Collagen Gummies","Gummies","Peach • confirm count"],"tart-cherry-gummies":["Tart Cherry Gummies","Gummies","Please confirm pack size"],"omega-3-fish-oil":["Omega-3 Fish Oil Softgels","Softgels","Please confirm pack size"],"vitamin-b-complex-capsules":["Vitamin B-Complex Capsules","Capsules","60-count bottle"],"multivitamin-gummies":["Multivitamin Gummies","Gummies","60-count bottle"],"liposomal-vitamin-c-tablets":["Liposomal Vitamin C Tablets","Tablets","Please confirm pack size"],"vitamin-b-complex-drops":["Vitamin B Complex Liquid Drops","Liquid Drops","60 ml"],"liposomal-vitamin-c-drops":["Liposomal Vitamin C Drops","Liquid Drops","60 ml"],"blood-sugar-blend-capsules":["Blood Sugar Blend Capsules","Capsules","Please confirm pack size"],"calm-mood-gummies":["Light Mood Gummies","Gummies","Please confirm pack size"],"womens-balance-gummies":["Women's Balance Gummies","Gummies","Please confirm pack size"],"magnesium-glycinate-gummies":["Magnesium Glycinate Gummies","Gummies","60 gummies / bottle reference"],"maca-liquid-drops":["Maca Complex Liquid Drops","Liquid Drops","Please confirm pack size"],"milk-thistle-drops":["Milk Thistle Herbal Drops","Liquid Drops","Please confirm pack size"],"sleep-spray":["Nighttime Wellness Spray","Sprays","Please confirm pack size"],"womens-probiotic":["V-Balance Women's Probiotic","Capsules","30 capsules / bottle"],"daily-probiotic":["Daily Probiotic Capsules","Capsules","60 capsules / bottle"],"creatine-hydration":["Creatine Hydration Powder","Powders","Please confirm pack size"],"slippery-elm-powder":["Slippery Elm Bark Powder","Powders","454 g resealable pouch reference"],"glutathione-strips":["Glutathione Oral Strips","Oral Strips","7 strips / box"],"slim-gut-probiotic":["Slim & Gut Probiotic Powder","Powders","7-piece box"],"shilajit-gummies":["Himalayan Shilajit Gold Gummies","Gummies","Please confirm pack size"],"electrolyte-powder":["Lemonade Electrolyte Drink Mix","Powders","Please confirm pack size"],"digestive-comfort-drops":["Liposomal Cutting Drops – Mango Dragonfruit","Liquid Drops","30 ml"],"cutting-drops":["Liposomal Cutting Drops – Mango Dragonfruit","Liquid Drops","30 ml",true],"magnesium-glycinate":["Magnesium Glycinate Capsules","Capsules","Please confirm pack size",true],"melatonin-complex":["Melatonin Complex","Capsules","Please confirm pack size",true]}
if(!Object.hasOwnProperty.call(db,id))return
const [name,format,pack]=db[id],path='/products/'+id,box=$('[data-purchase-options]')
window.gtag?.('event','view_item',{...window.wyContext?.(),product_id:id,product_format:format,items:[{item_id:id,item_name:name,item_category:format}]})
const groups=['creatine-gummies creatine-hydration electrolyte-powder clear-whey-protein-sachets beauty-hydration-electrolyte-sticks protein-essentials-powder beetroot-capsules tart-cherry-gummies','multi-collagen-gummies multi-collagen-powder beauty-hydration-electrolyte-sticks glutathione-strips glutathione-liquid-drops tanning-gummies','daily-probiotic womens-probiotic slim-gut-probiotic fiber-gummies slippery-elm-powder slippery-elm-drops','magnesium-glycinate-gummies magnesium-glycinate calm-mood-gummies sleep-support-gummies melatonin-complex melatonin-slumber-gummies sleep-spray','womens-probiotic feminine-balance-capsules myo-d-chiro-inositol-powder-sticks cortisol-health-myo-inositol-capsules womens-balance-gummies iron-bisglycinate-softgels','vitamin-c-effervescent liposomal-vitamin-c-tablets liposomal-vitamin-c-drops multivitamin-gummies vitamin-b-complex-capsules vitamin-b-complex-drops vitamin-b12-tablets vitamin-d3-k2','apple-cider-vinegar apple-cider-vinegar-gummies-60 fiber-gummies digestive-comfort-drops','mullein-herbal-drops respiratory-herbal-spray googeer-herbal-spray-plus slippery-elm-drops','milk-thistle-drops liver-detox-drops chlorella-zeolite-liquid-drops herbal-cleanse-liquid-drops herbal-patrol-liquid-drops']
const score=k=>groups.reduce((v,s)=>v+(s.split(' ').includes(id)&&s.split(' ').includes(k)?9:0),0)+(db[k][1]===format?4:0)+k.split('-').filter(w=>w.length>3&&id.split('-').includes(w)).length*6
const picks=Object.keys(db).filter(k=>k!==id&&!db[k][3]).sort((a,b)=>score(b)-score(a)).slice(0,3)
all('a[href*="contact?product="]').forEach(a=>{
 const q=new URL(a.href).searchParams, req=q.get('request')||''
 if(a.closest("header,footer,nav") && a.textContent.trim()==="Contact")return
 if(a.dataset.action||q.has('packaging')||q.has('purchase_brief')||req&&!/sample|quote breakdown/i.test(req))return
 a.dataset.wy=/sample/i.test(req)?'sample':'quote'
})
let section=document.createElement('section');section.className='wyPicks'
section.innerHTML='<h2>Compare related products</h2><p>Include other products with your request for '+name+'. Ask for separate prices or sample costs.</p><div class="wyRows">'+picks.map(k=>'<article><a data-rec="'+k+'" href="/products/'+k+'">'+db[k][0]+' ↗</a><small>'+db[k][1]+' · '+db[k][2]+'</small><label><input type="checkbox" value="'+k+'"> Include in inquiry</label></article>').join('')+'</div><a class="btn primary" data-wy="quote">Get Quote</a><a class="btn" data-wy="sample">Request Samples</a>'
;($('main')||document.body).append(section)
let bar=document.createElement('nav');bar.className='wyBar';bar.setAttribute('aria-label','Product inquiry')
bar.innerHTML='<a data-wy="quote">Get Quote</a><a data-wy="sample">Request Samples</a><a data-wy="wa" target="_blank" rel="noopener">WhatsApp</a>'
document.body.append(bar);document.body.classList.add('wyDetail')
const value=k=>$('[data-purchase-options] [data-field="'+k+'"]')?.value||''
const wa=all('a[href^="https://wa.me/8613802837662"]').map(a=>[a,new URL(a.href).searchParams.get('text')?.match(/Buying route: ([^\n]+)/)?.[1]])
function sync(){
 let extras=all('.wyRows input:checked').map(a=>a.value)
 let spec=value('pack')||box?.dataset.pack||pack,qty=value('quantity'),route=value('route')||'Please advise'
 if(!/^[1-9]\d{0,7}$/.test(qty))qty=''
 let info=[name+' ('+format+')','Pack: '+spec,'https://weeyar.com'+path,...extras.map(k=>'Also quote: '+db[k][0]+' — '+db[k][2]+' https://weeyar.com/products/'+k)]
 if(value('formula'))info.push('Web reference: '+id,'Formula: '+value('formula'),'Container requested for review: '+value('container'))
 if(qty)info.push('Estimated packs: '+qty)
 if(value('packaging'))info.push('Packaging: '+value('packaging'))
 const routeId=['unspecified','stock','neutral','relabel','brand','custom'][$('[data-purchase-options] [data-field=route]')?.selectedIndex||0]
 if(box?.dataset.prompt)info.push(box.dataset.prompt)
 if(box?.dataset.freight && value('pack')===box.dataset.pack && !/change/i.test(value('formula')) && value('container')==='Reference pack')info.push(box.dataset.freight)
 if(id==='creatine-gummies')info.push('Confirm creatine monohydrate per four gummies, Supplement Facts and available finished-lot results.')
 let mail=box?.querySelector('[data-action=email]')
 if(mail)mail.href='mailto:supplements@weeyar.com?subject='+encodeURIComponent('B2B enquiry: '+name)+'&body='+encodeURIComponent([...info,'Route: '+route,'Destination: '].join('\r\n'))
 let what=hint=>'https://wa.me/8613802837662?text='+encodeURIComponent(['Hello Weeyar, please confirm pricing and availability.',...info,'Route: '+(hint||route)].join('\n'))
 for(let [a,hint] of wa)a.href=what(hint)
 bar.lastElementChild.href=what()
 let localWa=box?.querySelector('[data-action=whatsapp]')
 if(localWa)localWa.href=what()
 all('[data-wy]:not([data-wy="wa"]),[data-purchase-options] [data-action="sample"],[data-purchase-options] [data-action="quote"],[data-purchase-options] [data-action="label"]').forEach(a=>{
 let action=a.dataset.wy||a.dataset.action,sample=action==='sample',label=action==='label'
 let brief=[sample?'Please quote samples and delivery charges.':label?'Please quote private label options.':'Please quote tier prices, minimums and freight.',...(label?[...info.filter(v=>!v.startsWith('Packaging: ')&&v!==box?.dataset.prompt),'Packaging: own branding, confirm compatibility']:info),'Route: '+(label?'Private label':route)].join('\n')
 a.href='/contact?'+new URLSearchParams({product:name,category:format,route_id:label?"brand":routeId,units:qty,request:sample?'Ingredients and samples':label?'Private label and carton':'Quote breakdown',purchase_brief:brief})+'#quote'
 })
 section.querySelector('a[data-wy]').textContent=extras.length?'Get Quote ('+(1+extras.length)+' products)':'Get Quote'
}

document.addEventListener('input',sync);document.addEventListener('change',sync);window.addEventListener('pageshow',sync);setTimeout(sync,0)
sync()
})


