// ==UserScript==
// @name         YouTube Watch & Shorts Title Font
// @version      1.1
// @description  Changes the video title font on YouTube watch pages, Shorts player, and Shorts description panel
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // Change this to any font name from your Mac's Font Book app
  const CUSTOM_FONT = '"YouTube Sans Dark", medium';

  const STYLE_ID = 'custom-yt-title-font';
  const CSS_RULES = `
    /* Watch page video title */
    ytd-watch-metadata #title h1,
    ytd-watch-metadata #title h1 yt-formatted-string,
    #above-the-fold #title h1 yt-formatted-string,

    /* Shorts player overlay video title */
    ytd-reel-video-renderer h2.title,
    ytd-reel-video-renderer h2.title yt-formatted-string,
    yt-shorts-video-title-view-model h2,
    yt-shorts-video-title-view-model span,
    ytd-reel-player-header-renderer h2.title,

    /* Shorts description panel video title */
    ytd-reel-video-renderer ytd-video-description-header-renderer #title,
    ytd-reel-video-renderer ytd-video-description-header-renderer #title yt-formatted-string,
    #anchored-panel ytd-video-description-header-renderer #title,
    #anchored-panel ytd-video-description-header-renderer #title yt-formatted-string,
    ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-structured-description"] ytd-video-description-header-renderer #title,
    ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-structured-description"] ytd-video-description-header-renderer #title yt-formatted-string,
    ytd-reel-video-renderer yt-video-description-header-view-model h2,
    ytd-reel-video-renderer yt-video-description-header-view-model #title {
      font-family: ${CUSTOM_FONT} !important;
    }
  `;

  function isTargetPage() {
    const path = window.location.pathname;
    return path.startsWith('/watch') || path.startsWith('/shorts/');
  }

  function applyFont() {
    const existing = document.getElementById(STYLE_ID);

    if (isTargetPage()) {
      if (!existing) {
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS_RULES;
        (document.head || document.documentElement).appendChild(style);
      }
    } else if (existing) {
      existing.remove();
    }
  }

  applyFont();
  document.addEventListener('DOMContentLoaded', applyFont);
  window.addEventListener('yt-navigate-finish', applyFont);
  window.addEventListener('popstate', applyFont);
})();
