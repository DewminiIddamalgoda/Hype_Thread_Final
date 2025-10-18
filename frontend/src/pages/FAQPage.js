// src/pages/FAQPage.js
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Api } from "../lib/api.js";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./FAQPage.css";

export default function FAQPage() {
  const [faqs, setFaqs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState("all");
  const [q, setQ] = useState("");
  const [showSuggest, setShowSuggest] = useState(false);
  const [pickedCategory, setPickedCategory] = useState("");
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef(null);
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // open WhatsApp
  const openWhatsApp = () => {
    const phoneNumber = "94719930187";
    const url = `https://wa.me/${phoneNumber}`;
    window.open(url, "_blank");
  };

  // Load FAQs
  useEffect(() => {
    Api.getFaqs()
      .then((data) => {
        let list = [];
        if (Array.isArray(data) && data.length > 3) {
          list = data.map((x) => ({
            q: x.q || x.question,
            a: x.a || x.answer,
            category: x.category || "General",
          }));
        } else {
          const baseByCat = Api.getFallbackFaqs();
          for (const cat of Object.keys(baseByCat)) {
            for (const item of baseByCat[cat]) {
              list.push({ category: cat, q: item.q, a: item.a });
            }
          }
        }
        setFaqs(list);
        setFiltered(list);
        setCategories(["all", ...new Set(list.map((i) => i.category))]);
      })
      .catch(() => {
        const baseByCat = Api.getFallbackFaqs();
        const list = [];
        for (const cat of Object.keys(baseByCat)) {
          for (const item of baseByCat[cat]) {
            list.push({ category: cat, q: item.q, a: item.a });
          }
        }
        setFaqs(list);
        setFiltered(list);
        setCategories(["all", ...Object.keys(baseByCat)]);
      })
      .finally(() => setLoading(false));
  }, []);

  // Filtering
  useEffect(() => {
    const base =
      activeCat === "all" ? faqs : faqs.filter((i) => i.category === activeCat);
    const effQ = q.toLowerCase();
    const byQuery = effQ
      ? base.filter(
          (i) =>
            (i.q || "").toLowerCase().includes(effQ) ||
            (i.a || "").toLowerCase().includes(effQ) ||
            (i.category || "").toLowerCase().includes(effQ)
        )
      : base;
    setFiltered(byQuery);
    setOpen(null);
  }, [activeCat, faqs, q]);

  const suggestions = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) {
      // show categories as suggestions
      return categories.map((c) => ({ type: "category", label: c }));
    }
    return [
      ...categories
        .filter((c) => c.toLowerCase().includes(term))
        .map((c) => ({ type: "category", label: c })),
      ...faqs
        .filter((i) => i.q.toLowerCase().includes(term))
        .slice(0, 5)
        .map((i) => ({ type: "faq", label: i.q })),
    ];
  }, [q, categories, faqs]);

  const selectSuggestion = (sugg) => {
    setShowSuggest(false);
    if (sugg.type === "category") {
      setPickedCategory(sugg.label);
      setActiveCat(sugg.label);
      setQ("");
      setActiveIdx(-1);
    } else if (sugg.type === "faq") {
      setQ(sugg.label);
      setActiveIdx(-1);
    }
  };

  const onSearchSubmit = (e) => {
    e.preventDefault();
    if (pickedCategory) {
      setActiveCat(pickedCategory);
      setQ("");
      setPickedCategory("");
      return;
    }
    setActiveCat("all");
  };

  const onKeyDown = (e) => {
    if (!showSuggest && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setShowSuggest(true);
      return;
    }
    if (!showSuggest || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (e.key === "Enter") {
      if (activeIdx >= 0 && activeIdx < suggestions.length) {
        e.preventDefault();
        selectSuggestion(suggestions[activeIdx]);
      }
    } else if (e.key === "Escape") {
      setShowSuggest(false);
      setActiveIdx(-1);
    }
  };

  if (loading)
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(Header),
      React.createElement("div", { className: "faq-loading" }, "Loading FAQs…"),
      React.createElement(Footer)
    );
  if (error)
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(Header),
      React.createElement("div", { className: "faq-error" }, error),
      React.createElement(Footer)
    );

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Header),
    React.createElement(
      "section",
      { className: "faq-page" },

    // WhatsApp box
    React.createElement(
      "div",
      { className: "whatsapp-box" },
      React.createElement("h3", null, "💬 Need Immediate Help?"),
      React.createElement("p", null, "Chat with us on WhatsApp for instant support"),
      React.createElement(
        "button",
        {
          onClick: openWhatsApp,
          className: "whatsapp-btn",
        },
        "📱 Open WhatsApp"
      )
    ),

    React.createElement("h1", null, "Frequently Asked Questions"),

    // Search (with integrated category suggestions)
    React.createElement(
      "form",
      {
        onSubmit: onSearchSubmit,
        className: "faq-search-form",
      },
      React.createElement("input", {
        placeholder: "Search FAQs or pick category...",
        value: q,
        onChange: (e) => {
          setQ(e.target.value);
          setShowSuggest(true);
          setPickedCategory("");
          setActiveIdx(-1);
        },
        onFocus: () => setShowSuggest(true),
        onBlur: () => setTimeout(() => setShowSuggest(false), 120),
        onKeyDown: onKeyDown,
        ref: inputRef,
        className: "faq-search-input",
      }),
      React.createElement(
        "button",
        {
          type: "submit",
          className: "faq-search-btn",
        },
        "Search"
      ),
      showSuggest &&
        suggestions.length > 0 &&
        React.createElement(
          "div",
          { className: "faq-suggestions" },
          suggestions.map((s, i) =>
            React.createElement(
              "div",
              {
                key: i,
                onMouseDown: () => selectSuggestion(s),
                className: `faq-suggestion-item ${i === activeIdx ? "active" : ""}`,
              },
              s.label
            )
          )
        )
    ),

    // Accordion
    React.createElement(
      "div",
      { className: "faq-accordion" },
      filtered.map((item, i) =>
        React.createElement(
          "div",
          { key: i, className: `faq-accordion-item ${open === i ? "open" : ""}` },
          React.createElement(
            "button",
            {
              onClick: () => setOpen(open === i ? null : i),
              className: "faq-accordion-button",
            },
            React.createElement("span", null, item.q),
            React.createElement(
              "span",
              { className: "faq-accordion-icon" },
              open === i ? "−" : "+"
            )
          ),
          open === i &&
            React.createElement("div", { className: "faq-accordion-content" }, item.a)
        )
      )
    )
    ),
    React.createElement(Footer)
  );
}
