// Pure logic for the Link-in-Bio Builder. Works in browser + Node.
(function (global) {
  "use strict";
  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function slugify(name) {
    return String(name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "my-links";
  }
  function normalizeUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (/^(https?:\/\/|mailto:|tel:)/i.test(u)) return u;
    return "https://" + u.replace(/^\/+/, "");
  }
  function isValidUrl(url) {
    var u = normalizeUrl(url);
    if (!u) return false;
    try { var p = new URL(u); return ["http:", "https:", "mailto:", "tel:"].includes(p.protocol) && (p.protocol === "mailto:" || p.protocol === "tel:" || p.hostname.includes(".")); }
    catch (e) { return false; }
  }
  function cleanLinks(links) {
    return (Array.isArray(links) ? links : [])
      .map(function (l) { return { label: String((l && l.label) || "").trim(), url: normalizeUrl(l && l.url) }; })
      .filter(function (l) { return l.label && isValidUrl(l.url); });
  }
  function completeness(profile) {
    profile = profile || {};
    var checks = [
      { key: "name", label: "Display name", ok: !!String(profile.name || "").trim() },
      { key: "handle", label: "Handle", ok: !!String(profile.handle || "").trim() },
      { key: "bio", label: "Short bio", ok: String(profile.bio || "").trim().length >= 10 },
      { key: "links", label: "At least 3 valid links", ok: cleanLinks(profile.links).length >= 3 },
      { key: "theme", label: "Theme chosen", ok: ["paper", "ink", "vermilion"].includes(profile.theme) }
    ];
    var done = checks.filter(function (c) { return c.ok; }).length;
    return { score: Math.round((done / checks.length) * 100), checks: checks, missing: checks.filter(function (c) { return !c.ok; }).map(function (c) { return c.label; }) };
  }
  var THEMES = {
    paper: { bg: "#f7f1e5", ink: "#1a1714", accent: "#d93a1e", card: "#fffdf8" },
    ink: { bg: "#141210", ink: "#f7f1e5", accent: "#ff5a36", card: "#211d19" },
    vermilion: { bg: "#d93a1e", ink: "#fff8ef", accent: "#1a1714", card: "#c23118" }
  };
  function generateHtml(profile) {
    profile = profile || {};
    var theme = THEMES[profile.theme] || THEMES.paper;
    var name = String(profile.name || "Your Name").trim() || "Your Name";
    var handle = String(profile.handle || "").trim().replace(/^@/, "");
    var bio = String(profile.bio || "").trim();
    var links = cleanLinks(profile.links);
    var initials = name.split(/\s+/).slice(0, 2).map(function (w) { return w[0] || ""; }).join("").toUpperCase() || "R";
    var buttons = links.map(function (l) {
      return '    <a class="link" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.label) + "</a>";
    }).join("\n");
    return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>" +
      escapeHtml(name) + (handle ? " (@" + escapeHtml(handle) + ")" : "") + " — Links</title>\n" +
      (bio ? '<meta name="description" content="' + escapeHtml(bio) + '">\n' : "") +
      "<style>body{margin:0;font-family:Georgia,serif;background:" + theme.bg + ";color:" + theme.ink +
      ";display:flex;justify-content:center;padding:40px 18px}.wrap{width:100%;max-width:480px;text-align:center}" +
      ".avatar{width:84px;height:84px;margin:0 auto 16px;border:2px solid " + theme.ink + ";border-radius:50%;display:grid;place-items:center;font-size:30px;background:" + theme.card + "}" +
      "h1{margin:0 0 6px;font-size:34px}.handle{opacity:.75;margin:0 0 10px}.bio{line-height:1.55;margin:0 0 26px}" +
      ".link{display:block;margin:12px 0;padding:16px 18px;background:" + theme.card + ";color:" + theme.ink +
      ";border:2px solid " + theme.ink + ";text-decoration:none;font-size:18px}.link:hover{background:" + theme.accent + ";color:#fff}</style>\n</head>\n<body>\n<main class=\"wrap\">\n" +
      '  <div class="avatar">' + escapeHtml(initials) + "</div>\n  <h1>" + escapeHtml(name) + "</h1>\n" +
      (handle ? '  <p class="handle">@' + escapeHtml(handle) + "</p>\n" : "") +
      (bio ? '  <p class="bio">' + escapeHtml(bio) + "</p>\n" : "") + buttons + "\n</main>\n</body>\n</html>\n";
  }
  var api = { escapeHtml: escapeHtml, slugify: slugify, normalizeUrl: normalizeUrl, isValidUrl: isValidUrl, cleanLinks: cleanLinks, completeness: completeness, generateHtml: generateHtml, THEMES: THEMES };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.LinkBioLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
