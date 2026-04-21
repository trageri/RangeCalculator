/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* Floating value display for group canvas drag */
.fg-value-float {
    background: #222;
    color: #fff;
    border: 1px solid #4a90e2;
    border-radius: 6px;
    padding: 2px 10px;
    font-size: 1.1rem;
    font-family: inherit;
    box-shadow: 0 2px 8px rgba(0,0,0,0.25);
    pointer-events: none;
    position: fixed;
    z-index: 1000;
    user-select: none;
    transition: opacity 0.1s;
    opacity: 0.95;
}
body {
    background-color: #1a1a1a;
    color: #f0f0f0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    display: flex;
    justify-content: center;
    padding: 2rem;
}

.container {
    width: 95%;
    max-width: 1600px;
}

h1, h2, h3 {
    color: #4a90e2;
    border-bottom: 1px solid #4a90e2;
    padding-bottom: 8px;
}

.mode-selector {
    margin-bottom: 2rem;
    text-align: center;
}

.mode-selector label {
    margin: 0 1rem;
    font-size: 1.2rem;
}

.calculator-view {
    /* display: none; */ /* Managed by JS */
}

.main-content {
    display: grid;
    grid-template-columns: 1fr 1fr 2fr;
    gap: 2rem;
}

.controls-section, .operations-section, .results-section {
    background-color: #2a2a2a;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

.input-group {
    margin-bottom: 1rem;
    display: flex;
    gap: 0.5rem;
}

input[type="number"] {
    background-color: #3a3a3a;
    color: #f0f0f0;
    border: 1px solid #555;
    border-radius: 4px;
    padding: 0.5rem;
    width: 100px;
}

button {
    background-color: #4a90e2;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
    display: block;
    margin-bottom: 0.5rem;
}

button:hover {
    background-color: #357abd;
}

.delete-btn {
    background-color: #c0392b;
}

.delete-btn:hover {
    background-color: #e74c3c;
}

.results-section h2, .results-section h3 {
    margin-top: 1.5rem;
}

.results-section h2:first-child, .results-section h3:first-child {
    margin-top: 0;
}

canvas {
    background-color: #1e1e1e;
    border: 1px solid #444;
    border-radius: 4px;
    width: 100%;
    margin-top: 0.5rem;
}

.numeric-result {
    margin-top: 1rem;
    background-color: #1e1e1e;
    padding: 1rem;
    border-radius: 4px;
    border: 1px solid #444;
    min-height: 50px;
    white-space: pre-wrap;
    word-wrap: break-word;
}

.entity-list {
    margin-top: 1rem;
    background-color: #1e1e1e;
    padding: 1rem;
    border-radius: 4px;
    border: 1px solid #444;
    min-height: 100px;
}

.canvas-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.5rem;
}

.canvas-header:first-child {
    margin-top: 0;
}

.canvas-header h2 {
    margin: 0;
    border-bottom: none;
    padding-bottom: 0;
}

.zoom-controls {
    display: flex;
    gap: 0.25rem;
    align-items: center;
}

.zoom-controls button {
    display: inline-block;
    padding: 0.25rem 0.7rem;
    margin-bottom: 0;
    font-size: 1rem;
    line-height: 1.2;
    background-color: #3a4a6a;
    min-width: 2rem;
}

.zoom-controls button:hover {
    background-color: #4a5a8a;
}

/* ── Frequency Group Calculator ──────────────────────────────────────── */

.freqgroup-layout {
    display: grid;
    grid-template-columns: 1fr 1fr 2fr;
    gap: 2rem;
}

.freqgroup-list-panel,
.freqgroup-editor-panel,
.freqgroup-results-panel {
    background-color: #2a2a2a;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

.fg-group-list {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    margin-top: 0.5rem;
    min-height: 80px;
    max-height: 300px;
    overflow-y: auto;
}

.fg-group-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #1e1e1e;
    border: 1px solid #444;
    border-radius: 4px;
    padding: 0.4rem 0.7rem;
    cursor: pointer;
    transition: background-color 0.15s, border-color 0.15s;
}

.fg-group-item:hover {
    background: #2e2e2e;
}

.fg-group-item.selected-primary {
    border-color: #4a90e2;
    background: #1a2a3a;
}

.fg-group-item.selected-secondary {
    border-color: #f39c12;
    background: #2a1e0a;
}

.fg-group-item .fg-group-label {
    flex: 1;
    font-size: 0.95rem;
    outline: none;
    background: transparent;
    border: none;
    color: #f0f0f0;
    cursor: pointer;
}

.fg-group-item .fg-group-label:focus {
    background: #3a3a3a;
    border-radius: 3px;
    padding: 0 4px;
    cursor: text;
}

.fg-group-item .fg-group-meta {
    font-size: 0.75rem;
    color: #888;
    white-space: nowrap;
}

.fg-group-automerge-label {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 0.72rem;
    color: #aaa;
    white-space: nowrap;
    cursor: pointer;
    margin-left: 4px;
    flex-shrink: 0;
}

.fg-group-automerge-label:has(.fg-group-automerge-cb:checked) {
    color: #4a90e2;
}

.fg-group-automerge-cb {
    width: 13px;
    height: 13px;
    cursor: pointer;
    accent-color: #4a90e2;
    flex-shrink: 0;
}

.fg-group-cb {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    cursor: pointer;
    accent-color: #4a90e2;
}

.fg-canvas-block {
    margin-bottom: 1.5rem;
}

.fg-canvas-block-header {
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a90e2;
    padding: 0.3rem 0;
    border-bottom: 1px solid #444;
    margin-bottom: 0.25rem;
}

.fg-group-canvas {
    background-color: #1e1e1e;
    border: 1px solid #444;
    border-radius: 4px;
    width: 100%;
    margin-top: 0.25rem;
}

.fg-hint {
    font-size: 0.82rem;
    color: #888;
    margin: 0.3rem 0 0.6rem 0;
}

.fg-contains-result {
    margin-top: 0.5rem;
    padding: 0.4rem 0.7rem;
    border-radius: 4px;
    background: #1e1e1e;
    border: 1px solid #444;
    font-size: 0.9rem;
    min-height: 2rem;
}

input[type="text"] {
    background-color: #3a3a3a;
    color: #f0f0f0;
    border: 1px solid #555;
    border-radius: 4px;
    padding: 0.5rem;
}
`, "",{"version":3,"sources":["webpack://./src/styles.css"],"names":[],"mappings":"AAAA,iDAAiD;AACjD;IACI,gBAAgB;IAChB,WAAW;IACX,yBAAyB;IACzB,kBAAkB;IAClB,iBAAiB;IACjB,iBAAiB;IACjB,oBAAoB;IACpB,sCAAsC;IACtC,oBAAoB;IACpB,eAAe;IACf,aAAa;IACb,iBAAiB;IACjB,wBAAwB;IACxB,aAAa;AACjB;AACA;IACI,yBAAyB;IACzB,cAAc;IACd,gGAAgG;IAChG,aAAa;IACb,uBAAuB;IACvB,aAAa;AACjB;;AAEA;IACI,UAAU;IACV,iBAAiB;AACrB;;AAEA;IACI,cAAc;IACd,gCAAgC;IAChC,mBAAmB;AACvB;;AAEA;IACI,mBAAmB;IACnB,kBAAkB;AACtB;;AAEA;IACI,cAAc;IACd,iBAAiB;AACrB;;AAEA;IACI,mBAAmB,EAAE,kBAAkB;AAC3C;;AAEA;IACI,aAAa;IACb,kCAAkC;IAClC,SAAS;AACb;;AAEA;IACI,yBAAyB;IACzB,eAAe;IACf,kBAAkB;IAClB,sCAAsC;AAC1C;;AAEA;IACI,mBAAmB;IACnB,aAAa;IACb,WAAW;AACf;;AAEA;IACI,yBAAyB;IACzB,cAAc;IACd,sBAAsB;IACtB,kBAAkB;IAClB,eAAe;IACf,YAAY;AAChB;;AAEA;IACI,yBAAyB;IACzB,YAAY;IACZ,YAAY;IACZ,oBAAoB;IACpB,kBAAkB;IAClB,eAAe;IACf,iCAAiC;IACjC,cAAc;IACd,qBAAqB;AACzB;;AAEA;IACI,yBAAyB;AAC7B;;AAEA;IACI,yBAAyB;AAC7B;;AAEA;IACI,yBAAyB;AAC7B;;AAEA;IACI,kBAAkB;AACtB;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,yBAAyB;IACzB,sBAAsB;IACtB,kBAAkB;IAClB,WAAW;IACX,kBAAkB;AACtB;;AAEA;IACI,gBAAgB;IAChB,yBAAyB;IACzB,aAAa;IACb,kBAAkB;IAClB,sBAAsB;IACtB,gBAAgB;IAChB,qBAAqB;IACrB,qBAAqB;AACzB;;AAEA;IACI,gBAAgB;IAChB,yBAAyB;IACzB,aAAa;IACb,kBAAkB;IAClB,sBAAsB;IACtB,iBAAiB;AACrB;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,kBAAkB;AACtB;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,SAAS;IACT,mBAAmB;IACnB,iBAAiB;AACrB;;AAEA;IACI,aAAa;IACb,YAAY;IACZ,mBAAmB;AACvB;;AAEA;IACI,qBAAqB;IACrB,uBAAuB;IACvB,gBAAgB;IAChB,eAAe;IACf,gBAAgB;IAChB,yBAAyB;IACzB,eAAe;AACnB;;AAEA;IACI,yBAAyB;AAC7B;;AAEA,2EAA2E;;AAE3E;IACI,aAAa;IACb,kCAAkC;IAClC,SAAS;AACb;;AAEA;;;IAGI,yBAAyB;IACzB,eAAe;IACf,kBAAkB;IAClB,sCAAsC;AAC1C;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,kBAAkB;IAClB,gBAAgB;IAChB,iBAAiB;IACjB,gBAAgB;AACpB;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,WAAW;IACX,mBAAmB;IACnB,sBAAsB;IACtB,kBAAkB;IAClB,sBAAsB;IACtB,eAAe;IACf,sDAAsD;AAC1D;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,qBAAqB;IACrB,mBAAmB;AACvB;;AAEA;IACI,qBAAqB;IACrB,mBAAmB;AACvB;;AAEA;IACI,OAAO;IACP,kBAAkB;IAClB,aAAa;IACb,uBAAuB;IACvB,YAAY;IACZ,cAAc;IACd,eAAe;AACnB;;AAEA;IACI,mBAAmB;IACnB,kBAAkB;IAClB,cAAc;IACd,YAAY;AAChB;;AAEA;IACI,kBAAkB;IAClB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,QAAQ;IACR,kBAAkB;IAClB,WAAW;IACX,mBAAmB;IACnB,eAAe;IACf,gBAAgB;IAChB,cAAc;AAClB;;AAEA;IACI,cAAc;AAClB;;AAEA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,qBAAqB;IACrB,cAAc;AAClB;;AAEA;IACI,cAAc;IACd,WAAW;IACX,YAAY;IACZ,eAAe;IACf,qBAAqB;AACzB;;AAEA;IACI,qBAAqB;AACzB;;AAEA;IACI,iBAAiB;IACjB,gBAAgB;IAChB,cAAc;IACd,iBAAiB;IACjB,6BAA6B;IAC7B,sBAAsB;AAC1B;;AAEA;IACI,yBAAyB;IACzB,sBAAsB;IACtB,kBAAkB;IAClB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,kBAAkB;IAClB,WAAW;IACX,yBAAyB;AAC7B;;AAEA;IACI,kBAAkB;IAClB,sBAAsB;IACtB,kBAAkB;IAClB,mBAAmB;IACnB,sBAAsB;IACtB,iBAAiB;IACjB,gBAAgB;AACpB;;AAEA;IACI,yBAAyB;IACzB,cAAc;IACd,sBAAsB;IACtB,kBAAkB;IAClB,eAAe;AACnB","sourcesContent":["/* Floating value display for group canvas drag */\r\n.fg-value-float {\r\n    background: #222;\r\n    color: #fff;\r\n    border: 1px solid #4a90e2;\r\n    border-radius: 6px;\r\n    padding: 2px 10px;\r\n    font-size: 1.1rem;\r\n    font-family: inherit;\r\n    box-shadow: 0 2px 8px rgba(0,0,0,0.25);\r\n    pointer-events: none;\r\n    position: fixed;\r\n    z-index: 1000;\r\n    user-select: none;\r\n    transition: opacity 0.1s;\r\n    opacity: 0.95;\r\n}\r\nbody {\r\n    background-color: #1a1a1a;\r\n    color: #f0f0f0;\r\n    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;\r\n    display: flex;\r\n    justify-content: center;\r\n    padding: 2rem;\r\n}\r\n\r\n.container {\r\n    width: 95%;\r\n    max-width: 1600px;\r\n}\r\n\r\nh1, h2, h3 {\r\n    color: #4a90e2;\r\n    border-bottom: 1px solid #4a90e2;\r\n    padding-bottom: 8px;\r\n}\r\n\r\n.mode-selector {\r\n    margin-bottom: 2rem;\r\n    text-align: center;\r\n}\r\n\r\n.mode-selector label {\r\n    margin: 0 1rem;\r\n    font-size: 1.2rem;\r\n}\r\n\r\n.calculator-view {\r\n    /* display: none; */ /* Managed by JS */\r\n}\r\n\r\n.main-content {\r\n    display: grid;\r\n    grid-template-columns: 1fr 1fr 2fr;\r\n    gap: 2rem;\r\n}\r\n\r\n.controls-section, .operations-section, .results-section {\r\n    background-color: #2a2a2a;\r\n    padding: 1.5rem;\r\n    border-radius: 8px;\r\n    box-shadow: 0 2px 10px rgba(0,0,0,0.5);\r\n}\r\n\r\n.input-group {\r\n    margin-bottom: 1rem;\r\n    display: flex;\r\n    gap: 0.5rem;\r\n}\r\n\r\ninput[type=\"number\"] {\r\n    background-color: #3a3a3a;\r\n    color: #f0f0f0;\r\n    border: 1px solid #555;\r\n    border-radius: 4px;\r\n    padding: 0.5rem;\r\n    width: 100px;\r\n}\r\n\r\nbutton {\r\n    background-color: #4a90e2;\r\n    color: white;\r\n    border: none;\r\n    padding: 0.5rem 1rem;\r\n    border-radius: 4px;\r\n    cursor: pointer;\r\n    transition: background-color 0.2s;\r\n    display: block;\r\n    margin-bottom: 0.5rem;\r\n}\r\n\r\nbutton:hover {\r\n    background-color: #357abd;\r\n}\r\n\r\n.delete-btn {\r\n    background-color: #c0392b;\r\n}\r\n\r\n.delete-btn:hover {\r\n    background-color: #e74c3c;\r\n}\r\n\r\n.results-section h2, .results-section h3 {\r\n    margin-top: 1.5rem;\r\n}\r\n\r\n.results-section h2:first-child, .results-section h3:first-child {\r\n    margin-top: 0;\r\n}\r\n\r\ncanvas {\r\n    background-color: #1e1e1e;\r\n    border: 1px solid #444;\r\n    border-radius: 4px;\r\n    width: 100%;\r\n    margin-top: 0.5rem;\r\n}\r\n\r\n.numeric-result {\r\n    margin-top: 1rem;\r\n    background-color: #1e1e1e;\r\n    padding: 1rem;\r\n    border-radius: 4px;\r\n    border: 1px solid #444;\r\n    min-height: 50px;\r\n    white-space: pre-wrap;\r\n    word-wrap: break-word;\r\n}\r\n\r\n.entity-list {\r\n    margin-top: 1rem;\r\n    background-color: #1e1e1e;\r\n    padding: 1rem;\r\n    border-radius: 4px;\r\n    border: 1px solid #444;\r\n    min-height: 100px;\r\n}\r\n\r\n.canvas-header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    margin-top: 1.5rem;\r\n}\r\n\r\n.canvas-header:first-child {\r\n    margin-top: 0;\r\n}\r\n\r\n.canvas-header h2 {\r\n    margin: 0;\r\n    border-bottom: none;\r\n    padding-bottom: 0;\r\n}\r\n\r\n.zoom-controls {\r\n    display: flex;\r\n    gap: 0.25rem;\r\n    align-items: center;\r\n}\r\n\r\n.zoom-controls button {\r\n    display: inline-block;\r\n    padding: 0.25rem 0.7rem;\r\n    margin-bottom: 0;\r\n    font-size: 1rem;\r\n    line-height: 1.2;\r\n    background-color: #3a4a6a;\r\n    min-width: 2rem;\r\n}\r\n\r\n.zoom-controls button:hover {\r\n    background-color: #4a5a8a;\r\n}\r\n\r\n/* ── Frequency Group Calculator ──────────────────────────────────────── */\r\n\r\n.freqgroup-layout {\r\n    display: grid;\r\n    grid-template-columns: 1fr 1fr 2fr;\r\n    gap: 2rem;\r\n}\r\n\r\n.freqgroup-list-panel,\r\n.freqgroup-editor-panel,\r\n.freqgroup-results-panel {\r\n    background-color: #2a2a2a;\r\n    padding: 1.5rem;\r\n    border-radius: 8px;\r\n    box-shadow: 0 2px 10px rgba(0,0,0,0.5);\r\n}\r\n\r\n.fg-group-list {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    margin-top: 0.5rem;\r\n    min-height: 80px;\r\n    max-height: 300px;\r\n    overflow-y: auto;\r\n}\r\n\r\n.fg-group-item {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    background: #1e1e1e;\r\n    border: 1px solid #444;\r\n    border-radius: 4px;\r\n    padding: 0.4rem 0.7rem;\r\n    cursor: pointer;\r\n    transition: background-color 0.15s, border-color 0.15s;\r\n}\r\n\r\n.fg-group-item:hover {\r\n    background: #2e2e2e;\r\n}\r\n\r\n.fg-group-item.selected-primary {\r\n    border-color: #4a90e2;\r\n    background: #1a2a3a;\r\n}\r\n\r\n.fg-group-item.selected-secondary {\r\n    border-color: #f39c12;\r\n    background: #2a1e0a;\r\n}\r\n\r\n.fg-group-item .fg-group-label {\r\n    flex: 1;\r\n    font-size: 0.95rem;\r\n    outline: none;\r\n    background: transparent;\r\n    border: none;\r\n    color: #f0f0f0;\r\n    cursor: pointer;\r\n}\r\n\r\n.fg-group-item .fg-group-label:focus {\r\n    background: #3a3a3a;\r\n    border-radius: 3px;\r\n    padding: 0 4px;\r\n    cursor: text;\r\n}\r\n\r\n.fg-group-item .fg-group-meta {\r\n    font-size: 0.75rem;\r\n    color: #888;\r\n    white-space: nowrap;\r\n}\r\n\r\n.fg-group-automerge-label {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 2px;\r\n    font-size: 0.72rem;\r\n    color: #aaa;\r\n    white-space: nowrap;\r\n    cursor: pointer;\r\n    margin-left: 4px;\r\n    flex-shrink: 0;\r\n}\r\n\r\n.fg-group-automerge-label:has(.fg-group-automerge-cb:checked) {\r\n    color: #4a90e2;\r\n}\r\n\r\n.fg-group-automerge-cb {\r\n    width: 13px;\r\n    height: 13px;\r\n    cursor: pointer;\r\n    accent-color: #4a90e2;\r\n    flex-shrink: 0;\r\n}\r\n\r\n.fg-group-cb {\r\n    flex-shrink: 0;\r\n    width: 16px;\r\n    height: 16px;\r\n    cursor: pointer;\r\n    accent-color: #4a90e2;\r\n}\r\n\r\n.fg-canvas-block {\r\n    margin-bottom: 1.5rem;\r\n}\r\n\r\n.fg-canvas-block-header {\r\n    font-size: 0.9rem;\r\n    font-weight: 600;\r\n    color: #4a90e2;\r\n    padding: 0.3rem 0;\r\n    border-bottom: 1px solid #444;\r\n    margin-bottom: 0.25rem;\r\n}\r\n\r\n.fg-group-canvas {\r\n    background-color: #1e1e1e;\r\n    border: 1px solid #444;\r\n    border-radius: 4px;\r\n    width: 100%;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.fg-hint {\r\n    font-size: 0.82rem;\r\n    color: #888;\r\n    margin: 0.3rem 0 0.6rem 0;\r\n}\r\n\r\n.fg-contains-result {\r\n    margin-top: 0.5rem;\r\n    padding: 0.4rem 0.7rem;\r\n    border-radius: 4px;\r\n    background: #1e1e1e;\r\n    border: 1px solid #444;\r\n    font-size: 0.9rem;\r\n    min-height: 2rem;\r\n}\r\n\r\ninput[type=\"text\"] {\r\n    background-color: #3a3a3a;\r\n    color: #f0f0f0;\r\n    border: 1px solid #555;\r\n    border-radius: 4px;\r\n    padding: 0.5rem;\r\n}\r\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
(module) {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ "./node_modules/css-loader/dist/cjs.js!./src/styles.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ },

/***/ "./boundary.ts"
/*!*********************!*\
  !*** ./boundary.ts ***!
  \*********************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ContiguousRange = void 0;
/**
 * Helper function to enforce integer values for frequency domain.
 * Silently rounds any decimal input to the nearest integer.
 * @param value - The numeric value to convert to an integer
 * @returns The rounded integer value
 */
function ensureInteger(value) {
    return Math.round(value);
}
/**
 * Represents a simple boundary with min and max values.
 * All values are automatically rounded to integers for frequency domain compliance.
 */
class ContiguousRange {
    constructor(arg1, arg2) {
        if (arg1 === undefined) {
            this.minValue = 0;
            this.maxValue = 0;
        }
        else if (Array.isArray(arg1)) {
            // Frequency domain: Round to integers and ensure proper min/max order
            const val1 = ensureInteger(arg1[0]);
            const val2 = ensureInteger(arg1[1]);
            this.minValue = Math.min(val1, val2);
            this.maxValue = Math.max(val1, val2);
        }
        else if (arg2 !== undefined) {
            // Frequency domain: Round to integers and ensure proper min/max order
            const val1 = ensureInteger(arg1);
            const val2 = ensureInteger(arg2);
            this.minValue = Math.min(val1, val2);
            this.maxValue = Math.max(val1, val2);
        }
        else {
            throw new Error('Invalid constructor arguments');
        }
    }
    /** Static method to compute the intersection of two boundaries.
     * Returns a new Boundary representing the overlapping region, or null if they do not overlap. */
    static intersection(b1, b2) {
        if (b1.contains(b2)) {
            //   b1  |----------------|
            //   b2     |---------|
            return b2;
        }
        else if (b2.contains(b1)) {
            //   b1     |--------|
            //   b2  |----------------|
            return b1;
        }
        else if (b1.min() >= b2.min() && b1.min() <= b2.max() && b1.max() >= b2.max()) {
            //   b1        |--------------------|
            //   b2   |---------------|
            return new ContiguousRange(b1.min(), b2.max());
        }
        else if (b1.min() <= b2.min() && b1.max() >= b2.min() && b2.max() >= b1.max()) {
            //   b1  |----------------|
            //   b2          |---------------|
            return new ContiguousRange(b2.min(), b1.max());
        }
        // not overlapping
        return null;
    }
    /** Static method to compute the union of two boundaries.
     * Returns a new Boundary representing the combined region if they overlap,
     * or an empty Boundary if they do not. */
    static join(base, addition) {
        // two boundaries can be joined only if they overlap
        if (base.isOverlapping(addition)) {
            return new ContiguousRange(Math.min(base.min(), addition.min()), Math.max(base.max(), addition.max()));
        }
        return new ContiguousRange();
    }
    min() {
        return this.minValue;
    }
    /** In frequency domain, max and min are interchangeable in terms of order, but we enforce min <= max for consistency */
    max() {
        return this.maxValue;
    }
    /** The total span of the boundary */
    width() {
        return this.maxValue - this.minValue;
    }
    contains(arg) {
        if (typeof arg === 'number') {
            return this.maxValue >= arg && arg >= this.minValue;
        }
        return this.minValue <= arg.min() && this.maxValue >= arg.max();
    }
    isOverlapping(boundary) {
        return (this.contains(boundary.min()) ||
            this.contains(boundary.max()) ||
            boundary.contains(this.min()) ||
            boundary.contains(this.max()));
    }
    isValid() {
        return this.minValue <= this.maxValue;
    }
    isNull() {
        return this.minValue === this.maxValue && this.minValue === 0;
    }
    intersection(boundary) {
        return ContiguousRange.intersection(this, boundary);
    }
    union(boundary) {
        return ContiguousRange.join(this, boundary);
    }
    join(addition) {
        return ContiguousRange.join(this, addition);
    }
    equals(other) {
        return this.min() === other.min() && this.max() === other.max();
    }
    notEquals(other) {
        return !this.equals(other);
    }
    lessThan(other) {
        return this.min() < other.min();
    }
    toPair() {
        return [this.minValue, this.maxValue];
    }
    toString() {
        return `[${this.minValue}, ${this.maxValue}]`;
    }
}
exports.ContiguousRange = ContiguousRange;


/***/ },

/***/ "./disjointed-complex-range.ts"
/*!*************************************!*\
  !*** ./disjointed-complex-range.ts ***!
  \*************************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DisjointedDiscreteRange = void 0;
const boundary_1 = __webpack_require__(/*! ./boundary */ "./boundary.ts");
const range_1 = __webpack_require__(/*! ./range */ "./range.ts");
/**
 * Disjointed range is the range where subranges do not overlap
 */
class DisjointedDiscreteRange {
    constructor(range) {
        this.rangeList = [];
        if (range !== undefined) {
            this.addSubRange(range);
        }
    }
    /** Stitches 2 ranges into 1 if possible */
    static stitchContiguous(r1, r2) {
        if (r1.getStep() !== r2.getStep()) {
            return new range_1.DiscreteRange();
        }
        const emptyRange = new range_1.DiscreteRange();
        if (r1.equals(emptyRange) && !r2.equals(emptyRange)) {
            return r2;
        }
        else if (r2.equals(emptyRange) && !r1.equals(emptyRange)) {
            return r1;
        }
        else if (r1.last() === r2.first()) {
            return new range_1.DiscreteRange(r1.first(), r2.last(), r1.getStep());
        }
        return new range_1.DiscreteRange();
    }
    /**
     * Creates a union of the given ranges. All ranges must share the same step value.
     * Overlapping or adjacent (within one step) aligned ranges are merged.
     * @throws Error if any two ranges have different step values.
     */
    static union(ranges) {
        if (ranges.length === 0) {
            return new DisjointedDiscreteRange();
        }
        const step = ranges[0].getStep();
        for (const r of ranges) {
            if (r.getStep() !== step) {
                throw new Error(`Union requires all ranges to have the same step. ` +
                    `Range [${r.first()}, ${r.last()}, step=${r.getStep()}] is incompatible ` +
                    `with step=${step}.`);
            }
        }
        // Sort by start value, then merge overlapping or step-adjacent aligned ranges
        const sorted = [...ranges].sort((a, b) => a.first() - b.first());
        const merged = [];
        let current = sorted[0];
        for (let i = 1; i < sorted.length; i++) {
            const next = sorted[i];
            const isAligned = (next.first() - current.first()) % step === 0;
            const isAdjacentOrOverlapping = next.first() <= current.last() + step;
            if (isAligned && isAdjacentOrOverlapping) {
                // Extend current to cover next
                current = new range_1.DiscreteRange(current.first(), Math.max(current.last(), next.last()), step);
            }
            else {
                merged.push(current);
                current = next;
            }
        }
        merged.push(current);
        const result = new DisjointedDiscreteRange();
        for (const r of merged) {
            result.addSubRange(r);
        }
        return result;
    }
    /** Gets the minimum value across all subranges, or indicates failure if empty. */
    getMinValue() {
        if (this.isEmpty()) {
            return { value: 0, success: false };
        }
        return { value: this.rangeList[0].first(), success: true };
    }
    /** Gets the maximum value across all subranges, or indicates failure if empty. */
    getMaxValue() {
        if (this.isEmpty()) {
            return { value: 0, success: false };
        }
        const lastRange = this.rangeList[this.rangeList.length - 1];
        return { value: lastRange.last(), success: true };
    }
    getStep() {
        if (this.isEmpty()) {
            return 0;
        }
        return this.rangeList[0].getStep();
    }
    getBoundary() {
        if (this.isEmpty()) {
            return { boundary: new boundary_1.ContiguousRange(), success: false };
        }
        const firstRange = this.rangeList[0];
        const lastRange = this.rangeList[this.rangeList.length - 1];
        return { boundary: new boundary_1.ContiguousRange(firstRange.first(), lastRange.last()), success: true };
    }
    /**
     * Adds a subrange to the disjointed range.
     * @param range - The subrange to add.
     * @param autoMerge - When true, attempts to merge the new range with compatible
     *   overlapping or adjacent existing subranges via a union operation.
     *   Compatibility requires the same step value and aligned starts: every value in
     *   the new range must be reachable by traversing with the shared step from the
     *   existing subranges (i.e. `(range.first() - existing.first()) % step === 0`).
     *   If the range is incompatible, returns false. Defaults to false.
     * @returns True if the range was added or merged into existing subranges, false if rejected.
     */
    addSubRange(range, autoMerge = false) {
        if (autoMerge) {
            if (!this.isCompatible(range)) {
                return false;
            }
            const step = range.getStep();
            const toMerge = [];
            const toKeep = [];
            for (const existing of this.rangeList) {
                const isAdjacentOrOverlapping = existing.first() <= range.last() + step &&
                    range.first() <= existing.last() + step;
                if (isAdjacentOrOverlapping) {
                    toMerge.push(existing);
                }
                else {
                    toKeep.push(existing);
                }
            }
            if (toMerge.length === 0) {
                toKeep.push(range);
            }
            else {
                const newFirst = Math.min(range.first(), ...toMerge.map(r => r.first()));
                const newLast = Math.max(range.last(), ...toMerge.map(r => r.last()));
                toKeep.push(new range_1.DiscreteRange(newFirst, newLast, step));
            }
            this.rangeList = toKeep;
            this.rangeList.sort((a, b) => a.first() - b.first());
            return true;
        }
        const overlapping = this.isOverlapping(range);
        if (!overlapping) {
            // insert in the proper position, but assure it is not overlapping
            this.rangeList.push(range);
            this.rangeList.sort((a, b) => a.first() - b.first());
        }
        return !overlapping;
    }
    /**
     * Returns true if the given range is compatible with the existing subranges for
     * merging purposes: same step and aligned starts (reachable via step traversal).
     * An empty rangeList is always compatible.
     */
    isCompatible(range) {
        if (this.isEmpty()) {
            return true;
        }
        const existing = this.rangeList[0];
        return range.getStep() === existing.getStep() &&
            (range.first() - existing.first()) % existing.getStep() === 0;
    }
    isOverlapping(range) {
        for (const currRange of this.rangeList) {
            if (currRange.isOverlapping(range.first(), range.last())) {
                return true;
            }
        }
        return false;
    }
    subtractRange(arg1, arg2) {
        if (arg1 instanceof range_1.DiscreteRange) {
            return this.subtractRangeImpl(arg1.first(), arg1.last());
        }
        else if (arg2 !== undefined) {
            return this.subtractRangeImpl(arg1, arg2);
        }
        return false;
    }
    clear() {
        this.rangeList = [];
    }
    isEmpty() {
        return this.rangeList.length === 0;
    }
    getSubRangeList() {
        return [...this.rangeList]; // return copy
    }
    getSubRangeCount() {
        return this.rangeList.length;
    }
    /**
     * Checks that value t is within the boundaries and is reachable via step value
     */
    contains(t) {
        for (const r of this.rangeList) {
            if (r.contains(t)) {
                return true;
            }
        }
        return false;
    }
    /**
     * Checks that value t is in the range, but does not guarantee it is reachable via step value
     */
    isWithin(t) {
        for (const r of this.rangeList) {
            if (r.isWithin(t)) {
                return true;
            }
        }
        return false;
    }
    count() {
        let count = 0;
        for (const r of this.rangeList) {
            count += r.count();
        }
        return count;
    }
    unwrap() {
        const list = [];
        for (const r of this.rangeList) {
            const unwrappedRange = r.unwrap();
            list.push(...unwrappedRange);
        }
        return list;
    }
    /**
     * Joins adjacent subranges only if the first subrange ends on the same value
     * as the second subrange starts
     */
    stitchContiguous() {
        if (this.getSubRangeCount() <= 1) {
            return;
        }
        const newRangeList = [];
        // Start with first two ranges
        let currentRange = DisjointedDiscreteRange.stitchContiguous(this.rangeList[0], this.rangeList[1]);
        const emptyRange = new range_1.DiscreteRange();
        if (!currentRange.equals(emptyRange)) {
            newRangeList.push(currentRange);
        }
        else {
            newRangeList.push(this.rangeList[0]);
            newRangeList.push(this.rangeList[1]);
        }
        if (this.getSubRangeCount() > 2) {
            for (let i = 2; i < this.rangeList.length; i++) {
                const lastInNew = newRangeList[newRangeList.length - 1];
                currentRange = DisjointedDiscreteRange.stitchContiguous(lastInNew, this.rangeList[i]);
                if (!currentRange.equals(emptyRange)) {
                    // Replace last with stitched version
                    newRangeList[newRangeList.length - 1] = currentRange;
                }
                else {
                    newRangeList.push(this.rangeList[i]);
                }
            }
        }
        this.rangeList = newRangeList;
    }
    /**
     * Two DisjointedComplexRanges are equal if they have the same number of subranges and each corresponding subrange is equal.
     */
    equals(other) {
        // Check if the number of subranges is the same
        if (this.getSubRangeCount() !== other.getSubRangeCount()) {
            return false;
        }
        // Check equality of corresponding subranges
        for (let i = 0; i < this.rangeList.length; i++) {
            if (!this.rangeList[i].equals(other.getSubRangeList()[i])) {
                return false;
            }
        }
        return true;
    }
    subtractRangeImpl(start, stop) {
        const newRanges = [];
        for (let i = 0; i < this.rangeList.length;) {
            const rangeIter = this.rangeList[i];
            if (rangeIter.isOverlapping(start, stop)) {
                if (start <= rangeIter.first() && stop >= rangeIter.last()) {
                    // Complete overlap; entire subrange goes away
                    this.rangeList.splice(i, 1);
                    // Don't increment i, continue with same index
                }
                else if (start > rangeIter.first() && stop < rangeIter.last()) {
                    // Subtrahend is fully contained within the subrange
                    // Split into two ranges
                    const correctionCoeff = (start - rangeIter.first()) % rangeIter.getStep() === 0 ? -1 : 0;
                    const newStopLeft = rangeIter.first() +
                        rangeIter.getStep() *
                            (Math.floor((start - rangeIter.first()) / rangeIter.getStep()) + correctionCoeff);
                    newRanges.push(new range_1.DiscreteRange(rangeIter.first(), newStopLeft, rangeIter.getStep()));
                    const newStartRight = rangeIter.first() +
                        rangeIter.getStep() * (1 + Math.floor((stop - rangeIter.first()) / rangeIter.getStep()));
                    newRanges.push(new range_1.DiscreteRange(newStartRight, rangeIter.last(), rangeIter.getStep()));
                    this.rangeList.splice(i, 1);
                }
                else if (stop >= rangeIter.first() && start < rangeIter.first()) {
                    // Left side of the subrange is to be removed
                    const newStart = rangeIter.first() +
                        rangeIter.getStep() * (1 + Math.floor((stop - rangeIter.first()) / rangeIter.getStep()));
                    newRanges.push(new range_1.DiscreteRange(newStart, rangeIter.last(), rangeIter.getStep()));
                    this.rangeList.splice(i, 1);
                }
                else if (rangeIter.last() >= start && rangeIter.last() < stop) {
                    // Right side of the subrange is to be removed
                    const correctionCoeff = (start - rangeIter.first()) % rangeIter.getStep() === 0 ? -1 : 0;
                    const newStop = rangeIter.first() +
                        rangeIter.getStep() *
                            (Math.floor((start - rangeIter.first()) / rangeIter.getStep()) + correctionCoeff);
                    newRanges.push(new range_1.DiscreteRange(rangeIter.first(), newStop, rangeIter.getStep()));
                    this.rangeList.splice(i, 1);
                }
                else {
                    i++;
                }
            }
            else {
                i++;
            }
        }
        // Add new ranges and sort
        for (const r of newRanges) {
            this.rangeList.push(r);
        }
        this.rangeList.sort((a, b) => a.first() - b.first());
        return true;
    }
}
exports.DisjointedDiscreteRange = DisjointedDiscreteRange;


/***/ },

/***/ "./frequency-group.ts"
/*!****************************!*\
  !*** ./frequency-group.ts ***!
  \****************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FrequencyGroup = void 0;
const boundary_1 = __webpack_require__(/*! ./boundary */ "./boundary.ts");
const sparse_boundary_1 = __webpack_require__(/*! ./sparse-boundary */ "./sparse-boundary.ts");
/**
 * FrequencyGroup is a domain-specific facade over SparseBoundary for managing
 * frequency ranges and single frequency points.
 *
 * The class maintains two-state storage:
 *  - Separated: ranges live in freqRanges, singles live in freqSingles.
 *  - Merged: everything is unified in freqRanges (singles as point ranges),
 *            freqSingles is empty.
 *
 * Adding with autoMerge=true triggers a full merge into freqRanges.
 * Adding with autoMerge=false (default) keeps the item in its respective
 * collection without altering the existing state.
 *
 * All values are enforced as integers through silent rounding.
 */
class FrequencyGroup {
    constructor(arg) {
        this.freqRanges = new sparse_boundary_1.ContiguousRangeSet();
        this.freqSingles = [];
        if (arg instanceof FrequencyGroup) {
            this.freqRanges = new sparse_boundary_1.ContiguousRangeSet(arg.freqRanges);
            this.freqSingles = [...arg.freqSingles];
        }
    }
    // ── Static helpers ────────────────────────────────────────────────────────
    /**
     * Stitches sub-ranges that are adjacent in the integer domain (a.max + 1 == b.min)
     * into a single wider range. Must be called after any autoMerge operation on a
     * ContiguousRangeSet that represents integer frequencies.
     */
    static mergeIntegerAdjacent(set) {
        const ranges = set.getSubContiguousRanges(); // already sorted by min
        if (ranges.length <= 1)
            return set;
        const merged = [ranges[0]];
        for (let i = 1; i < ranges.length; i++) {
            const last = merged[merged.length - 1];
            const curr = ranges[i];
            if (last.max() + 1 >= curr.min()) {
                // adjacent or overlapping in integer space — extend the last range
                merged[merged.length - 1] = new boundary_1.ContiguousRange(last.min(), Math.max(last.max(), curr.max()));
            }
            else {
                merged.push(curr);
            }
        }
        const result = new sparse_boundary_1.ContiguousRangeSet();
        for (const r of merged)
            result.addContiguousRange(r, false);
        return result;
    }
    /** Returns a merged ContiguousRangeSet from a FrequencyGroup without mutating it. */
    static toMergedSet(g) {
        const set = new sparse_boundary_1.ContiguousRangeSet(g.freqRanges);
        for (const f of g.freqSingles) {
            set.addContiguousRange(new boundary_1.ContiguousRange(f, f), true);
        }
        return FrequencyGroup.mergeIntegerAdjacent(set);
    }
    /** Creates a merged union of two FrequencyGroups. */
    static union(g1, g2) {
        const merged1 = FrequencyGroup.toMergedSet(g1);
        const merged2 = FrequencyGroup.toMergedSet(g2);
        const result = new FrequencyGroup();
        result.freqRanges = FrequencyGroup.mergeIntegerAdjacent(sparse_boundary_1.ContiguousRangeSet.union(merged1, merged2));
        return result;
    }
    /** Creates a merged intersection of two FrequencyGroups. */
    static intersection(g1, g2) {
        const merged1 = FrequencyGroup.toMergedSet(g1);
        const merged2 = FrequencyGroup.toMergedSet(g2);
        const result = new FrequencyGroup();
        result.freqRanges = FrequencyGroup.mergeIntegerAdjacent(sparse_boundary_1.ContiguousRangeSet.intersection(merged1, merged2));
        return result;
    }
    // ── Mutation ──────────────────────────────────────────────────────────────
    /**
     * Merges all singles from freqSingles into freqRanges as point ranges (autoMerge).
     * After this call freqSingles is empty and the group is in merged state.
     */
    merge() {
        this.freqRanges = new sparse_boundary_1.ContiguousRangeSet(this.freqRanges);
        for (const f of this.freqSingles) {
            this.freqRanges.addContiguousRange(new boundary_1.ContiguousRange(f, f), true);
        }
        this.freqSingles = [];
        this.freqRanges = FrequencyGroup.mergeIntegerAdjacent(this.freqRanges);
    }
    /**
     * Adds a frequency range.
     * @param autoMerge - When true, adds with merge into freqRanges and absorbs
     *   all freqSingles into freqRanges. When false, adds to freqRanges without
     *   merging the existing state.
     */
    addFrequencyRange(contiguousRange, autoMerge = false) {
        this.freqRanges.addContiguousRange(contiguousRange, autoMerge);
        if (autoMerge) {
            this.merge();
        }
    }
    /**
     * Adds a single frequency.
     * @param autoMerge - When true, adds as a point range into freqRanges (with merge)
     *   and absorbs all freqSingles. When false, adds to freqSingles; skips duplicates.
     */
    addSingleFrequency(frequency, autoMerge = false) {
        const f = Math.round(frequency);
        if (autoMerge) {
            // Add the new value as a point range, then absorb all existing singles too
            this.freqRanges.addContiguousRange(new boundary_1.ContiguousRange(f, f), true);
            this.merge();
        }
        else {
            if (!this.freqSingles.includes(f)) {
                this.freqSingles.push(f);
                this.freqSingles.sort((a, b) => a - b);
            }
        }
    }
    /**
     * Removes a frequency range.
     * @param strict - When true, only removes if the exact range exists in freqRanges.
     *   When false, subtracts the range from any overlapping sub-ranges and also
     *   removes any singles that fall within the removed range.
     * @returns True if anything was removed.
     */
    removeFrequencyRange(contiguousRange, strict = false) {
        const subRanges = this.freqRanges.getSubContiguousRanges();
        if (strict) {
            const exactMatch = subRanges.some(r => r.equals(contiguousRange));
            if (!exactMatch)
                return false;
            this.freqRanges = new sparse_boundary_1.ContiguousRangeSet();
            for (const r of subRanges) {
                if (!r.equals(contiguousRange)) {
                    this.freqRanges.addContiguousRange(r, false);
                }
            }
            return true;
        }
        this.freqRanges.subtractContiguousRange(contiguousRange);
        this.freqSingles = this.freqSingles.filter(f => !contiguousRange.contains(f));
        return true;
    }
    /**
     * Removes a single frequency.
     * @param strict - When true, only removes from freqSingles and point ranges in
     *   freqRanges; does not modify non-point ranges.
     *   When false, also subtracts the frequency from any containing non-point range.
     * @returns True if anything was removed.
     */
    removeSingleFrequency(frequency, strict = false) {
        const f = Math.round(frequency);
        let removed = false;
        const singlesIdx = this.freqSingles.indexOf(f);
        if (singlesIdx !== -1) {
            this.freqSingles.splice(singlesIdx, 1);
            removed = true;
        }
        const subRanges = this.freqRanges.getSubContiguousRanges();
        const hasPointRange = subRanges.some(r => r.min() === f && r.max() === f);
        if (hasPointRange) {
            this.freqRanges = new sparse_boundary_1.ContiguousRangeSet();
            for (const r of subRanges) {
                if (!(r.min() === f && r.max() === f)) {
                    this.freqRanges.addContiguousRange(r, false);
                }
            }
            removed = true;
        }
        if (!strict && !removed) {
            const coveredByRange = subRanges.some(r => r.min() !== r.max() && r.contains(f));
            if (coveredByRange) {
                this.freqRanges.subtractContiguousRange(new boundary_1.ContiguousRange(f, f));
                removed = true;
            }
        }
        return removed;
    }
    contains(arg, strict = false) {
        if (typeof arg === 'number') {
            const f = Math.round(arg);
            if (this.freqSingles.includes(f))
                return true;
            const subRanges = this.freqRanges.getSubContiguousRanges();
            if (strict) {
                return subRanges.some(r => r.min() === f && r.max() === f);
            }
            return subRanges.some(r => r.contains(f));
        }
        const subRanges = this.freqRanges.getSubContiguousRanges();
        const singlesAsRanges = this.freqSingles.map(f => new boundary_1.ContiguousRange(f, f));
        const allRanges = [...subRanges, ...singlesAsRanges];
        if (strict) {
            return allRanges.some(r => r.equals(arg));
        }
        return allRanges.some(r => r.contains(arg));
    }
    // ── Accessors ─────────────────────────────────────────────────────────────
    /**
     * Returns all sub-ranges from freqRanges plus singles from freqSingles
     * as point ranges, sorted by min value.
     */
    getBoundaries() {
        const ranges = this.freqRanges.getSubContiguousRanges();
        const singles = this.freqSingles.map(f => new boundary_1.ContiguousRange(f, f));
        return [...ranges, ...singles].sort((a, b) => a.min() - b.min());
    }
    /**
     * Returns a single ContiguousRange spanning from min to max across all
     * sub-ranges and singles, or null if the group is empty.
     */
    getBoundary() {
        const minResult = this.min();
        const maxResult = this.max();
        if (!minResult.success || !maxResult.success)
            return null;
        return new boundary_1.ContiguousRange(minResult.value, maxResult.value);
    }
    /** Returns single frequencies from freqSingles only (not merged point ranges in freqRanges). */
    getSingleFrequencies() {
        return [...this.freqSingles];
    }
    /** Returns point ranges (min === max) that are stored in freqRanges (e.g. after merge). */
    getPointRanges() {
        return this.freqRanges.getSubContiguousRanges().filter(r => r.min() === r.max());
    }
    /** Returns all non-point ranges from freqRanges. */
    getFrequencyRanges() {
        return this.freqRanges.getSubContiguousRanges().filter(r => r.min() !== r.max());
    }
    /** Returns the count of single frequencies (freqSingles + point ranges in freqRanges). */
    getSingleFrequencyCount() {
        return this.getSingleFrequencies().length;
    }
    /** Returns the count of non-point ranges in freqRanges. */
    getFrequencyRangeCount() {
        return this.getFrequencyRanges().length;
    }
    isEmpty() {
        return this.freqRanges.isEmpty() && this.freqSingles.length === 0;
    }
    clear() {
        this.freqRanges = new sparse_boundary_1.ContiguousRangeSet();
        this.freqSingles = [];
    }
    min() {
        const rangeMin = this.freqRanges.min();
        if (this.freqSingles.length === 0)
            return rangeMin;
        const singlesMin = Math.min(...this.freqSingles);
        if (!rangeMin.success)
            return { value: singlesMin, success: true };
        return { value: Math.min(rangeMin.value, singlesMin), success: true };
    }
    max() {
        const rangeMax = this.freqRanges.max();
        if (this.freqSingles.length === 0)
            return rangeMax;
        const singlesMax = Math.max(...this.freqSingles);
        if (!rangeMax.success)
            return { value: singlesMax, success: true };
        return { value: Math.max(rangeMax.value, singlesMax), success: true };
    }
    /** Returns the span (max - min) of the group, or failure if empty. */
    getSpan() {
        const minResult = this.min();
        const maxResult = this.max();
        if (!minResult.success || !maxResult.success)
            return { value: 0, success: false };
        return { value: maxResult.value - minResult.value, success: true };
    }
    /** Returns the total count of all sub-ranges and singles. */
    getBoundaryCount() {
        return this.getBoundaries().length;
    }
    /**
     * Equality is based on merged state: two groups are equal if their fully
     * merged ContiguousRangeSets are equal.
     */
    equals(other) {
        return FrequencyGroup.toMergedSet(this).equals(FrequencyGroup.toMergedSet(other));
    }
    /** Two groups overlap if their merged sets overlap. */
    isOverlapping(other) {
        return FrequencyGroup.toMergedSet(this).isOverlapping(FrequencyGroup.toMergedSet(other));
    }
    toString() {
        const ranges = this.getFrequencyRanges().map(r => r.toString());
        const pointRanges = this.getPointRanges().map(r => `{${r.min()}}`);
        const singles = this.getSingleFrequencies().map(f => `${f}`);
        const parts = [];
        if (ranges.length > 0)
            parts.push(`Ranges: ${ranges.join(', ')}`);
        if (pointRanges.length > 0)
            parts.push(`Points: ${pointRanges.join(', ')}`);
        if (singles.length > 0)
            parts.push(`Singles: ${singles.join(', ')}`);
        return parts.length > 0 ? parts.join('; ') : 'empty';
    }
}
exports.FrequencyGroup = FrequencyGroup;


/***/ },

/***/ "./range.ts"
/*!******************!*\
  !*** ./range.ts ***!
  \******************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DiscreteRange = void 0;
/**
 * Represents a range with start, stop, and step values
 */
class DiscreteRange {
    constructor(arg1, arg2, arg3) {
        if (arg1 === undefined) {
            this.start = 0;
            this.stop = 0;
            this.step = 0;
        }
        else if (arg1 instanceof DiscreteRange) {
            this.start = arg1.start;
            this.stop = arg1.stop;
            this.step = arg1.step;
        }
        else if (arg2 !== undefined && arg3 !== undefined) {
            let start = arg1;
            let stop = arg2;
            let step = arg3;
            if (start > stop) {
                [start, stop] = [stop, start];
            }
            // Correct step if needed
            if (step <= 0 && stop > start) {
                step = stop - start;
            }
            // Verify step
            if (step > 0 && start < stop) {
                if ((stop - start) % step !== 0) {
                    throw new Error('Range: stop must be reachable from start via step increments');
                }
            }
            this.start = start;
            this.stop = stop;
            this.step = step;
        }
        else {
            throw new Error('Invalid constructor arguments');
        }
    }
    first() {
        return this.start;
    }
    last() {
        return this.stop;
    }
    getStep() {
        return this.step;
    }
    equals(other) {
        return this.start === other.start && this.step === other.step && this.stop === other.stop;
    }
    notEquals(other) {
        return !this.equals(other);
    }
    lessThan(other) {
        return this.start < other.start;
    }
    at(index) {
        const val = this.start + index * this.step;
        if (val > this.stop) {
            throw new Error('Invalid index');
        }
        return val;
    }
    /**
     * Checks that value t is within the boundaries and is reachable via step value
     * Ex: {100, 200, 10} contains 120 but not 125
     */
    contains(t) {
        if (this.step === 0) {
            return false;
        }
        return t >= this.start && t <= this.stop && (t - this.start) % this.step === 0;
    }
    /**
     * Checks that value t is in the range, but does not guarantee it is reachable via step value
     * Ex: {100, 200, 10} contains 120 and 125
     */
    isWithin(t) {
        return t >= this.start && t <= this.stop;
    }
    isValid() {
        if (this.step === 0) {
            return false;
        }
        return this.stop >= this.start && (this.stop - this.start) % this.step === 0;
    }
    isEmpty() {
        return this.start === 0 && this.stop === 0 && this.step === 0;
    }
    intersection(other) {
        if (this.step !== other.step || !this.isOverlapping(other)) {
            return new DiscreteRange(); // Return empty range if no overlap or different steps
        }
        const newStart = Math.max(this.start, other.start);
        const newStop = Math.min(this.stop, other.stop);
        // Adjust start to be a valid step multiple from an original start point
        const alignTo = (val, origin, step) => {
            const diff = val - origin;
            const remainder = diff % step;
            if (remainder === 0)
                return val;
            return val + (step - remainder);
        };
        const alignedStart = alignTo(newStart, this.start, this.step);
        if (alignedStart > newStop) {
            return new DiscreteRange(); // No valid intersection points
        }
        // Adjust stop to be a valid step multiple
        const diffFromAlignedStart = newStop - alignedStart;
        const validStop = alignedStart + Math.floor(diffFromAlignedStart / this.step) * this.step;
        if (alignedStart > validStop) {
            return new DiscreteRange();
        }
        return new DiscreteRange(alignedStart, validStop, this.step);
    }
    count() {
        if (!this.isValid()) {
            return 0;
        }
        return Math.floor((this.stop - this.start) / this.step) + 1;
    }
    unwrap() {
        const list = [];
        if (this.isValid()) {
            for (let i = 0; i < this.count(); i++) {
                list.push(this.start + this.step * i);
            }
        }
        return list;
    }
    isOverlapping(arg1, arg2) {
        if (arg1 instanceof DiscreteRange) {
            return this.isOverlappingImpl(arg1.start, arg1.stop);
        }
        else if (arg2 !== undefined) {
            return this.isOverlappingImpl(arg1, arg2);
        }
        return false;
    }
    // Iterator protocol implementation
    *[Symbol.iterator]() {
        if (this.isValid()) {
            for (let i = 0; i < this.count(); i++) {
                yield this.start + this.step * i;
            }
        }
    }
    toString() {
        if (!this.isValid()) {
            return '[empty]';
        }
        return `[${this.start}, ${this.stop}, step: ${this.step}]`;
    }
    isOverlappingImpl(start, stop) {
        // The condition is defined as negation of what is considered disjointed ranges
        return !(this.stop < start || stop < this.start);
    }
}
exports.DiscreteRange = DiscreteRange;


/***/ },

/***/ "./sparse-boundary.ts"
/*!****************************!*\
  !*** ./sparse-boundary.ts ***!
  \****************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ContiguousRangeSet = void 0;
const boundary_1 = __webpack_require__(/*! ./boundary */ "./boundary.ts");
/**
 * This class is designed to work with non-contiguous contiguousRanges.
 * The distinct characteristic of the SparseBoundary is that it is made up
 * of 1 or more NON-OVERLAPPING sub-contiguousRanges. All sub-contiguousRanges are kept sorted.
 */
class ContiguousRangeSet {
    constructor(arg) {
        this.contiguousRangeList = [];
        if (arg === undefined) {
            // default constructor
        }
        else if (arg instanceof ContiguousRangeSet) {
            // Copy constructor: preserve merging behavior
            this.addContiguousRange(arg, true);
        }
        else if (arg instanceof boundary_1.ContiguousRange) {
            this.addContiguousRange(arg, true);
        }
        else if (Array.isArray(arg)) {
            for (const b of arg) {
                this.addContiguousRange(b, true);
            }
        }
    }
    /**
     * Creates a union of two SparseBoundary by merging them
     */
    static union(b1, b2) {
        const unionContiguousRangeSet = new ContiguousRangeSet(b1);
        unionContiguousRangeSet.addContiguousRange(b2, true);
        return unionContiguousRangeSet;
    }
    /**
     * Creates an intersection of two ranges
     */
    static intersection(b1, b2) {
        const intersection = new ContiguousRangeSet();
        for (const subB1 of b1.getSubContiguousRanges()) {
            for (const subB2 of b2.getSubContiguousRanges()) {
                const subIntersect = boundary_1.ContiguousRange.intersection(subB1, subB2);
                if (subIntersect !== null) {
                    intersection.addContiguousRange(subIntersect, true);
                }
            }
        }
        return intersection;
    }
    equals(other) {
        if (this.getSubContiguousRangeCount() !== other.getSubContiguousRangeCount()) {
            return false;
        }
        // all sub-contiguousRanges must be the same
        for (let i = 0; i < this.getSubContiguousRangeCount(); i++) {
            if (!this.contiguousRangeList[i].equals(other.getSubContiguousRanges()[i])) {
                return false;
            }
        }
        return true;
    }
    notEquals(other) {
        return !this.equals(other);
    }
    /**
     * While this operator is provided, sorting sparse contiguousRanges is not straightforward
     * This looks at the overall Min value to perform comparison
     */
    lessThan(other) {
        const thisMin = this.min();
        const otherMin = other.min();
        if (thisMin.success && otherMin.success) {
            return thisMin.value < otherMin.value;
        }
        return false;
    }
    /**
     * Obtains minimum value of the entire contiguousRange
     */
    min() {
        if (this.isEmpty()) {
            return { value: 0, success: false };
        }
        return { value: this.contiguousRangeList[0].min(), success: true };
    }
    /**
     * Obtains maximum value of the entire contiguousRange
     */
    max() {
        if (this.isEmpty()) {
            return { value: 0, success: false };
        }
        if (this.contiguousRangeList.length === 1) {
            return { value: this.contiguousRangeList[0].max(), success: true };
        }
        return { value: this.contiguousRangeList[this.contiguousRangeList.length - 1].max(), success: true };
    }
    /**
     * Checks if the sparse range is empty
     */
    isEmpty() {
        return this.contiguousRangeList.length === 0;
    }
    /**
     * Obtains number of sub-contiguousRanges
     */
    getSubContiguousRangeCount() {
        return this.contiguousRangeList.length;
    }
    getSubContiguousRanges() {
        return [...this.contiguousRangeList]; // return copy
    }
    intersectWith(other) {
        const newContiguousRanges = [];
        for (const b of this.contiguousRangeList) {
            const intersection = boundary_1.ContiguousRange.intersection(b, other);
            if (intersection) {
                newContiguousRanges.push(intersection);
            }
        }
        this.contiguousRangeList = newContiguousRanges;
    }
    addContiguousRange(arg, autoMerge = false) {
        if (arg instanceof ContiguousRangeSet) {
            for (const b of arg.getSubContiguousRanges()) {
                this.addContiguousRange(b, autoMerge);
            }
            return;
        }
        const contiguousRange = arg;
        if (autoMerge) {
            // Auto-merge mode: merge newly added contiguousRange with existing overlapping contiguousRanges
            if (!this.isOverlapping(contiguousRange)) {
                // insert in the proper position, but assure it is not overlapping
                this.contiguousRangeList.push(contiguousRange);
                this.contiguousRangeList.sort((a, b) => a.min() - b.min());
            }
            else {
                // still insert, but this time we know that there are overlaps
                // sort and merge overlapped contiguousRanges from left to right; inplace
                this.contiguousRangeList.push(contiguousRange);
                this.contiguousRangeList.sort((a, b) => a.min() - b.min());
                for (let i = 0; i < this.contiguousRangeList.length - 1;) {
                    const current = this.contiguousRangeList[i];
                    const next = this.contiguousRangeList[i + 1];
                    if (current.isOverlapping(next)) {
                        // if left overlaps with right, merge right into left, then remove right
                        this.contiguousRangeList[i] = current.join(next);
                        this.contiguousRangeList.splice(i + 1, 1);
                        // do not advance i; on the next iteration the just merged contiguousRange will be analyzed
                    }
                    else {
                        i++;
                    }
                }
            }
        }
        else {
            // Non-merge mode: add without merging, skip exact duplicates
            // Check if exact duplicate exists
            const isDuplicate = this.contiguousRangeList.some((b) => b.equals(contiguousRange));
            if (!isDuplicate) {
                this.contiguousRangeList.push(contiguousRange);
                this.contiguousRangeList.sort((a, b) => a.min() - b.min());
            }
            // Silently skip if exact duplicate
        }
    }
    subtractContiguousRange(arg) {
        if (arg instanceof ContiguousRangeSet) {
            for (const b of arg.getSubContiguousRanges()) {
                this.subtractContiguousRange(b);
            }
            return;
        }
        const contiguousRange = arg;
        const isPointContiguousRange = contiguousRange.min() === contiguousRange.max();
        let i = 0;
        while (i < this.contiguousRangeList.length) {
            const iter = this.contiguousRangeList[i];
            if (contiguousRange.contains(iter)) {
                //   contiguousRange  |----------------|
                //   iter         |---------|
                this.contiguousRangeList.splice(i, 1);
                i = 0; // restart from beginning as contiguousRange may affect more than one sub-contiguousRange
                continue;
            }
            else if (iter.contains(contiguousRange)) {
                //   contiguousRange     |--------|
                //   iter      |----------------|
                // break up the current contiguousRange in 2
                //
                // FREQUENCY DOMAIN: For integer point contiguousRanges (single frequency removal),
                // use ±1 offset to completely exclude the point.
                // Example: Removing 150 from [100, 200] creates [100, 149] and [151, 200]
                if (isPointContiguousRange) {
                    const point = contiguousRange.min();
                    const leftMax = point - 1; // Integer frequency: one step below
                    const rightMin = point + 1; // Integer frequency: one step above
                    // Only create contiguousRanges if they would be valid
                    if (leftMax >= iter.min() && rightMin <= iter.max()) {
                        // Point is in the middle - create both contiguousRanges
                        const b1 = new boundary_1.ContiguousRange(iter.min(), leftMax);
                        const b2 = new boundary_1.ContiguousRange(rightMin, iter.max());
                        this.contiguousRangeList.splice(i, 1, b1, b2);
                    }
                    else if (leftMax >= iter.min()) {
                        // Point is at or near the right edge - keep only left contiguousRange
                        const b1 = new boundary_1.ContiguousRange(iter.min(), leftMax);
                        this.contiguousRangeList.splice(i, 1, b1);
                    }
                    else if (rightMin <= iter.max()) {
                        // Point is at or near the left edge - keep only right contiguousRange
                        const b2 = new boundary_1.ContiguousRange(rightMin, iter.max());
                        this.contiguousRangeList.splice(i, 1, b2);
                    }
                    else {
                        // Point takes up the entire contiguousRange - remove it
                        this.contiguousRangeList.splice(i, 1);
                        i = 0;
                        continue;
                    }
                }
                else {
                    // Non-point contiguousRange - use inclusive contiguousRanges for range subtraction
                    const b1 = new boundary_1.ContiguousRange(iter.min(), contiguousRange.min());
                    const b2 = new boundary_1.ContiguousRange(contiguousRange.max(), iter.max());
                    this.contiguousRangeList.splice(i, 1, b1, b2);
                }
                break; // the contiguousRange was subsumed completely by the current sub-contiguousRange; done
            }
            else if (contiguousRange.min() >= iter.min() && contiguousRange.min() <= iter.max() && contiguousRange.max() >= iter.max()) {
                //   contiguousRange        |--------------------|
                //   iter       |---------------|
                // FREQUENCY DOMAIN: For point contiguousRanges at edges, exclude the exact integer
                if (isPointContiguousRange) {
                    const point = contiguousRange.min();
                    const newMax = point - 1; // Integer: one step below the point
                    if (newMax >= iter.min()) {
                        this.contiguousRangeList[i] = new boundary_1.ContiguousRange(iter.min(), newMax);
                        i++;
                    }
                    else {
                        // The contiguousRange would be invalid, remove it
                        this.contiguousRangeList.splice(i, 1);
                        i = 0;
                        continue;
                    }
                }
                else {
                    this.contiguousRangeList[i] = new boundary_1.ContiguousRange(iter.min(), contiguousRange.min());
                    i++; // contiguousRange may affect more than one sub-contiguousRange
                }
            }
            else if (contiguousRange.min() <= iter.min() && contiguousRange.max() >= iter.min() && iter.max() >= contiguousRange.max()) {
                //   contiguousRange  |----------------|
                //   iter               |---------------|
                // FREQUENCY DOMAIN: For point contiguousRanges at edges, exclude the exact integer
                if (isPointContiguousRange) {
                    const point = contiguousRange.max();
                    const newMin = point + 1; // Integer: one step above the point
                    if (newMin <= iter.max()) {
                        this.contiguousRangeList[i] = new boundary_1.ContiguousRange(newMin, iter.max());
                        i++;
                    }
                    else {
                        // The contiguousRange would be invalid, remove it
                        this.contiguousRangeList.splice(i, 1);
                        i = 0;
                        continue;
                    }
                }
                else {
                    this.contiguousRangeList[i] = new boundary_1.ContiguousRange(contiguousRange.max(), iter.max());
                    i++; // contiguousRange may affect more than one sub-contiguousRange
                }
            }
            else {
                //   contiguousRange  |----------------|
                //   iter                             |---------------|
                // or
                //   contiguousRange                       |----------------|
                //   iter     |---------------|
                // no overlap; nothing to subtract
                i++;
            }
        }
    }
    isOverlapping(arg) {
        if (arg instanceof ContiguousRangeSet) {
            for (const currContiguousRange of this.contiguousRangeList) {
                for (const otherContiguousRange of arg.getSubContiguousRanges()) {
                    if (currContiguousRange.isOverlapping(otherContiguousRange)) {
                        return true;
                    }
                }
            }
            return false;
        }
        const contiguousRange = arg;
        for (const currContiguousRange of this.contiguousRangeList) {
            if (currContiguousRange.isOverlapping(contiguousRange)) {
                return true;
            }
        }
        return false;
    }
}
exports.ContiguousRangeSet = ContiguousRangeSet;


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
__webpack_require__(/*! ./styles.css */ "./src/styles.css");
const boundary_1 = __webpack_require__(/*! ../boundary */ "./boundary.ts");
const range_1 = __webpack_require__(/*! ../range */ "./range.ts");
const frequency_group_1 = __webpack_require__(/*! ../frequency-group */ "./frequency-group.ts");
const disjointed_complex_range_1 = __webpack_require__(/*! ../disjointed-complex-range */ "./disjointed-complex-range.ts");
class AppManager {
    constructor() {
        this.currentMode = 'boundary';
        this.boundaryInputs = [];
        this.boundaryResult = null;
        this.rangeInputs = [];
        this.rangeResult = null;
        // Floating value label (shared by boundary and range calculators)
        this.valueFloat = null;
        // UI State
        this.selectedBoundaryIndex = null;
        this.selectedRangeIndex = null;
        this.isDragging = false;
        this.draggedIndex = null;
        this.draggedHandle = null;
        this.canvasOffset = { left: 0, top: 0 };
        // Ctrl+drag draw-create state
        this.isDrawing = false;
        this.drawStartValue = null;
        this.boundaryGhost = null;
        this.rangeGhost = null;
        // Document-level handlers stored so they can be removed (draw mode tracks beyond canvas edge)
        this._boundaryDrawMove = null;
        this._boundaryDrawUp = null;
        this._rangeDrawMove = null;
        this._rangeDrawUp = null;
        // Persistent view windows so scale never jumps during drag
        this.boundaryView = { min: 0, max: 100 };
        this.rangeView = { min: 0, max: 100 };
        // ── Merge animation state ─────────────────────────────────────────────────
        /** Describes one "overlap flash" region: the intersection of two merging segments. */
        this.mergeAnim = null;
        this.freqGroupManager = new FreqGroupManager();
        // Create floating value label (shared by boundary and range canvases)
        this.valueFloat = document.createElement('div');
        this.valueFloat.className = 'fg-value-float';
        this.valueFloat.style.position = 'fixed';
        this.valueFloat.style.pointerEvents = 'none';
        this.valueFloat.style.display = 'none';
        this.valueFloat.style.zIndex = '1000';
        document.body.appendChild(this.valueFloat);
        this.setupModeSwitcher();
        this.setupBoundaryCalculator();
        this.setupRangeCalculator();
        this.updateView();
    }
    setupModeSwitcher() {
        document.querySelectorAll('input[name="calculator-mode"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const target = e.target;
                this.currentMode = target.value;
                this.updateView();
            });
        });
    }
    updateView() {
        const boundaryView = document.getElementById('boundary-calculator');
        const rangeView = document.getElementById('range-calculator');
        const freqGroupView = document.getElementById('freqgroup-calculator');
        boundaryView.style.display = 'none';
        rangeView.style.display = 'none';
        freqGroupView.style.display = 'none';
        if (this.currentMode === 'boundary') {
            boundaryView.style.display = 'block';
            this.renderBoundaryView();
        }
        else if (this.currentMode === 'range') {
            rangeView.style.display = 'block';
            this.renderRangeView();
        }
        else {
            freqGroupView.style.display = 'block';
            this.freqGroupManager.render();
        }
    }
    //========================= BOUNDARY CALCULATOR =========================//
    setupBoundaryCalculator() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        (_a = document.getElementById('add-boundary')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', this.addBoundary.bind(this));
        (_b = document.getElementById('add-single-freq')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', this.addSingleFrequency.bind(this));
        (_c = document.getElementById('clear-boundaries')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', this.clearBoundaries.bind(this));
        (_d = document.getElementById('delete-selected-boundary')) === null || _d === void 0 ? void 0 : _d.addEventListener('click', this.deleteSelectedBoundary.bind(this));
        (_e = document.getElementById('boundary-union')) === null || _e === void 0 ? void 0 : _e.addEventListener('click', this.performBoundaryUnion.bind(this));
        (_f = document.getElementById('boundary-intersection')) === null || _f === void 0 ? void 0 : _f.addEventListener('click', this.performBoundaryIntersection.bind(this));
        (_g = document.getElementById('result-to-input-boundary')) === null || _g === void 0 ? void 0 : _g.addEventListener('click', this.boundaryResultToInput.bind(this));
        (_h = document.getElementById('boundary-zoom-in')) === null || _h === void 0 ? void 0 : _h.addEventListener('click', () => this.zoomBoundary(0.8));
        (_j = document.getElementById('boundary-zoom-out')) === null || _j === void 0 ? void 0 : _j.addEventListener('click', () => this.zoomBoundary(1.25));
        (_k = document.getElementById('boundary-zoom-fit')) === null || _k === void 0 ? void 0 : _k.addEventListener('click', () => { this.autoFitBoundaryView(); this.renderBoundaryView(); });
        (_l = document.getElementById('auto-merge-boundary')) === null || _l === void 0 ? void 0 : _l.addEventListener('change', (e) => {
            if (e.target.checked)
                this.triggerBoundaryMerge();
        });
        this.setupBoundaryCanvasEvents();
    }
    setupBoundaryCanvasEvents() {
        const canvas = document.getElementById('boundary-inputs-canvas');
        if (!canvas)
            return;
        canvas.addEventListener('mousedown', this.onBoundaryMouseDown.bind(this));
        canvas.addEventListener('mousemove', this.onBoundaryMouseMove.bind(this));
        canvas.addEventListener('mouseup', this.onBoundaryMouseUp.bind(this));
        canvas.addEventListener('mouseleave', this.onBoundaryMouseLeave.bind(this));
    }
    onBoundaryMouseDown(e) {
        const canvas = e.target;
        const rect = canvas.getBoundingClientRect();
        // Scale from CSS pixel space → canvas buffer pixel space
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const { scale, viewMin, padding, rowHeight } = this.getCanvasMetrics();
        // ── Ctrl+Shift+Click: create single frequency ──
        if (e.ctrlKey && e.shiftKey) {
            e.preventDefault();
            const val = Math.round(viewMin + (mouseX - padding) / scale);
            const autoMerge = document.getElementById('auto-merge-boundary').checked;
            const newBoundary = new boundary_1.ContiguousRange(val, val);
            if (autoMerge && this.boundaryInputs.length > 0) {
                const preSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                const overlaps = this.computeOverlaps(preSegs, val, val);
                const tempGroup = new frequency_group_1.FrequencyGroup();
                this.boundaryInputs.forEach(b => tempGroup.addFrequencyRange(b));
                tempGroup.addFrequencyRange(newBoundary, true);
                this.boundaryInputs = tempGroup.getBoundaries();
                const postSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                this.autoFitBoundaryView();
                this.renderBoundaryView();
                if (overlaps.length > 0) {
                    this.startMergeAnimation('boundary', preSegs, postSegs, overlaps);
                }
            }
            else {
                this.boundaryInputs.push(newBoundary);
                this.autoFitBoundaryView();
                this.renderBoundaryView();
            }
            return;
        }
        // ── Ctrl+Drag: start drawing a new range ──
        if (e.ctrlKey) {
            e.preventDefault();
            const val = Math.round(viewMin + (mouseX - padding) / scale);
            this.isDrawing = true;
            this.drawStartValue = val;
            this.boundaryGhost = { min: val, max: val };
            canvas.style.cursor = 'crosshair';
            this.renderBoundaryView();
            if (this.valueFloat) {
                this.valueFloat.textContent = val.toString();
                this.valueFloat.style.left = `${e.clientX + 16}px`;
                this.valueFloat.style.top = `${e.clientY - 24}px`;
                this.valueFloat.style.display = 'block';
            }
            // ── Document-level tracking: continues past canvas edge ──
            const bc = canvas;
            this._boundaryDrawMove = (ev) => {
                if (!this.isDrawing || this.drawStartValue === null)
                    return;
                const r = bc.getBoundingClientRect();
                const sx = bc.width / r.width;
                const mx = (ev.clientX - r.left) * sx; // allowed to be < 0 or > bc.width
                const { scale: sc, viewMin: vm, padding: pd } = this.getCanvasMetrics();
                const raw = vm + (mx - pd) / sc;
                const snapped = Math.round(raw);
                // Same view-expansion logic as handle dragging
                if (snapped < this.boundaryView.min || snapped > this.boundaryView.max) {
                    const margin = Math.max((this.boundaryView.max - this.boundaryView.min) * 0.1, 5);
                    this.boundaryView = {
                        min: Math.min(this.boundaryView.min, snapped - margin),
                        max: Math.max(this.boundaryView.max, snapped + margin),
                    };
                }
                const lo = Math.min(this.drawStartValue, snapped);
                const hi = Math.max(this.drawStartValue, snapped);
                this.boundaryGhost = { min: lo, max: hi };
                this.renderBoundaryView();
                if (this.valueFloat) {
                    this.valueFloat.textContent = snapped.toString();
                    this.valueFloat.style.left = `${ev.clientX + 16}px`;
                    this.valueFloat.style.top = `${ev.clientY - 24}px`;
                    this.valueFloat.style.display = 'block';
                }
            };
            this._boundaryDrawUp = () => {
                document.removeEventListener('mousemove', this._boundaryDrawMove);
                document.removeEventListener('mouseup', this._boundaryDrawUp);
                this._boundaryDrawMove = null;
                this._boundaryDrawUp = null;
                if (this.valueFloat)
                    this.valueFloat.style.display = 'none';
                if (this.isDrawing && this.boundaryGhost !== null) {
                    const { min, max } = this.boundaryGhost;
                    const autoMerge = document.getElementById('auto-merge-boundary').checked;
                    try {
                        const newBoundary = new boundary_1.ContiguousRange(min, max);
                        if (autoMerge && this.boundaryInputs.length > 0) {
                            const preSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                            const overlaps = this.computeOverlaps(preSegs, min, max);
                            const tempGroup = new frequency_group_1.FrequencyGroup();
                            this.boundaryInputs.forEach(b => tempGroup.addFrequencyRange(b));
                            tempGroup.addFrequencyRange(newBoundary, true);
                            this.boundaryInputs = tempGroup.getBoundaries();
                            const postSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                            if (overlaps.length > 0) {
                                this.startMergeAnimation('boundary', preSegs, postSegs, overlaps);
                            }
                        }
                        else {
                            this.boundaryInputs.push(newBoundary);
                        }
                    }
                    catch { /* ignore degenerate */ }
                }
                this.isDrawing = false;
                this.drawStartValue = null;
                this.boundaryGhost = null;
                bc.style.cursor = 'default';
                this.renderBoundaryView();
            };
            document.addEventListener('mousemove', this._boundaryDrawMove);
            document.addEventListener('mouseup', this._boundaryDrawUp);
            return;
        }
        for (let i = 0; i < this.boundaryInputs.length; i++) {
            const boundary = this.boundaryInputs[i];
            const y = padding + i * rowHeight;
            const startX = padding + (boundary.min() - viewMin) * scale;
            const endX = padding + (boundary.max() - viewMin) * scale;
            // Check if mouse is near a handle
            if (Math.abs(mouseY - y) < 15) { // 15px vertical tolerance
                const handleHit = Math.abs(mouseX - startX) < 10 || Math.abs(mouseX - endX) < 10;
                if (handleHit) {
                    this.isDragging = true;
                    this.draggedIndex = i;
                    this.draggedHandle = Math.abs(mouseX - startX) <= Math.abs(mouseX - endX) ? 'min' : 'max'; // pick closest handle
                    this.selectedBoundaryIndex = i; // Select on drag
                    canvas.style.cursor = 'ew-resize';
                    if (this.valueFloat) {
                        this.valueFloat.textContent = (this.draggedHandle === 'min' ? boundary.min() : boundary.max()).toString();
                        this.valueFloat.style.left = `${e.clientX + 16}px`;
                        this.valueFloat.style.top = `${e.clientY - 24}px`;
                        this.valueFloat.style.display = 'block';
                    }
                    this.renderBoundaryView();
                    return;
                }
                // Check for selection click on the line itself
                if (mouseX >= startX && mouseX <= endX) {
                    this.selectedBoundaryIndex = i;
                    this.renderBoundaryView();
                    return;
                }
            }
        }
        // If no handle or line was clicked, deselect
        this.selectedBoundaryIndex = null;
        this.renderBoundaryView();
    }
    onBoundaryMouseMove(e) {
        const canvas = e.target;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        // ── Draw mode: document handler tracks; just keep cursor correct ──
        if (this.isDrawing) {
            canvas.style.cursor = 'crosshair';
            return;
        }
        if (!this.isDragging) {
            const { scale, viewMin, padding, rowHeight } = this.getCanvasMetrics();
            // Show crosshair hint when Ctrl is held
            if (e.ctrlKey) {
                canvas.style.cursor = 'crosshair';
                return;
            }
            let handleHover = false;
            for (let i = 0; i < this.boundaryInputs.length; i++) {
                const boundary = this.boundaryInputs[i];
                const y = padding + i * rowHeight;
                const startX = padding + (boundary.min() - viewMin) * scale;
                const endX = padding + (boundary.max() - viewMin) * scale;
                if (Math.abs(mouseY - y) < 15) {
                    if (Math.abs(mouseX - startX) < 10 || Math.abs(mouseX - endX) < 10) {
                        handleHover = true;
                        break;
                    }
                }
            }
            canvas.style.cursor = handleHover ? 'pointer' : 'default';
            return; // Don't do anything else if not dragging
        }
        if (this.draggedIndex === null || this.draggedHandle === null)
            return;
        const { scale, viewMin, viewMax, padding } = this.getCanvasMetrics();
        const boundary = this.boundaryInputs[this.draggedIndex];
        // Snap to nearest integer; expand view if dragged beyond current scale
        const rawValue = viewMin + (mouseX - padding) / scale;
        const snappedValue = Math.round(rawValue);
        if (snappedValue < this.boundaryView.min || snappedValue > this.boundaryView.max) {
            const margin = Math.max((this.boundaryView.max - this.boundaryView.min) * 0.1, 5);
            this.boundaryView = {
                min: Math.min(this.boundaryView.min, snappedValue - margin),
                max: Math.max(this.boundaryView.max, snappedValue + margin),
            };
        }
        let { start, stop } = { start: boundary.min(), stop: boundary.max() };
        if (this.draggedHandle === 'min') {
            start = Math.min(snappedValue, stop);
        }
        else {
            stop = Math.max(snappedValue, start);
        }
        try {
            this.boundaryInputs[this.draggedIndex] = new boundary_1.ContiguousRange(start, stop);
            if (this.valueFloat) {
                this.valueFloat.textContent = snappedValue.toString();
                this.valueFloat.style.left = `${e.clientX + 16}px`;
                this.valueFloat.style.top = `${e.clientY - 24}px`;
                this.valueFloat.style.display = 'block';
            }
            this.renderBoundaryView();
        }
        catch (error) {
            // Silently fail if boundary is invalid during drag
        }
    }
    onBoundaryMouseUp(e) {
        // Draw finalization is owned by the document mouseup handler registered at draw start.
        // Only handle handle-drag cleanup here.
        if (this.isDragging) {
            e.target.style.cursor = 'default';
        }
        this.isDragging = false;
        this.draggedIndex = null;
        this.draggedHandle = null;
        if (this.valueFloat)
            this.valueFloat.style.display = 'none';
        if (!this.isDrawing)
            this.renderBoundaryView();
    }
    onBoundaryMouseLeave(e) {
        // Do NOT cancel drawing — document handler continues tracking outside the canvas.
        if (this.isDrawing)
            return;
        this.isDragging = false;
        this.draggedIndex = null;
        this.draggedHandle = null;
        if (this.valueFloat)
            this.valueFloat.style.display = 'none';
        e.target.style.cursor = 'default';
        this.renderBoundaryView();
    }
    triggerBoundaryMerge() {
        if (this.boundaryInputs.length < 2)
            return;
        const preSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
        const tempGroup = new frequency_group_1.FrequencyGroup();
        this.boundaryInputs.forEach(b => tempGroup.addFrequencyRange(b, true));
        this.boundaryInputs = tempGroup.getBoundaries();
        const postSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
        this.autoFitBoundaryView();
        this.renderBoundaryView();
        if (preSegs.length > postSegs.length) {
            const overlaps = this.computeOverlaps(preSegs, preSegs[0].min, preSegs[preSegs.length - 1].max);
            if (overlaps.length > 0)
                this.startMergeAnimation('boundary', preSegs, postSegs, overlaps);
        }
    }
    addBoundary() {
        const minInput = document.getElementById('boundary-min');
        const maxInput = document.getElementById('boundary-max');
        const autoMergeCheckbox = document.getElementById('auto-merge-boundary');
        const min = parseInt(minInput.value, 10);
        const max = parseInt(maxInput.value, 10);
        const autoMerge = autoMergeCheckbox.checked;
        if (!isNaN(min) && !isNaN(max)) {
            const newBoundary = new boundary_1.ContiguousRange(min, max);
            if (autoMerge && this.boundaryInputs.length > 0) {
                const preSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                const overlaps = this.computeOverlaps(preSegs, min, max);
                const tempGroup = new frequency_group_1.FrequencyGroup();
                this.boundaryInputs.forEach(b => tempGroup.addFrequencyRange(b));
                tempGroup.addFrequencyRange(newBoundary, true);
                this.boundaryInputs = tempGroup.getBoundaries();
                const postSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                this.autoFitBoundaryView();
                this.renderBoundaryView();
                if (overlaps.length > 0) {
                    this.startMergeAnimation('boundary', preSegs, postSegs, overlaps);
                }
            }
            else {
                this.boundaryInputs.push(newBoundary);
                this.autoFitBoundaryView();
                this.renderBoundaryView();
            }
        }
    }
    deleteSelectedBoundary() {
        if (this.selectedBoundaryIndex !== null) {
            this.boundaryInputs.splice(this.selectedBoundaryIndex, 1);
            this.selectedBoundaryIndex = null;
            this.renderBoundaryView();
        }
    }
    addSingleFrequency() {
        const freqInput = document.getElementById('single-freq');
        const autoMergeCheckbox = document.getElementById('auto-merge-boundary');
        const freq = parseInt(freqInput.value, 10);
        const autoMerge = autoMergeCheckbox.checked;
        if (!isNaN(freq)) {
            const newBoundary = new boundary_1.ContiguousRange(freq, freq);
            if (autoMerge && this.boundaryInputs.length > 0) {
                const preSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                const overlaps = this.computeOverlaps(preSegs, freq, freq);
                const tempGroup = new frequency_group_1.FrequencyGroup();
                this.boundaryInputs.forEach(b => tempGroup.addFrequencyRange(b));
                tempGroup.addFrequencyRange(newBoundary, true);
                this.boundaryInputs = tempGroup.getBoundaries();
                const postSegs = this.boundaryInputs.map(b => ({ min: b.min(), max: b.max() }));
                this.autoFitBoundaryView();
                this.renderBoundaryView();
                if (overlaps.length > 0) {
                    this.startMergeAnimation('boundary', preSegs, postSegs, overlaps);
                }
            }
            else {
                this.boundaryInputs.push(newBoundary);
                this.autoFitBoundaryView();
                this.renderBoundaryView();
            }
        }
    }
    clearBoundaries() {
        this.boundaryInputs = [];
        this.boundaryResult = null;
        this.autoFitBoundaryView();
        this.renderBoundaryView();
    }
    performBoundaryUnion() {
        const group = new frequency_group_1.FrequencyGroup();
        this.boundaryInputs.forEach(b => group.addFrequencyRange(b, true));
        this.boundaryResult = group;
        this.renderBoundaryView();
    }
    performBoundaryIntersection() {
        if (this.boundaryInputs.length < 2) {
            alert("Intersection requires at least two input boundaries.");
            return;
        }
        let result = new frequency_group_1.FrequencyGroup();
        result.addFrequencyRange(this.boundaryInputs[0], true);
        for (let i = 1; i < this.boundaryInputs.length; i++) {
            const gi = new frequency_group_1.FrequencyGroup();
            gi.addFrequencyRange(this.boundaryInputs[i], true);
            result = frequency_group_1.FrequencyGroup.intersection(result, gi);
        }
        this.boundaryResult = result;
        this.renderBoundaryView();
    }
    boundaryResultToInput() {
        if (this.boundaryResult) {
            this.boundaryInputs.push(...this.boundaryResult.getBoundaries());
            this.boundaryResult = null;
            this.autoFitBoundaryView();
            this.renderBoundaryView();
        }
    }
    renderBoundaryView(animT) {
        var _a;
        const inputsCanvas = document.getElementById('boundary-inputs-canvas');
        const resultCanvas = document.getElementById('boundary-result-canvas');
        const numericResult = document.getElementById('boundary-numeric-result');
        const inputsCtx = inputsCanvas.getContext('2d');
        const resultCtx = resultCanvas.getContext('2d');
        if (!inputsCtx || !resultCtx || !numericResult)
            return;
        // Dynamically adjust canvas heights
        const rowHeight = 40;
        const padding = 50;
        const ghostRow = this.boundaryGhost !== null ? 1 : 0;
        const requiredInputsHeight = padding * 2 + Math.max(1, this.boundaryInputs.length + ghostRow) * rowHeight;
        if (inputsCanvas.height !== requiredInputsHeight) {
            inputsCanvas.height = requiredInputsHeight;
        }
        const resultBoundaries = this.boundaryResult ? this.boundaryResult.getBoundaries() : [];
        const requiredResultHeight = padding * 2 + Math.max(1, resultBoundaries.length) * rowHeight;
        if (resultCanvas.height !== requiredResultHeight) {
            resultCanvas.height = requiredResultHeight;
        }
        inputsCtx.clearRect(0, 0, inputsCanvas.width, inputsCanvas.height);
        resultCtx.clearRect(0, 0, resultCanvas.width, resultCanvas.height);
        const allBoundaries = [...this.boundaryInputs, ...resultBoundaries];
        if (allBoundaries.length === 0) {
            numericResult.textContent = 'Inputs: None';
            return;
        }
        const viewMin = this.boundaryView.min;
        const viewMax = this.boundaryView.max;
        // Draw inputs
        this.drawGrid(inputsCtx, viewMin, viewMax);
        this.drawBoundaries(inputsCtx, this.boundaryInputs, viewMin, viewMax, '#4a90e2', (_a = this.boundaryGhost) !== null && _a !== void 0 ? _a : undefined);
        if (animT !== undefined)
            this.drawMergeOverlay(inputsCtx, viewMin, viewMax, animT);
        // Draw result (same scale as inputs)
        if (this.boundaryResult) {
            this.drawGrid(resultCtx, viewMin, viewMax);
            this.drawBoundaries(resultCtx, resultBoundaries, viewMin, viewMax, '#2ecc71');
        }
        // Render Numeric Result
        let content = `Inputs:\n${this.boundaryInputs.map(b => b.toString()).join('\n')}`;
        if (this.boundaryResult) {
            content += `\n\nResult: ${this.boundaryResult.toString()}`;
        }
        numericResult.innerText = content;
    }
    drawGrid(ctx, viewMin, viewMax) {
        const padding = 50;
        const canvasWidth = ctx.canvas.width - 2 * padding;
        const span = viewMax - viewMin;
        if (span <= 0)
            return;
        const scale = canvasWidth / span;
        ctx.beginPath();
        ctx.strokeStyle = '#333'; // Grid line color
        ctx.lineWidth = 0.5;
        // Determine a reasonable number of grid lines
        const gridCount = 10;
        const interval = Math.ceil(span / gridCount);
        for (let i = 0; i <= gridCount; i++) {
            const val = viewMin + (i * interval);
            const x = padding + (val - viewMin) * scale;
            // Vertical lines
            ctx.moveTo(x, 0);
            ctx.lineTo(x, ctx.canvas.height);
            // Grid labels
            ctx.fillStyle = '#888';
            ctx.fillText(val.toFixed(0), x - 10, 15);
        }
        ctx.stroke();
    }
    drawBoundaries(ctx, boundaries, viewMin, viewMax, color, ghost) {
        const padding = 50;
        const rowHeight = 40;
        const canvasWidth = ctx.canvas.width - 2 * padding;
        const span = viewMax - viewMin;
        const scale = span > 0 ? canvasWidth / span : 1;
        const totalRows = boundaries.length + (ghost !== undefined ? 1 : 0);
        // Draw thin separator lines between rows
        if (totalRows > 1) {
            ctx.save();
            ctx.strokeStyle = 'rgba(160, 160, 160, 0.3)';
            ctx.lineWidth = 0.5;
            for (let i = 0; i < totalRows - 1; i++) {
                const sepY = padding + (i + 0.5) * rowHeight;
                ctx.beginPath();
                ctx.moveTo(0, sepY);
                ctx.lineTo(ctx.canvas.width, sepY);
                ctx.stroke();
            }
            ctx.restore();
        }
        ctx.font = '12px sans-serif';
        ctx.lineWidth = 2;
        boundaries.forEach((boundary, index) => {
            const y = padding + index * rowHeight;
            const startX = padding + (boundary.min() - viewMin) * scale;
            const endX = padding + (boundary.max() - viewMin) * scale;
            const isSelected = index === this.selectedBoundaryIndex;
            const handleColor = isSelected ? '#ff4757' : '#f39c12';
            const lineColor = isSelected ? '#ff6b81' : color;
            ctx.strokeStyle = lineColor;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
            // Draw handles separately so they render correctly
            ctx.fillStyle = handleColor;
            ctx.beginPath();
            ctx.arc(startX, y, 8, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(endX, y, 8, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = '#e8e8e8';
            ctx.fillText(`[${boundary.min()}, ${boundary.max()}]`, startX, y - 12);
        });
        // Draw ghost (drag-create preview) on the next empty row
        if (ghost !== undefined) {
            const y = padding + boundaries.length * rowHeight;
            const startX = padding + (ghost.min - viewMin) * scale;
            const endX = padding + (ghost.max - viewMin) * scale;
            ctx.save();
            ctx.strokeStyle = '#a0d8ff';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 3]);
            ctx.globalAlpha = 0.75;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
            ctx.fillStyle = '#a0d8ff';
            ctx.beginPath();
            ctx.arc(startX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(endX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.setLineDash([]);
            ctx.fillStyle = '#a0d8ff';
            ctx.font = '12px sans-serif';
            ctx.fillText(`[${ghost.min}, ${ghost.max}]`, startX, y - 12);
            ctx.restore();
        }
    }
    //========================= RANGE CALCULATOR =========================//
    setupRangeCalculator() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        (_a = document.getElementById('add-range')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', this.addRange.bind(this));
        (_b = document.getElementById('clear-ranges')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', this.clearRanges.bind(this));
        (_c = document.getElementById('delete-selected-range')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', this.deleteSelectedRange.bind(this));
        (_d = document.getElementById('range-union')) === null || _d === void 0 ? void 0 : _d.addEventListener('click', this.performRangeUnion.bind(this));
        (_e = document.getElementById('range-intersection')) === null || _e === void 0 ? void 0 : _e.addEventListener('click', this.performRangeIntersection.bind(this));
        (_f = document.getElementById('range-subtract')) === null || _f === void 0 ? void 0 : _f.addEventListener('click', this.performRangeSubtraction.bind(this));
        (_g = document.getElementById('result-to-input-range')) === null || _g === void 0 ? void 0 : _g.addEventListener('click', this.rangeResultToInput.bind(this));
        (_h = document.getElementById('range-zoom-in')) === null || _h === void 0 ? void 0 : _h.addEventListener('click', () => this.zoomRange(0.8));
        (_j = document.getElementById('range-zoom-out')) === null || _j === void 0 ? void 0 : _j.addEventListener('click', () => this.zoomRange(1.25));
        (_k = document.getElementById('range-zoom-fit')) === null || _k === void 0 ? void 0 : _k.addEventListener('click', () => { this.autoFitRangeView(); this.renderRangeView(); });
        (_l = document.getElementById('auto-merge-range')) === null || _l === void 0 ? void 0 : _l.addEventListener('change', (e) => {
            if (e.target.checked)
                this.triggerRangeMerge();
        });
        this.setupRangeCanvasEvents();
    }
    setupRangeCanvasEvents() {
        const canvas = document.getElementById('range-inputs-canvas');
        if (!canvas)
            return;
        canvas.addEventListener('mousedown', this.onRangeMouseDown.bind(this));
        canvas.addEventListener('mousemove', this.onRangeMouseMove.bind(this));
        canvas.addEventListener('mouseup', this.onRangeMouseUp.bind(this));
        canvas.addEventListener('mouseleave', this.onRangeMouseLeave.bind(this));
    }
    onRangeMouseDown(e) {
        const canvas = e.target;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const { scale, viewMin, padding, rowHeight } = this.getCanvasMetrics();
        const getStep = () => {
            const s = parseInt(document.getElementById('range-step').value, 10);
            return (!isNaN(s) && s > 0) ? s : 1;
        };
        // ── Ctrl+Shift+Click: create a single-point range ──
        if (e.ctrlKey && e.shiftKey) {
            e.preventDefault();
            const step = getStep();
            const rawVal = viewMin + (mouseX - padding) / scale;
            const val = Math.round(rawVal / step) * step;
            const autoMerge = document.getElementById('auto-merge-range').checked;
            try {
                const range = new range_1.DiscreteRange(val, val, step);
                if (autoMerge) {
                    const preSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
                    const overlaps = this.computeOverlaps(preSegs, val, val);
                    const disjoint = new disjointed_complex_range_1.DisjointedDiscreteRange();
                    for (const r of this.rangeInputs)
                        disjoint.addSubRange(r);
                    const merged = disjoint.addSubRange(range, true);
                    if (!merged) {
                        alert('Incompatible step. Cannot auto-merge.');
                        return;
                    }
                    this.rangeInputs = disjoint.getSubRangeList();
                    const postSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
                    this.autoFitRangeView();
                    this.renderRangeView();
                    if (overlaps.length > 0) {
                        this.startMergeAnimation('range', preSegs, postSegs, overlaps);
                    }
                }
                else {
                    this.rangeInputs.push(range);
                    this.autoFitRangeView();
                    this.renderRangeView();
                }
            }
            catch { /* ignore */ }
            return;
        }
        // ── Ctrl+Drag: start drawing a new range ──
        if (e.ctrlKey) {
            e.preventDefault();
            const step = getStep();
            const rawVal = viewMin + (mouseX - padding) / scale;
            const val = Math.round(rawVal / step) * step;
            this.isDrawing = true;
            this.drawStartValue = val;
            this.rangeGhost = { min: val, max: val };
            canvas.style.cursor = 'crosshair';
            this.renderRangeView();
            if (this.valueFloat) {
                this.valueFloat.textContent = val.toString();
                this.valueFloat.style.left = `${e.clientX + 16}px`;
                this.valueFloat.style.top = `${e.clientY - 24}px`;
                this.valueFloat.style.display = 'block';
            }
            // ── Document-level tracking: continues past canvas edge ──
            const rc = canvas;
            this._rangeDrawMove = (ev) => {
                if (!this.isDrawing || this.drawStartValue === null)
                    return;
                const r = rc.getBoundingClientRect();
                const sx = rc.width / r.width;
                const mx = (ev.clientX - r.left) * sx; // allowed to be < 0 or > rc.width
                const { scale: sc, viewMin: vm, padding: pd } = this.getCanvasMetrics();
                const raw = vm + (mx - pd) / sc;
                const st = getStep();
                const snapped = Math.round(raw / st) * st;
                // Same view-expansion logic as handle dragging
                if (snapped < this.rangeView.min || snapped > this.rangeView.max) {
                    const margin = Math.max((this.rangeView.max - this.rangeView.min) * 0.1, st);
                    this.rangeView = {
                        min: Math.min(this.rangeView.min, snapped - margin),
                        max: Math.max(this.rangeView.max, snapped + margin),
                    };
                }
                const lo = Math.min(this.drawStartValue, snapped);
                const hi = Math.max(this.drawStartValue, snapped);
                this.rangeGhost = { min: lo, max: hi };
                this.renderRangeView();
                if (this.valueFloat) {
                    this.valueFloat.textContent = snapped.toString();
                    this.valueFloat.style.left = `${ev.clientX + 16}px`;
                    this.valueFloat.style.top = `${ev.clientY - 24}px`;
                    this.valueFloat.style.display = 'block';
                }
            };
            this._rangeDrawUp = () => {
                document.removeEventListener('mousemove', this._rangeDrawMove);
                document.removeEventListener('mouseup', this._rangeDrawUp);
                this._rangeDrawMove = null;
                this._rangeDrawUp = null;
                if (this.valueFloat)
                    this.valueFloat.style.display = 'none';
                if (this.isDrawing && this.rangeGhost !== null) {
                    const { min, max } = this.rangeGhost;
                    const st = getStep();
                    const autoMerge = document.getElementById('auto-merge-range').checked;
                    try {
                        const range = new range_1.DiscreteRange(min, max, st);
                        if (autoMerge) {
                            const preSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
                            const overlaps = this.computeOverlaps(preSegs, min, max);
                            const disjoint = new disjointed_complex_range_1.DisjointedDiscreteRange();
                            for (const r of this.rangeInputs)
                                disjoint.addSubRange(r);
                            const merged = disjoint.addSubRange(range, true);
                            if (!merged) {
                                alert('Incompatible step. Cannot auto-merge.');
                            }
                            else {
                                this.rangeInputs = disjoint.getSubRangeList();
                                const postSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
                                if (overlaps.length > 0) {
                                    this.startMergeAnimation('range', preSegs, postSegs, overlaps);
                                }
                            }
                        }
                        else {
                            this.rangeInputs.push(range);
                        }
                    }
                    catch { /* ignore degenerate */ }
                }
                this.isDrawing = false;
                this.drawStartValue = null;
                this.rangeGhost = null;
                rc.style.cursor = 'default';
                this.renderRangeView();
            };
            document.addEventListener('mousemove', this._rangeDrawMove);
            document.addEventListener('mouseup', this._rangeDrawUp);
            return;
        }
        for (let i = 0; i < this.rangeInputs.length; i++) {
            const range = this.rangeInputs[i];
            const y = padding + i * rowHeight;
            const startX = padding + (range.first() - viewMin) * scale;
            const endX = padding + (range.last() - viewMin) * scale;
            if (Math.abs(mouseY - y) < 15) {
                const handleHit = Math.abs(mouseX - startX) < 10 || Math.abs(mouseX - endX) < 10;
                if (handleHit) {
                    this.isDragging = true;
                    this.draggedIndex = i;
                    this.draggedHandle = Math.abs(mouseX - startX) <= Math.abs(mouseX - endX) ? 'min' : 'max'; // pick closest handle
                    this.selectedRangeIndex = i;
                    canvas.style.cursor = 'ew-resize';
                    if (this.valueFloat) {
                        this.valueFloat.textContent = (this.draggedHandle === 'min' ? range.first() : range.last()).toString();
                        this.valueFloat.style.left = `${e.clientX + 16}px`;
                        this.valueFloat.style.top = `${e.clientY - 24}px`;
                        this.valueFloat.style.display = 'block';
                    }
                    this.renderRangeView();
                    return;
                }
                if (mouseX >= startX && mouseX <= endX) {
                    this.selectedRangeIndex = i;
                    this.renderRangeView();
                    return;
                }
            }
        }
        this.selectedRangeIndex = null;
        this.renderRangeView();
    }
    onRangeMouseMove(e) {
        const canvas = e.target;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const getStep = () => {
            const s = parseInt(document.getElementById('range-step').value, 10);
            return (!isNaN(s) && s > 0) ? s : 1;
        };
        // ── Draw mode: document handler tracks; just keep cursor correct ──
        if (this.isDrawing) {
            canvas.style.cursor = 'crosshair';
            return;
        }
        if (!this.isDragging) {
            const { scale, viewMin, padding, rowHeight } = this.getCanvasMetrics();
            if (e.ctrlKey) {
                canvas.style.cursor = 'crosshair';
                return;
            }
            let handleHover = false;
            for (let i = 0; i < this.rangeInputs.length; i++) {
                const range = this.rangeInputs[i];
                const y = padding + i * rowHeight;
                const startX = padding + (range.first() - viewMin) * scale;
                const endX = padding + (range.last() - viewMin) * scale;
                if (Math.abs(mouseY - y) < 15) {
                    if (Math.abs(mouseX - startX) < 10 || Math.abs(mouseX - endX) < 10) {
                        handleHover = true;
                        break;
                    }
                }
            }
            canvas.style.cursor = handleHover ? 'pointer' : 'default';
            return; // Don't do anything else if not dragging
        }
        if (this.draggedIndex === null || this.draggedHandle === null)
            return;
        const { scale, viewMin, viewMax, padding } = this.getCanvasMetrics();
        const range = this.rangeInputs[this.draggedIndex];
        const step = range.getStep();
        // Snap to nearest step multiple; expand view if dragged beyond current scale
        const rawValue = viewMin + (mouseX - padding) / scale;
        const snappedValue = Math.round(rawValue / step) * step;
        if (snappedValue < this.rangeView.min || snappedValue > this.rangeView.max) {
            const margin = Math.max((this.rangeView.max - this.rangeView.min) * 0.1, step);
            this.rangeView = {
                min: Math.min(this.rangeView.min, snappedValue - margin),
                max: Math.max(this.rangeView.max, snappedValue + margin),
            };
        }
        let { start, stop } = { start: range.first(), stop: range.last() };
        if (this.draggedHandle === 'min') {
            start = Math.min(snappedValue, stop);
        }
        else {
            stop = Math.max(snappedValue, start);
        }
        if ((stop - start) % step === 0) {
            try {
                this.rangeInputs[this.draggedIndex] = new range_1.DiscreteRange(start, stop, step);
                if (this.valueFloat) {
                    this.valueFloat.textContent = snappedValue.toString();
                    this.valueFloat.style.left = `${e.clientX + 16}px`;
                    this.valueFloat.style.top = `${e.clientY - 24}px`;
                    this.valueFloat.style.display = 'block';
                }
                this.renderRangeView();
            }
            catch (error) {
                // Silently fail if range is invalid during drag
            }
        }
    }
    onRangeMouseUp(e) {
        // Draw finalization is owned by the document mouseup handler registered at draw start.
        if (this.isDragging) {
            e.target.style.cursor = 'default';
        }
        this.isDragging = false;
        this.draggedIndex = null;
        this.draggedHandle = null;
        if (this.valueFloat)
            this.valueFloat.style.display = 'none';
        if (!this.isDrawing)
            this.renderRangeView();
    }
    onRangeMouseLeave(e) {
        // Do NOT cancel drawing — document handler continues tracking outside the canvas.
        if (this.isDrawing)
            return;
        this.isDragging = false;
        this.draggedIndex = null;
        this.draggedHandle = null;
        if (this.valueFloat)
            this.valueFloat.style.display = 'none';
        e.target.style.cursor = 'default';
        this.renderRangeView();
    }
    deleteSelectedRange() {
        if (this.selectedRangeIndex !== null) {
            this.rangeInputs.splice(this.selectedRangeIndex, 1);
            this.selectedRangeIndex = null;
            this.renderRangeView();
        }
    }
    triggerRangeMerge() {
        if (this.rangeInputs.length < 2)
            return;
        const preSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
        const disjoint = new disjointed_complex_range_1.DisjointedDiscreteRange();
        for (const r of this.rangeInputs)
            disjoint.addSubRange(r);
        // Try merging each range into the collection; incompatible steps are skipped silently
        const merged = new disjointed_complex_range_1.DisjointedDiscreteRange();
        for (const r of this.rangeInputs)
            merged.addSubRange(r, true);
        if (merged.getSubRangeList().length >= this.rangeInputs.length)
            return; // nothing merged
        const postSegs = merged.getSubRangeList().map(r => ({ min: r.first(), max: r.last() }));
        this.rangeInputs = merged.getSubRangeList();
        this.autoFitRangeView();
        this.renderRangeView();
        const overlaps = this.computeOverlaps(preSegs, preSegs[0].min, preSegs[preSegs.length - 1].max);
        if (overlaps.length > 0)
            this.startMergeAnimation('range', preSegs, postSegs, overlaps);
    }
    addRange() {
        const startInput = document.getElementById('range-start');
        const stopInput = document.getElementById('range-stop');
        const stepInput = document.getElementById('range-step');
        const autoMergeCheckbox = document.getElementById('auto-merge-range');
        const start = parseInt(startInput.value, 10);
        const stop = parseInt(stopInput.value, 10);
        const step = parseInt(stepInput.value, 10);
        const autoMerge = autoMergeCheckbox.checked;
        if (!isNaN(start) && !isNaN(stop) && !isNaN(step) && step > 0) {
            try {
                const range = new range_1.DiscreteRange(start, stop, step);
                if (autoMerge) {
                    const preSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
                    const overlaps = this.computeOverlaps(preSegs, start, stop);
                    const disjoint = new disjointed_complex_range_1.DisjointedDiscreteRange();
                    for (const r of this.rangeInputs) {
                        disjoint.addSubRange(r);
                    }
                    const merged = disjoint.addSubRange(range, true);
                    if (!merged) {
                        alert('Range is incompatible with existing ranges (misaligned step). Cannot auto-merge.');
                        return;
                    }
                    this.rangeInputs = disjoint.getSubRangeList();
                    const postSegs = this.rangeInputs.map(r => ({ min: r.first(), max: r.last() }));
                    this.autoFitRangeView();
                    this.renderRangeView();
                    if (overlaps.length > 0) {
                        this.startMergeAnimation('range', preSegs, postSegs, overlaps);
                    }
                }
                else {
                    this.rangeInputs.push(range);
                    this.autoFitRangeView();
                    this.renderRangeView();
                }
            }
            catch (e) {
                alert(e.message);
            }
        }
    }
    clearRanges() {
        this.rangeInputs = [];
        this.rangeResult = null;
        this.autoFitRangeView();
        this.renderRangeView();
    }
    performRangeUnion() {
        try {
            this.rangeResult = disjointed_complex_range_1.DisjointedDiscreteRange.union(this.rangeInputs);
        }
        catch (e) {
            alert(e.message);
            return;
        }
        this.renderRangeView();
    }
    performRangeIntersection() {
        if (this.rangeInputs.length < 2) {
            alert("Intersection requires at least two input ranges.");
            return;
        }
        // This is a simplified intersection. A full implementation is complex.
        // We'll find the intersection of all ranges with the first.
        let intersection = this.rangeInputs[0];
        for (let i = 1; i < this.rangeInputs.length; i++) {
            intersection = intersection.intersection(this.rangeInputs[i]);
        }
        const result = new disjointed_complex_range_1.DisjointedDiscreteRange();
        if (!intersection.isEmpty()) {
            result.addSubRange(intersection);
        }
        this.rangeResult = result;
        this.renderRangeView();
    }
    performRangeSubtraction() {
        if (this.rangeInputs.length < 2) {
            alert("Subtraction requires at least two ranges (minuend and subtrahend(s)).");
            return;
        }
        const minuend = new disjointed_complex_range_1.DisjointedDiscreteRange(this.rangeInputs[0]);
        for (let i = 1; i < this.rangeInputs.length; i++) {
            minuend.subtractRange(this.rangeInputs[i]);
        }
        this.rangeResult = minuend;
        this.renderRangeView();
    }
    rangeResultToInput() {
        if (this.rangeResult) {
            this.rangeInputs.push(...this.rangeResult.getSubRangeList());
            this.rangeResult = null;
            this.autoFitRangeView();
            this.renderRangeView();
        }
    }
    renderRangeView(animT) {
        var _a;
        const inputsCanvas = document.getElementById('range-inputs-canvas');
        const resultCanvas = document.getElementById('range-result-canvas');
        const numericResult = document.getElementById('range-numeric-result');
        const inputsCtx = inputsCanvas.getContext('2d');
        const resultCtx = resultCanvas.getContext('2d');
        if (!inputsCtx || !resultCtx || !numericResult)
            return;
        // Dynamically adjust canvas heights
        const rowHeight = 40;
        const padding = 50;
        const rangeGhostRow = this.rangeGhost !== null ? 1 : 0;
        const requiredInputsHeight = padding * 2 + Math.max(1, this.rangeInputs.length + rangeGhostRow) * rowHeight;
        if (inputsCanvas.height !== requiredInputsHeight) {
            inputsCanvas.height = requiredInputsHeight;
        }
        const resultRanges = this.rangeResult ? this.rangeResult.getSubRangeList() : [];
        const requiredResultHeight = padding * 2 + Math.max(1, resultRanges.length) * rowHeight;
        if (resultCanvas.height !== requiredResultHeight) {
            resultCanvas.height = requiredResultHeight;
        }
        inputsCtx.clearRect(0, 0, inputsCanvas.width, inputsCanvas.height);
        resultCtx.clearRect(0, 0, resultCanvas.width, resultCanvas.height);
        const allRanges = [...this.rangeInputs, ...resultRanges];
        if (allRanges.length === 0) {
            numericResult.textContent = 'Inputs: None';
            return;
        }
        const viewMin = this.rangeView.min;
        const viewMax = this.rangeView.max;
        // Draw inputs
        this.drawGrid(inputsCtx, viewMin, viewMax);
        this.drawRanges(inputsCtx, this.rangeInputs, viewMin, viewMax, '#4a90e2', (_a = this.rangeGhost) !== null && _a !== void 0 ? _a : undefined);
        if (animT !== undefined)
            this.drawMergeOverlay(inputsCtx, viewMin, viewMax, animT);
        // Draw result (same scale as inputs)
        if (this.rangeResult) {
            this.drawGrid(resultCtx, viewMin, viewMax);
            this.drawRanges(resultCtx, resultRanges, viewMin, viewMax, '#2ecc71');
        }
        // Render Numeric Result
        let content = `Inputs:\n${this.rangeInputs.map(r => r.toString()).join('\n')}`;
        if (this.rangeResult) {
            content += `\n\nResult: ${this.rangeResult.getSubRangeList().map(r => r.toString()).join(', ')}`;
        }
        numericResult.innerText = content;
    }
    drawRanges(ctx, ranges, viewMin, viewMax, color, ghost) {
        const padding = 50;
        const rowHeight = 40;
        const canvasWidth = ctx.canvas.width - 2 * padding;
        const span = viewMax - viewMin;
        const scale = span > 0 ? canvasWidth / span : 1;
        const totalRows = ranges.length + (ghost !== undefined ? 1 : 0);
        // Draw thin separator lines between rows
        if (totalRows > 1) {
            ctx.save();
            ctx.strokeStyle = 'rgba(160, 160, 160, 0.3)';
            ctx.lineWidth = 0.5;
            for (let i = 0; i < totalRows - 1; i++) {
                const sepY = padding + (i + 0.5) * rowHeight;
                ctx.beginPath();
                ctx.moveTo(0, sepY);
                ctx.lineTo(ctx.canvas.width, sepY);
                ctx.stroke();
            }
            ctx.restore();
        }
        ctx.font = '12px sans-serif';
        ctx.lineWidth = 2;
        ranges.forEach((range, index) => {
            const y = padding + index * rowHeight;
            const startX = padding + (range.first() - viewMin) * scale;
            const endX = padding + (range.last() - viewMin) * scale;
            const isSelected = index === this.selectedRangeIndex;
            const handleColor = isSelected ? '#ff4757' : '#f39c12';
            const lineColor = isSelected ? '#ff6b81' : color;
            ctx.strokeStyle = lineColor;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
            // Draw handles separately so they render correctly
            ctx.fillStyle = handleColor;
            ctx.beginPath();
            ctx.arc(startX, y, 8, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(endX, y, 8, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = '#e8e8e8';
            ctx.fillText(`[${range.first()}, ${range.last()}] step: ${range.getStep()}`, startX, y - 12);
        });
        // Draw ghost (drag-create preview) on the next empty row
        if (ghost !== undefined) {
            const stepEl = document.getElementById('range-step');
            const step = parseInt(stepEl === null || stepEl === void 0 ? void 0 : stepEl.value, 10) || 1;
            const y = padding + ranges.length * rowHeight;
            const startX = padding + (ghost.min - viewMin) * scale;
            const endX = padding + (ghost.max - viewMin) * scale;
            ctx.save();
            ctx.strokeStyle = '#a0d8ff';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 3]);
            ctx.globalAlpha = 0.75;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
            ctx.fillStyle = '#a0d8ff';
            ctx.beginPath();
            ctx.arc(startX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(endX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.setLineDash([]);
            ctx.fillStyle = '#a0d8ff';
            ctx.font = '12px sans-serif';
            ctx.fillText(`[${ghost.min}, ${ghost.max}] step: ${step}`, startX, y - 12);
            ctx.restore();
        }
    }
    getCanvasMetrics() {
        const padding = 50;
        const rowHeight = 40;
        const canvas = document.getElementById(this.currentMode === 'boundary' ? 'boundary-inputs-canvas' : 'range-inputs-canvas');
        const canvasWidth = canvas.width - 2 * padding;
        const view = this.currentMode === 'boundary' ? this.boundaryView : this.rangeView;
        const span = view.max - view.min;
        const scale = span > 0 ? canvasWidth / span : 1;
        return { scale, viewMin: view.min, viewMax: view.max, padding, rowHeight };
    }
    autoFitBoundaryView() {
        const all = [...this.boundaryInputs, ...(this.boundaryResult ? this.boundaryResult.getBoundaries() : [])];
        if (all.length === 0) {
            this.boundaryView = { min: 0, max: 100 };
            return;
        }
        const minVal = Math.min(...all.map(b => b.min()));
        const maxVal = Math.max(...all.map(b => b.max()));
        const span = maxVal - minVal || 10;
        const margin = Math.max(span * 0.1, 1);
        this.boundaryView = { min: minVal - margin, max: maxVal + margin };
    }
    autoFitRangeView() {
        const all = [...this.rangeInputs, ...(this.rangeResult ? this.rangeResult.getSubRangeList() : [])];
        if (all.length === 0) {
            this.rangeView = { min: 0, max: 100 };
            return;
        }
        const minVal = Math.min(...all.map(r => r.first()));
        const maxVal = Math.max(...all.map(r => r.last()));
        const span = maxVal - minVal || 10;
        const margin = Math.max(span * 0.1, 1);
        this.rangeView = { min: minVal - margin, max: maxVal + margin };
    }
    // ─── Merge animation helpers ──────────────────────────────────────────────
    /**
     * Compute overlap regions between the incoming range [newMin,newMax] and all
     * existing segments. Returns only genuine overlaps (intersection length > 0).
     */
    computeOverlaps(existingSegs, newMin, newMax) {
        const overlaps = [];
        for (const seg of existingSegs) {
            const lo = Math.max(seg.min, newMin);
            const hi = Math.min(seg.max, newMax);
            if (lo <= hi)
                overlaps.push({ min: lo, max: hi });
        }
        return overlaps;
    }
    /**
     * Launch a merge animation. Commits the merge to data first, then animates
     * the merged segments transitioning from red → normal blue over 1 second.
     */
    startMergeAnimation(mode, preSegments, postSegments, overlaps) {
        // Cancel any running animation
        if (this.mergeAnim)
            cancelAnimationFrame(this.mergeAnim.rafHandle);
        const anim = {
            preSegments, postSegments, overlaps,
            startTime: performance.now(),
            duration: 1000,
            mode,
            rafHandle: 0,
        };
        this.mergeAnim = anim;
        const tick = (now) => {
            const t = Math.min((now - anim.startTime) / anim.duration, 1);
            if (mode === 'boundary')
                this.renderBoundaryView(t);
            else
                this.renderRangeView(t);
            if (t < 1) {
                anim.rafHandle = requestAnimationFrame(tick);
            }
            else {
                this.mergeAnim = null;
                if (mode === 'boundary')
                    this.renderBoundaryView();
                else
                    this.renderRangeView();
            }
        };
        anim.rafHandle = requestAnimationFrame(tick);
    }
    /**
     * Overdraw the merged segments with a color lerped from red → normal blue (#4a90e2).
     * t=0: red, t=1: blue. Called on top of the already-drawn normal canvas.
     */
    drawMergeOverlay(ctx, viewMin, viewMax, t) {
        if (!this.mergeAnim)
            return;
        const { postSegments, overlaps } = this.mergeAnim;
        const padding = 50;
        const rowHeight = 40;
        const canvasWidth = ctx.canvas.width - 2 * padding;
        const span = viewMax - viewMin;
        const scale = span > 0 ? canvasWidth / span : 1;
        const toX = (v) => padding + (v - viewMin) * scale;
        // Lerp: bright orange (255,120,0) → normal blue (74,144,226)
        const r = Math.round(255 + (74 - 255) * t);
        const g = Math.round(120 + (144 - 120) * t);
        const b = Math.round(0 + (226 - 0) * t);
        const color = `rgb(${r},${g},${b})`;
        ctx.save();
        for (const ov of overlaps) {
            // Find the post-segment row that contains this overlap zone
            const rowIdx = postSegments.findIndex(ps => ps.min <= ov.min && ps.max >= ov.max);
            if (rowIdx === -1)
                continue;
            const y = padding + rowIdx * rowHeight;
            const x1 = toX(ov.min);
            const x2 = toX(ov.max);
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(x1, y);
            ctx.lineTo(x2, y);
            ctx.stroke();
        }
        ctx.restore();
    }
    zoomBoundary(factor) {
        const center = (this.boundaryView.min + this.boundaryView.max) / 2;
        const halfSpan = (this.boundaryView.max - this.boundaryView.min) / 2 * factor;
        this.boundaryView = { min: center - halfSpan, max: center + halfSpan };
        this.renderBoundaryView();
    }
    zoomRange(factor) {
        const center = (this.rangeView.min + this.rangeView.max) / 2;
        const halfSpan = (this.rangeView.max - this.rangeView.min) / 2 * factor;
        this.rangeView = { min: center - halfSpan, max: center + halfSpan };
        this.renderRangeView();
    }
}
class FreqGroupManager {
    constructor() {
        // Floating value display element
        this.fgValueFloat = null;
        this.groups = [];
        this.activeIndex = null; // editing target (row click)
        this.checkedIndices = new Set(); // visualization (checkboxes)
        this.view = { min: 0, max: 100 };
        this.nameCounter = 1;
        // Drag-to-edit state for group canvases
        this.isDragging = false;
        this.dragGroupIdx = null;
        this.dragRowType = null;
        this.dragHandle = null;
        this.dragCurrentMin = null;
        this.dragCurrentMax = null;
        this.canvasMap = new Map();
        // Ctrl+drag draw-create state for group canvases
        this.fgIsDrawing = false;
        this.fgDrawGroupIdx = null;
        this.fgDrawStartValue = null;
        this.fgGhost = null;
        // Document-level handlers stored so they can be removed (draw mode tracks beyond canvas edge)
        this._fgDrawMove = null;
        this._fgDrawUp = null;
        // ── Merge animation state (FreqGroupManager) ──────────────────────────────
        this.fgMergeAnim = null;
        this.setupEvents();
        // Create floating value display for group canvas
        this.fgValueFloat = document.createElement('div');
        this.fgValueFloat.className = 'fg-value-float';
        this.fgValueFloat.style.position = 'fixed';
        this.fgValueFloat.style.pointerEvents = 'none';
        this.fgValueFloat.style.display = 'none';
        this.fgValueFloat.style.zIndex = '1000';
        document.body.appendChild(this.fgValueFloat);
    }
    setupEvents() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        (_a = document.getElementById('fg-create-group')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => this.createGroup());
        (_b = document.getElementById('fg-clone-group')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => this.cloneGroup());
        (_c = document.getElementById('fg-delete-group')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', () => this.deleteGroup());
        (_d = document.getElementById('fg-add-range')) === null || _d === void 0 ? void 0 : _d.addEventListener('click', () => this.addRange());
        (_e = document.getElementById('fg-add-single')) === null || _e === void 0 ? void 0 : _e.addEventListener('click', () => this.addSingle());
        (_f = document.getElementById('fg-remove-range')) === null || _f === void 0 ? void 0 : _f.addEventListener('click', () => this.removeRange());
        (_g = document.getElementById('fg-remove-single')) === null || _g === void 0 ? void 0 : _g.addEventListener('click', () => this.removeSingle());
        (_h = document.getElementById('fg-merge-group')) === null || _h === void 0 ? void 0 : _h.addEventListener('click', () => this.mergeGroup());
        (_j = document.getElementById('fg-clear-group')) === null || _j === void 0 ? void 0 : _j.addEventListener('click', () => this.clearGroup());
        (_k = document.getElementById('fg-union-groups')) === null || _k === void 0 ? void 0 : _k.addEventListener('click', () => this.unionGroups());
        (_l = document.getElementById('fg-intersect-groups')) === null || _l === void 0 ? void 0 : _l.addEventListener('click', () => this.intersectGroups());
        (_m = document.getElementById('fg-check-contains')) === null || _m === void 0 ? void 0 : _m.addEventListener('click', () => this.checkContains());
        (_o = document.getElementById('fg-zoom-in')) === null || _o === void 0 ? void 0 : _o.addEventListener('click', () => this.zoom(0.8));
        (_p = document.getElementById('fg-zoom-out')) === null || _p === void 0 ? void 0 : _p.addEventListener('click', () => this.zoom(1.25));
        (_q = document.getElementById('fg-zoom-fit')) === null || _q === void 0 ? void 0 : _q.addEventListener('click', () => { this.autoFit(); this.render(); });
    }
    nextName() {
        return `Group ${this.nameCounter++}`;
    }
    createGroup(sourceGroup, suggestedName) {
        const nameInput = document.getElementById('fg-new-name');
        const name = suggestedName !== null && suggestedName !== void 0 ? suggestedName : (nameInput.value.trim() || this.nextName());
        nameInput.value = '';
        const entry = { name, group: sourceGroup ? new frequency_group_1.FrequencyGroup(sourceGroup) : new frequency_group_1.FrequencyGroup(), autoMerge: false };
        this.groups.push(entry);
        const newIdx = this.groups.length - 1;
        this.activeIndex = newIdx;
        this.checkedIndices.add(newIdx);
        this.autoFit();
        this.render();
    }
    cloneGroup() {
        if (this.activeIndex === null)
            return;
        const src = this.groups[this.activeIndex];
        this.createGroup(src.group, `${src.name} (copy)`);
    }
    deleteGroup() {
        if (this.activeIndex === null)
            return;
        const deletedIdx = this.activeIndex;
        this.groups.splice(deletedIdx, 1);
        // Rebuild checkedIndices adjusting for the removed index
        const newChecked = new Set();
        this.checkedIndices.forEach(i => {
            if (i < deletedIdx)
                newChecked.add(i);
            else if (i > deletedIdx)
                newChecked.add(i - 1);
        });
        this.checkedIndices = newChecked;
        this.activeIndex = this.groups.length === 0 ? null : Math.min(deletedIdx, this.groups.length - 1);
        this.autoFit();
        this.render();
    }
    activeGroup() {
        return this.activeIndex !== null ? this.groups[this.activeIndex].group : null;
    }
    sortedCheckedIndices() {
        return [...this.checkedIndices].sort((a, b) => a - b);
    }
    addRange() {
        const g = this.activeGroup();
        if (!g) {
            alert('Click a group row to select it for editing.');
            return;
        }
        const min = parseInt(document.getElementById('fg-range-min').value, 10);
        const max = parseInt(document.getElementById('fg-range-max').value, 10);
        const autoMerge = this.activeIndex !== null && this.groups[this.activeIndex].autoMerge;
        if (isNaN(min) || isNaN(max))
            return;
        if (autoMerge) {
            const preSingles = g.getSingleFrequencies();
            const preSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
            const overlaps = this.computeFgOverlaps(preSegs, min, max);
            g.addFrequencyRange(new boundary_1.ContiguousRange(min, max), autoMerge);
            const postSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
            this.autoFit();
            this.render();
            if ((overlaps.length > 0 || preSingles.length > 0) && this.activeIndex !== null) {
                this.startFgMergeAnimation(this.activeIndex, preSegs, postSegs, overlaps, preSingles);
            }
        }
        else {
            g.addFrequencyRange(new boundary_1.ContiguousRange(min, max), false);
            this.autoFit();
            this.render();
        }
    }
    addSingle() {
        const g = this.activeGroup();
        if (!g) {
            alert('Click a group row to select it for editing.');
            return;
        }
        const val = parseInt(document.getElementById('fg-single-val').value, 10);
        const autoMerge = this.activeIndex !== null && this.groups[this.activeIndex].autoMerge;
        if (isNaN(val))
            return;
        if (autoMerge) {
            // Capture all singles (existing + new) so the animation can show them being absorbed
            const preSingles = [...g.getSingleFrequencies(), val];
            const preSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
            const overlaps = this.computeFgOverlaps(preSegs, val, val);
            g.addSingleFrequency(val, autoMerge);
            const postSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
            this.autoFit();
            this.render();
            if ((overlaps.length > 0 || preSingles.length > 0) && this.activeIndex !== null) {
                this.startFgMergeAnimation(this.activeIndex, preSegs, postSegs, overlaps, preSingles);
            }
        }
        else {
            g.addSingleFrequency(val, false);
            this.autoFit();
            this.render();
        }
    }
    removeRange() {
        const g = this.activeGroup();
        if (!g)
            return;
        const min = parseInt(document.getElementById('fg-remove-min').value, 10);
        const max = parseInt(document.getElementById('fg-remove-max').value, 10);
        const strict = document.getElementById('fg-remove-strict').checked;
        if (isNaN(min) || isNaN(max))
            return;
        g.removeFrequencyRange(new boundary_1.ContiguousRange(min, max), strict);
        this.autoFit();
        this.render();
    }
    removeSingle() {
        const g = this.activeGroup();
        if (!g)
            return;
        const val = parseInt(document.getElementById('fg-remove-single-val').value, 10);
        const strict = document.getElementById('fg-remove-strict').checked;
        if (isNaN(val))
            return;
        g.removeSingleFrequency(val, strict);
        this.autoFit();
        this.render();
    }
    mergeGroup() {
        const g = this.activeGroup();
        if (!g)
            return;
        g.merge();
        this.render();
    }
    /** Called when the auto-merge checkbox transitions to checked.
     *  Merges all ranges and absorbs all singles into ranges. */
    triggerAutoMerge() {
        var _a, _b, _c, _d;
        const g = this.activeGroup();
        if (!g)
            return;
        const preSingles = g.getSingleFrequencies();
        const preSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
        g.merge();
        const postSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
        this.autoFit();
        this.render();
        if (this.activeIndex !== null && (preSegs.length > postSegs.length || preSingles.length > 0)) {
            const overlaps = preSegs.length > 1
                ? this.computeFgOverlaps(preSegs, (_b = (_a = preSegs[0]) === null || _a === void 0 ? void 0 : _a.min) !== null && _b !== void 0 ? _b : 0, (_d = (_c = preSegs[preSegs.length - 1]) === null || _c === void 0 ? void 0 : _c.max) !== null && _d !== void 0 ? _d : 0)
                : [];
            this.startFgMergeAnimation(this.activeIndex, preSegs, postSegs, overlaps, preSingles);
        }
    }
    clearGroup() {
        const g = this.activeGroup();
        if (!g)
            return;
        g.clear();
        this.autoFit();
        this.render();
    }
    unionGroups() {
        const checked = this.sortedCheckedIndices();
        if (checked.length < 2) {
            alert('Check at least two groups to perform Union.');
            return;
        }
        const e1 = this.groups[checked[0]];
        const e2 = this.groups[checked[1]];
        this.createGroup(frequency_group_1.FrequencyGroup.union(e1.group, e2.group), `${e1.name} ∪ ${e2.name}`);
    }
    intersectGroups() {
        const checked = this.sortedCheckedIndices();
        if (checked.length < 2) {
            alert('Check at least two groups to perform Intersection.');
            return;
        }
        const e1 = this.groups[checked[0]];
        const e2 = this.groups[checked[1]];
        this.createGroup(frequency_group_1.FrequencyGroup.intersection(e1.group, e2.group), `${e1.name} ∩ ${e2.name}`);
    }
    checkContains() {
        const g = this.activeGroup();
        const resultEl = document.getElementById('fg-contains-result');
        if (!g) {
            resultEl.textContent = 'No group selected.';
            return;
        }
        const val = parseInt(document.getElementById('fg-contains-val').value, 10);
        if (isNaN(val)) {
            resultEl.textContent = 'Invalid frequency.';
            return;
        }
        const loose = g.contains(val, false);
        const strict = g.contains(val, true);
        resultEl.textContent = `${val}: loose=${loose}, strict=${strict}`;
        resultEl.style.color = loose ? '#2ecc71' : '#e74c3c';
    }
    zoom(factor) {
        const center = (this.view.min + this.view.max) / 2;
        const halfSpan = (this.view.max - this.view.min) / 2 * factor;
        this.view = { min: center - halfSpan, max: center + halfSpan };
        this.render();
    }
    autoFit() {
        // Fit view across all checked groups; fall back to active group
        const targets = this.sortedCheckedIndices()
            .map(i => this.groups[i].group)
            .filter(g => !g.isEmpty());
        const fallback = this.activeGroup();
        const all = targets.length > 0 ? targets
            : (fallback && !fallback.isEmpty() ? [fallback] : []);
        if (all.length === 0) {
            this.view = { min: 0, max: 100 };
            return;
        }
        const mins = all.map(g => g.min()).filter(r => r.success).map(r => r.value);
        const maxs = all.map(g => g.max()).filter(r => r.success).map(r => r.value);
        if (mins.length === 0) {
            this.view = { min: 0, max: 100 };
            return;
        }
        const minVal = Math.min(...mins);
        const maxVal = Math.max(...maxs);
        const span = maxVal - minVal || 10;
        const margin = Math.max(span * 0.1, 1);
        this.view = { min: minVal - margin, max: maxVal + margin };
    }
    render() {
        this.renderGroupList();
        this.renderAllCanvases();
    }
    renderGroupList() {
        const listEl = document.getElementById('fg-group-list');
        listEl.innerHTML = '';
        const editingNameEl = document.getElementById('fg-editing-name');
        this.groups.forEach((entry, idx) => {
            const item = document.createElement('div');
            item.className = 'fg-group-item';
            if (idx === this.activeIndex)
                item.classList.add('selected-primary');
            // Checkbox for multi-visualization selection
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.className = 'fg-group-cb';
            cb.checked = this.checkedIndices.has(idx);
            cb.title = 'Check to show in visualization';
            cb.addEventListener('change', () => {
                if (cb.checked)
                    this.checkedIndices.add(idx);
                else
                    this.checkedIndices.delete(idx);
                this.autoFit();
                this.render();
            });
            // Name — click to set active for editing, dblclick to rename
            const label = document.createElement('input');
            label.type = 'text';
            label.className = 'fg-group-label';
            label.value = entry.name;
            label.title = 'Click to select for editing; double-click to rename';
            label.readOnly = true;
            label.addEventListener('click', () => {
                this.activeIndex = idx;
                this.render();
            });
            label.addEventListener('dblclick', () => {
                label.readOnly = false;
                label.focus();
                label.select();
            });
            label.addEventListener('blur', () => {
                entry.name = label.value.trim() || entry.name;
                label.readOnly = true;
                this.render();
            });
            label.addEventListener('keydown', (e) => {
                if (e.key === 'Enter')
                    label.blur();
            });
            // Meta badge
            const meta = document.createElement('span');
            meta.className = 'fg-group-meta';
            const pr = entry.group.getPointRanges().length;
            const rc = entry.group.getFrequencyRangeCount();
            const sc = entry.group.getSingleFrequencyCount();
            meta.textContent = `R:${rc}${pr > 0 ? ` P:${pr}` : ''} S:${sc}`;
            // Per-group Auto-merge checkbox
            const amLabel = document.createElement('label');
            amLabel.className = 'fg-group-automerge-label';
            amLabel.title = 'Auto-merge: new ranges and singles are merged immediately';
            const amCb = document.createElement('input');
            amCb.type = 'checkbox';
            amCb.className = 'fg-group-automerge-cb';
            amCb.checked = entry.autoMerge;
            amCb.addEventListener('change', () => {
                entry.autoMerge = amCb.checked;
                if (amCb.checked) {
                    // Activate this group and trigger immediate merge
                    this.activeIndex = idx;
                    this.triggerAutoMerge();
                }
            });
            amLabel.appendChild(amCb);
            amLabel.appendChild(document.createTextNode(' ⇄'));
            item.appendChild(cb);
            item.appendChild(label);
            item.appendChild(meta);
            item.appendChild(amLabel);
            listEl.appendChild(item);
        });
        editingNameEl.textContent = this.activeIndex !== null
            ? this.groups[this.activeIndex].name : '—';
    }
    renderAllCanvases() {
        const container = document.getElementById('fg-canvases-container');
        container.innerHTML = '';
        const checked = this.sortedCheckedIndices();
        this.canvasMap.clear();
        if (checked.length === 0) {
            const msg = document.createElement('p');
            msg.style.cssText = 'color:#666;padding:1rem;';
            msg.textContent = 'Check one or more groups to visualize them.';
            container.appendChild(msg);
            return;
        }
        checked.forEach(idx => {
            const entry = this.groups[idx];
            const block = document.createElement('div');
            block.className = 'fg-canvas-block';
            const header = document.createElement('div');
            header.className = 'fg-canvas-block-header';
            header.textContent = idx === this.activeIndex
                ? `${entry.name}  ✏ (editing)` : entry.name;
            const canvas = document.createElement('canvas');
            canvas.width = 800;
            canvas.height = 200;
            const numeric = document.createElement('div');
            numeric.className = 'numeric-result';
            numeric.style.marginTop = '0.5rem';
            numeric.textContent = entry.group.isEmpty() ? 'empty' : entry.group.toString();
            block.appendChild(header);
            block.appendChild(canvas);
            block.appendChild(numeric);
            container.appendChild(block);
            this.drawGroupCanvas(canvas, entry.group);
            this.canvasMap.set(idx, { canvas, numeric });
            canvas.addEventListener('mousedown', (e) => this.onGroupCanvasMouseDown(e, idx));
            canvas.addEventListener('mousemove', (e) => this.onGroupCanvasMouseMove(e, idx));
            canvas.addEventListener('mouseup', (e) => this.onGroupCanvasMouseUp(e, idx));
            canvas.addEventListener('mouseleave', (e) => this.onGroupCanvasMouseUp(e, idx));
        });
    }
    onGroupCanvasMouseDown(e, groupIdx) {
        const canvas = e.target;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const padding = 50;
        const canvasWidth = canvas.width - 2 * padding;
        const { min: vMin, max: vMax } = this.view;
        const span = vMax - vMin || 1;
        const scale = canvasWidth / span;
        const rawValue = vMin + (mouseX - padding) / scale;
        const snappedValue = Math.round(rawValue);
        // Only act on the active group's canvas for draw operations
        if (e.ctrlKey) {
            e.preventDefault();
            // Must have an active group
            if (this.activeIndex === null) {
                alert('Click a group row to select it for editing first.');
                return;
            }
            // ── Ctrl+Shift+Click: add single frequency ──
            if (e.shiftKey) {
                const g = this.groups[this.activeIndex].group;
                const autoMerge = this.activeIndex !== null && this.groups[this.activeIndex].autoMerge;
                const preSinglesCtrl = g.getSingleFrequencies();
                const preSegsCtrl = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
                g.addSingleFrequency(snappedValue, autoMerge);
                this.autoFit();
                this.render();
                if (autoMerge && this.activeIndex !== null) {
                    const postSegsCtrl = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
                    const overlapsCtrl = this.computeFgOverlaps(preSegsCtrl, snappedValue, snappedValue);
                    const absorbedSingles = [...preSinglesCtrl, snappedValue];
                    if (overlapsCtrl.length > 0 || absorbedSingles.length > 0) {
                        this.startFgMergeAnimation(this.activeIndex, preSegsCtrl, postSegsCtrl, overlapsCtrl, absorbedSingles);
                    }
                }
                return;
            }
            // ── Ctrl+Drag: start drawing a new range ──
            this.fgIsDrawing = true;
            this.fgDrawGroupIdx = this.activeIndex;
            this.fgDrawStartValue = snappedValue;
            this.fgGhost = { min: snappedValue, max: snappedValue };
            canvas.style.cursor = 'crosshair';
            {
                const ref = this.canvasMap.get(groupIdx);
                if (ref)
                    this.drawGroupCanvas(ref.canvas, this.groups[groupIdx].group, this.fgGhost);
            }
            // Show floating value at cursor
            if (this.fgValueFloat) {
                this.fgValueFloat.textContent = snappedValue.toString();
                this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                this.fgValueFloat.style.display = 'block';
            }
            // ── Document-level tracking: continues past canvas edge ──
            const fgc = canvas;
            const activeIdx = this.activeIndex;
            this._fgDrawMove = (ev) => {
                if (!this.fgIsDrawing || this.fgDrawStartValue === null)
                    return;
                const r = fgc.getBoundingClientRect();
                const sx = fgc.width / r.width;
                const mx = (ev.clientX - r.left) * sx; // allowed to be < 0 or > fgc.width
                const canvasW = fgc.width - 2 * 50;
                const { min: vMin, max: vMax } = this.view;
                const sp = vMax - vMin || 1;
                const sc = canvasW / sp;
                const raw = vMin + (mx - 50) / sc;
                const snp = Math.round(raw);
                // Auto-expand view
                if (snp < this.view.min || snp > this.view.max) {
                    const margin = Math.max((this.view.max - this.view.min) * 0.1, 5);
                    this.view = {
                        min: Math.min(this.view.min, snp - margin),
                        max: Math.max(this.view.max, snp + margin),
                    };
                }
                const lo = Math.min(this.fgDrawStartValue, snp);
                const hi = Math.max(this.fgDrawStartValue, snp);
                this.fgGhost = { min: lo, max: hi };
                const ref = this.canvasMap.get(groupIdx);
                if (ref)
                    this.drawGroupCanvas(ref.canvas, this.groups[groupIdx].group, this.fgGhost);
            };
            this._fgDrawUp = () => {
                document.removeEventListener('mousemove', this._fgDrawMove);
                document.removeEventListener('mouseup', this._fgDrawUp);
                this._fgDrawMove = null;
                this._fgDrawUp = null;
                if (this.fgIsDrawing && this.fgGhost !== null && activeIdx !== null) {
                    const g = this.groups[activeIdx].group;
                    const { min, max } = this.fgGhost;
                    const autoMerge = activeIdx !== null && this.groups[activeIdx].autoMerge;
                    try {
                        if (autoMerge) {
                            const preSingles = g.getSingleFrequencies();
                            const preSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
                            const overlaps = this.computeFgOverlaps(preSegs, min, max);
                            g.addFrequencyRange(new boundary_1.ContiguousRange(min, max), autoMerge);
                            const postSegs = g.getFrequencyRanges().map(r => ({ min: r.min(), max: r.max() }));
                            this.autoFit();
                            this.render();
                            if (overlaps.length > 0 || preSingles.length > 0) {
                                this.startFgMergeAnimation(activeIdx, preSegs, postSegs, overlaps, preSingles);
                            }
                        }
                        else {
                            g.addFrequencyRange(new boundary_1.ContiguousRange(min, max), false);
                            this.autoFit();
                            this.render();
                        }
                    }
                    catch { /* ignore degenerate */ }
                }
                this.fgIsDrawing = false;
                this.fgDrawGroupIdx = null;
                this.fgDrawStartValue = null;
                this.fgGhost = null;
                fgc.style.cursor = 'default';
            };
            document.addEventListener('mousemove', this._fgDrawMove);
            document.addEventListener('mouseup', this._fgDrawUp);
            return;
        }
        const g = this.groups[groupIdx].group;
        const ranges = g.getFrequencyRanges();
        const pointRanges = g.getPointRanges();
        const singles = g.getSingleFrequencies();
        const rowHeight = 40;
        let rowIdx = 0;
        for (let i = 0; i < ranges.length; i++) {
            const r = ranges[i];
            const y = padding + rowIdx * rowHeight;
            const startX = padding + (r.min() - vMin) * scale;
            const endX = padding + (r.max() - vMin) * scale;
            if (Math.abs(mouseY - y) < 15) {
                if (Math.abs(mouseX - startX) < 10 || Math.abs(mouseX - endX) < 10) {
                    this.isDragging = true;
                    this.dragGroupIdx = groupIdx;
                    this.dragRowType = 'range';
                    this.dragHandle = Math.abs(mouseX - startX) <= Math.abs(mouseX - endX) ? 'min' : 'max';
                    this.dragCurrentMin = r.min();
                    this.dragCurrentMax = r.max();
                    canvas.style.cursor = 'ew-resize';
                    // Show floating value at cursor for handle drag
                    if (this.fgValueFloat) {
                        this.fgValueFloat.textContent = (this.dragHandle === 'min' ? r.min() : r.max()).toString();
                        this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                        this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                        this.fgValueFloat.style.display = 'block';
                    }
                    return;
                }
            }
            rowIdx++;
        }
        for (let i = 0; i < pointRanges.length; i++) {
            const r = pointRanges[i];
            const y = padding + rowIdx * rowHeight;
            const x = padding + (r.min() - vMin) * scale;
            if (Math.abs(mouseY - y) < 15 && Math.abs(mouseX - x) < 12) {
                this.isDragging = true;
                this.dragGroupIdx = groupIdx;
                this.dragRowType = 'pointRange';
                this.dragHandle = 'min';
                this.dragCurrentMin = r.min();
                this.dragCurrentMax = r.max();
                canvas.style.cursor = 'ew-resize';
                // Show floating value at cursor for handle drag
                if (this.fgValueFloat) {
                    this.fgValueFloat.textContent = r.min().toString();
                    this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                    this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                    this.fgValueFloat.style.display = 'block';
                }
                return;
            }
            rowIdx++;
        }
        if (singles.length > 0) {
            const y = padding + rowIdx * rowHeight;
            if (Math.abs(mouseY - y) < 15) {
                for (let i = 0; i < singles.length; i++) {
                    const x = padding + (singles[i] - vMin) * scale;
                    if (Math.abs(mouseX - x) < 10) {
                        this.isDragging = true;
                        this.dragGroupIdx = groupIdx;
                        this.dragRowType = 'single';
                        this.dragHandle = 'min';
                        this.dragCurrentMin = singles[i];
                        this.dragCurrentMax = singles[i];
                        canvas.style.cursor = 'ew-resize';
                        // Show floating value at cursor for single drag
                        if (this.fgValueFloat) {
                            this.fgValueFloat.textContent = singles[i].toString();
                            this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                            this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                            this.fgValueFloat.style.display = 'block';
                        }
                        return;
                    }
                }
            }
        }
    }
    onGroupCanvasMouseMove(e, groupIdx) {
        const canvas = e.target;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const padding = 50;
        const canvasWidth = canvas.width - 2 * padding;
        const { min: vMin, max: vMax } = this.view;
        const span = vMax - vMin || 1;
        const scale = canvasWidth / span;
        // ── Draw mode: document handler tracks; just keep cursor correct ──
        if (this.fgIsDrawing) {
            canvas.style.cursor = 'crosshair';
            // Update floating value at cursor during draw
            if (this.fgValueFloat && this.fgGhost) {
                // Show the value being drawn (max of ghost)
                this.fgValueFloat.textContent = this.fgGhost.max.toString();
                this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                this.fgValueFloat.style.display = 'block';
            }
            return;
        }
        if (!this.isDragging || this.dragGroupIdx !== groupIdx) {
            // Update hover cursor
            if (e.ctrlKey) {
                canvas.style.cursor = 'crosshair';
                return;
            }
            const g = this.groups[groupIdx].group;
            const ranges = g.getFrequencyRanges();
            const pointRanges = g.getPointRanges();
            const singles = g.getSingleFrequencies();
            const rowHeight = 40;
            let hoverHandle = false;
            let rowIdx = 0;
            for (const r of ranges) {
                const y = padding + rowIdx++ * rowHeight;
                const startX = padding + (r.min() - vMin) * scale;
                const endX = padding + (r.max() - vMin) * scale;
                if (Math.abs(mouseY - y) < 15 && (Math.abs(mouseX - startX) < 10 || Math.abs(mouseX - endX) < 10)) {
                    hoverHandle = true;
                    break;
                }
            }
            if (!hoverHandle) {
                for (const r of pointRanges) {
                    const y = padding + rowIdx++ * rowHeight;
                    const x = padding + (r.min() - vMin) * scale;
                    if (Math.abs(mouseY - y) < 15 && Math.abs(mouseX - x) < 12) {
                        hoverHandle = true;
                        break;
                    }
                }
            }
            if (!hoverHandle && singles.length > 0) {
                const y = padding + rowIdx * rowHeight;
                if (Math.abs(mouseY - y) < 15) {
                    for (const f of singles) {
                        const x = padding + (f - vMin) * scale;
                        if (Math.abs(mouseX - x) < 10) {
                            hoverHandle = true;
                            break;
                        }
                    }
                }
            }
            canvas.style.cursor = hoverHandle ? 'ew-resize' : 'default';
            return;
        }
        if (this.dragCurrentMin === null || this.dragCurrentMax === null)
            return;
        const rawValue = vMin + (mouseX - padding) / scale;
        const snappedValue = Math.round(rawValue);
        if (snappedValue < this.view.min || snappedValue > this.view.max) {
            const margin = Math.max((this.view.max - this.view.min) * 0.1, 5);
            this.view = {
                min: Math.min(this.view.min, snappedValue - margin),
                max: Math.max(this.view.max, snappedValue + margin),
            };
        }
        const g = this.groups[this.dragGroupIdx].group;
        if (this.dragRowType === 'range') {
            const ranges = g.getFrequencyRanges();
            const curMin = this.dragCurrentMin;
            const curMax = this.dragCurrentMax;
            const r = ranges.find(r => r.min() === curMin && r.max() === curMax);
            if (!r) {
                this.isDragging = false;
                return;
            }
            let newMin = r.min();
            let newMax = r.max();
            if (this.dragHandle === 'min') {
                newMin = Math.min(snappedValue, newMax);
            }
            else {
                newMax = Math.max(snappedValue, newMin);
            }
            try {
                g.removeFrequencyRange(r, true);
                g.addFrequencyRange(new boundary_1.ContiguousRange(newMin, newMax), false);
                this.dragCurrentMin = newMin;
                this.dragCurrentMax = newMax;
                // Show floating value at cursor for range drag
                if (this.fgValueFloat) {
                    this.fgValueFloat.textContent = (this.dragHandle === 'min' ? newMin : newMax).toString();
                    this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                    this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                    this.fgValueFloat.style.display = 'block';
                }
            }
            catch { /* keep old state on error */ }
        }
        else if (this.dragRowType === 'pointRange') {
            const pointRanges = g.getPointRanges();
            const curVal = this.dragCurrentMin;
            const r = pointRanges.find(r => r.min() === curVal);
            if (!r) {
                this.isDragging = false;
                return;
            }
            try {
                g.removeFrequencyRange(r, true);
                g.addFrequencyRange(new boundary_1.ContiguousRange(snappedValue, snappedValue), false);
                this.dragCurrentMin = snappedValue;
                this.dragCurrentMax = snappedValue;
                // Show floating value at cursor for pointRange drag
                if (this.fgValueFloat) {
                    this.fgValueFloat.textContent = snappedValue.toString();
                    this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                    this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                    this.fgValueFloat.style.display = 'block';
                }
            }
            catch { /* keep old state */ }
        }
        else if (this.dragRowType === 'single') {
            const singles = g.getSingleFrequencies();
            const curVal = this.dragCurrentMin;
            if (!singles.includes(curVal)) {
                this.isDragging = false;
                return;
            }
            try {
                g.removeSingleFrequency(curVal, true);
                g.addSingleFrequency(snappedValue, false);
                this.dragCurrentMin = snappedValue;
                this.dragCurrentMax = snappedValue;
                // Show floating value at cursor for single drag
                if (this.fgValueFloat) {
                    this.fgValueFloat.textContent = snappedValue.toString();
                    this.fgValueFloat.style.left = `${e.clientX + 16}px`;
                    this.fgValueFloat.style.top = `${e.clientY - 24}px`;
                    this.fgValueFloat.style.display = 'block';
                }
            }
            catch { /* keep old state */ }
        }
        // Redraw only this canvas to avoid recreating all canvases mid-drag
        const ref = this.canvasMap.get(groupIdx);
        if (ref) {
            this.drawGroupCanvas(ref.canvas, g);
            ref.numeric.textContent = g.isEmpty() ? 'empty' : g.toString();
        }
    }
    onGroupCanvasMouseUp(e, groupIdx) {
        // Draw finalization is owned by the document mouseup handler registered at draw start.
        if (this.isDragging) {
            e.target.style.cursor = 'default';
        }
        this.isDragging = false;
        this.dragGroupIdx = null;
        this.dragRowType = null;
        this.dragHandle = null;
        this.dragCurrentMin = null;
        this.dragCurrentMax = null;
        // Hide floating value
        if (this.fgValueFloat) {
            this.fgValueFloat.style.display = 'none';
        }
        // Don't cancel fgIsDrawing here — document handler owns that lifecycle.
    }
    computeFgOverlaps(existingSegs, newMin, newMax) {
        const overlaps = [];
        for (const seg of existingSegs) {
            const lo = Math.max(seg.min, newMin);
            const hi = Math.min(seg.max, newMax);
            if (lo <= hi)
                overlaps.push({ min: lo, max: hi });
        }
        return overlaps;
    }
    startFgMergeAnimation(groupIdx, preSegments, postSegments, overlaps, preSingles = []) {
        if (this.fgMergeAnim)
            cancelAnimationFrame(this.fgMergeAnim.rafHandle);
        const anim = { groupIdx, preSegments, postSegments, overlaps, preSingles, startTime: performance.now(), duration: 1000, rafHandle: 0 };
        this.fgMergeAnim = anim;
        const tick = (now) => {
            var _a, _b;
            const t = Math.min((now - anim.startTime) / anim.duration, 1);
            const ref = this.canvasMap.get(groupIdx);
            if (ref) {
                const g = (_a = this.groups[groupIdx]) === null || _a === void 0 ? void 0 : _a.group;
                if (g) {
                    this.drawGroupCanvas(ref.canvas, g, undefined, t);
                }
            }
            if (t < 1) {
                anim.rafHandle = requestAnimationFrame(tick);
            }
            else {
                this.fgMergeAnim = null;
                const ref2 = this.canvasMap.get(groupIdx);
                if (ref2) {
                    const g = (_b = this.groups[groupIdx]) === null || _b === void 0 ? void 0 : _b.group;
                    if (g)
                        this.drawGroupCanvas(ref2.canvas, g);
                }
            }
        };
        anim.rafHandle = requestAnimationFrame(tick);
    }
    drawFgMergeOverlay(ctx, vMin, vMax, t) {
        if (!this.fgMergeAnim)
            return;
        const { postSegments, overlaps, preSingles } = this.fgMergeAnim;
        const padding = 50;
        const rowHeight = 40;
        const canvasWidth = ctx.canvas.width - 2 * padding;
        const span = vMax - vMin || 1;
        const scale = canvasWidth / span;
        const toX = (v) => padding + (v - vMin) * scale;
        // Lerp: bright orange (255,120,0) → normal blue (74,144,226)
        const r = Math.round(255 + (74 - 255) * t);
        const g = Math.round(120 + (144 - 120) * t);
        const b = Math.round(0 + (226 - 0) * t);
        const color = `rgb(${r},${g},${b})`;
        ctx.save();
        // Animate range overlap zones
        for (const ov of overlaps) {
            const rowIdx = postSegments.findIndex(ps => ps.min <= ov.min && ps.max >= ov.max);
            if (rowIdx === -1)
                continue;
            const y = padding + rowIdx * rowHeight;
            const x1 = toX(ov.min);
            const x2 = toX(ov.max);
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(x1, y);
            ctx.lineTo(x2, y);
            ctx.stroke();
        }
        // Animate absorbed singles: draw a dot at their position in the post-segment row
        // Lerp: bright green (46,204,113) → normal orange handle (243,156,18)
        const sr = Math.round(46 + (243 - 46) * t);
        const sg = Math.round(204 + (156 - 204) * t);
        const sb = Math.round(113 + (18 - 113) * t);
        const singleColor = `rgb(${sr},${sg},${sb})`;
        const radius = Math.round(8 - 1 * t); // shrinks slightly as it settles
        for (const f of preSingles) {
            const rowIdx = postSegments.findIndex(ps => ps.min <= f && ps.max >= f);
            if (rowIdx === -1)
                continue; // wasn't absorbed into any range
            const y = padding + rowIdx * rowHeight;
            const x = toX(f);
            ctx.fillStyle = singleColor;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, 2 * Math.PI);
            ctx.fill();
        }
        ctx.restore();
    }
    drawGroupCanvas(canvas, g, ghost, animT) {
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        const padding = 50;
        const rowHeight = 40;
        const ranges = g.getFrequencyRanges();
        const pointRanges = g.getPointRanges();
        const singles = g.getSingleFrequencies();
        const ghostRow = ghost !== undefined ? 1 : 0;
        const rowCount = ranges.length + pointRanges.length + (singles.length > 0 ? 1 : 0) + ghostRow || 1;
        const requiredHeight = padding * 2 + rowCount * rowHeight;
        if (canvas.height !== requiredHeight)
            canvas.height = requiredHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (g.isEmpty() && !ghost) {
            ctx.fillStyle = '#666';
            ctx.font = '14px sans-serif';
            ctx.fillText('Group is empty. Ctrl+drag on canvas to draw a range.', padding, padding);
            return;
        }
        const { min: vMin, max: vMax } = this.view;
        const canvasWidth = canvas.width - 2 * padding;
        const span = vMax - vMin || 1;
        const scale = canvasWidth / span;
        this.drawGrid(ctx, vMin, vMax);
        if (rowCount > 1) {
            ctx.save();
            ctx.strokeStyle = 'rgba(160,160,160,0.3)';
            ctx.lineWidth = 0.5;
            for (let i = 0; i < rowCount - 1; i++) {
                const sepY = padding + (i + 0.5) * rowHeight;
                ctx.beginPath();
                ctx.moveTo(0, sepY);
                ctx.lineTo(canvas.width, sepY);
                ctx.stroke();
            }
            ctx.restore();
        }
        let rowIdx = 0;
        ranges.forEach(r => {
            const y = padding + rowIdx++ * rowHeight;
            const startX = padding + (r.min() - vMin) * scale;
            const endX = padding + (r.max() - vMin) * scale;
            ctx.strokeStyle = '#4a90e2';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(startX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(endX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = '#e8e8e8';
            ctx.font = '12px sans-serif';
            ctx.fillText(`[${r.min()}, ${r.max()}]`, startX, y - 12);
        });
        pointRanges.forEach(r => {
            const y = padding + rowIdx++ * rowHeight;
            const x = padding + (r.min() - vMin) * scale;
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#4a90e2';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.stroke();
            ctx.fillStyle = '#e8e8e8';
            ctx.font = '12px sans-serif';
            ctx.fillText(`{${r.min()}}`, x - 10, y - 14);
        });
        if (singles.length > 0) {
            const y = padding + rowIdx++ * rowHeight;
            singles.forEach(f => {
                const x = padding + (f - vMin) * scale;
                ctx.strokeStyle = '#2ecc71';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x, y - 8);
                ctx.lineTo(x, y + 8);
                ctx.stroke();
                ctx.fillStyle = '#2ecc71';
                ctx.font = '11px sans-serif';
                ctx.fillText(`${f}`, x - 8, y - 12);
            });
        }
        // Draw ghost (drag-create preview) on the next row
        if (ghost !== undefined) {
            const y = padding + rowIdx * rowHeight;
            const startX = padding + (ghost.min - vMin) * scale;
            const endX = padding + (ghost.max - vMin) * scale;
            ctx.save();
            ctx.strokeStyle = '#a0d8ff';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 3]);
            ctx.globalAlpha = 0.75;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(endX, y);
            ctx.stroke();
            ctx.fillStyle = '#a0d8ff';
            ctx.beginPath();
            ctx.arc(startX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(endX, y, 7, 0, 2 * Math.PI);
            ctx.fill();
            ctx.setLineDash([]);
            ctx.fillStyle = '#a0d8ff';
            ctx.font = '12px sans-serif';
            ctx.fillText(`[${ghost.min}, ${ghost.max}]`, startX, y - 12);
            ctx.restore();
        }
        // Draw merge animation overlay
        if (animT !== undefined)
            this.drawFgMergeOverlay(ctx, vMin, vMax, animT);
    }
    drawGrid(ctx, viewMin, viewMax) {
        const padding = 50;
        const canvasWidth = ctx.canvas.width - 2 * padding;
        const span = viewMax - viewMin;
        if (span <= 0)
            return;
        const scale = canvasWidth / span;
        const gridCount = 10;
        const interval = Math.ceil(span / gridCount);
        ctx.beginPath();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= gridCount; i++) {
            const val = viewMin + i * interval;
            const x = padding + (val - viewMin) * scale;
            ctx.moveTo(x, 0);
            ctx.lineTo(x, ctx.canvas.height);
            ctx.fillStyle = '#888';
            ctx.font = '11px sans-serif';
            ctx.fillText(val.toFixed(0), x - 10, 14);
        }
        ctx.stroke();
    }
}
new AppManager();

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYnVuZGxlLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQzBHO0FBQ2pCO0FBQ3pGLDhCQUE4QixtRkFBMkIsQ0FBQyw0RkFBcUM7QUFDL0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxzQkFBc0I7QUFDdEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsT0FBTyx3RkFBd0YsTUFBTSxZQUFZLFdBQVcsWUFBWSxhQUFhLGFBQWEsYUFBYSxhQUFhLGFBQWEsYUFBYSxXQUFXLFVBQVUsWUFBWSxhQUFhLFdBQVcsTUFBTSxLQUFLLFlBQVksV0FBVyxZQUFZLFdBQVcsWUFBWSxXQUFXLE9BQU8sS0FBSyxVQUFVLFlBQVksT0FBTyxLQUFLLFVBQVUsWUFBWSxhQUFhLE9BQU8sS0FBSyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxPQUFPLEtBQUssd0JBQXdCLE9BQU8sS0FBSyxVQUFVLFlBQVksV0FBVyxNQUFNLEtBQUssWUFBWSxXQUFXLFlBQVksYUFBYSxPQUFPLEtBQUssWUFBWSxXQUFXLFVBQVUsTUFBTSxLQUFLLFlBQVksV0FBVyxZQUFZLGFBQWEsV0FBVyxVQUFVLE9BQU8sS0FBSyxZQUFZLFdBQVcsVUFBVSxZQUFZLGFBQWEsV0FBVyxZQUFZLFdBQVcsWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssWUFBWSxPQUFPLEtBQUssVUFBVSxPQUFPLEtBQUssWUFBWSxhQUFhLGFBQWEsV0FBVyxZQUFZLE9BQU8sS0FBSyxZQUFZLGFBQWEsV0FBVyxZQUFZLGFBQWEsYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFlBQVksYUFBYSxXQUFXLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxhQUFhLE9BQU8sS0FBSyxVQUFVLE9BQU8sS0FBSyxVQUFVLFlBQVksYUFBYSxPQUFPLEtBQUssVUFBVSxVQUFVLFlBQVksT0FBTyxLQUFLLFlBQVksYUFBYSxhQUFhLFdBQVcsWUFBWSxhQUFhLFdBQVcsT0FBTyxLQUFLLFlBQVksT0FBTyxhQUFhLE1BQU0sVUFBVSxZQUFZLFdBQVcsTUFBTSxPQUFPLFlBQVksV0FBVyxZQUFZLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxXQUFXLFlBQVksYUFBYSxhQUFhLGFBQWEsT0FBTyxLQUFLLFVBQVUsWUFBWSxXQUFXLFlBQVksYUFBYSxhQUFhLGFBQWEsV0FBVyxZQUFZLE9BQU8sS0FBSyxZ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Q2xELE1BQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNsRCxNQUFNLElBQUksR0FBRyxNQUFNLEdBQUcsTUFBTSxJQUFJLEVBQUUsQ0FBQztRQUNuQyxNQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLElBQUksR0FBRyxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDdkMsSUFBSSxDQUFDLFlBQVksR0FBRyxFQUFFLEdBQUcsRUFBRSxNQUFNLEdBQUcsTUFBTSxFQUFFLEdBQUcsRUFBRSxNQUFNLEdBQUcsTUFBTSxFQUFFLENBQUM7SUFDdkUsQ0FBQztJQUVPLGdCQUFnQjtRQUNwQixNQUFNLEdBQUcsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxlQUFlLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNuRyxJQUFJLEdBQUcsQ0FBQyxNQUFNLEtBQUssQ0FBQyxFQUFFLENBQUM7WUFBQyxJQUFJLENBQUMsU0FBUyxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUM7WUFBQyxPQUFPO1FBQUMsQ0FBQztRQUN4RSxNQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDcEQsTUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBQ25ELE1BQU0sSUFBSSxHQUFHLE1BQU0sR0FBRyxNQUFNLElBQUksRUFBRSxDQUFDO1FBQ25DLE1BQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxHQUFHLEdBQUcsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN2QyxJQUFJLENBQUMsU0FBUyxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sR0FBRyxNQUFNLEVBQUUsR0FBRyxFQUFFLE1BQU0sR0FBRyxNQUFNLEVBQUUsQ0FBQztJQUNwRSxDQUFDO0lBRUQsNkVBQTZFO0lBRTdFOzs7T0FHRztJQUNLLGVBQWUsQ0FDbkIsWUFBaUQsRUFDakQsTUFBYyxFQUFFLE1BQWM7UUFFOUIsTUFBTSxRQUFRLEdBQXdDLEVBQUUsQ0FBQztRQUN6RCxLQUFLLE1BQU0sR0FBRyxJQUFJLFlBQVksRUFBRSxDQUFDO1lBQzdCLE1BQU0sRUFBRSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEdBQUcsRUFBRSxNQUFNLENBQUMsQ0FBQztZQUNyQyxNQUFNLEVBQUUsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsTUFBTSxDQUFDLENBQUM7WUFDckMsSUFBSSxFQUFFLElBQUksRUFBRTtnQkFBRSxRQUFRLENBQUMsSUFBSSxDQUFDLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUN0RCxDQUFDO1FBQ0QsT0FBTyxRQUFRLENBQUM7SUFDcEIsQ0FBQztJQUVEOzs7T0FHRztJQUNLLG1CQUFtQixDQUN2QixJQUEwQixFQUMxQixXQUFnRCxFQUNoRCxZQUFpRCxFQUNqRCxRQUE2QztRQUU3QywrQkFBK0I7UUFDL0IsSUFBSSxJQUFJLENBQUMsU0FBUztZQUFFLG9CQUFvQixDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxDQUFDLENBQUM7UUFFbkUsTUFBTSxJQUFJLEdBQUc7WUFDVCxXQUFXLEVBQUUsWUFBWSxFQUFFLFFBQVE7WUFDbkMsU0FBUyxFQUFFLFdBQVcsQ0FBQyxHQUFHLEVBQUU7WUFDNUIsUUFBUSxFQUFFLElBQUk7WUFDZCxJQUFJO1lBQ0osU0FBUyxFQUFFLENBQUM7U0FDZixDQUFDO1FBQ0YsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUM7UUFFdEIsTUFBTSxJQUFJLEdBQUcsQ0FBQyxHQUFXLEVBQUUsRUFBRTtZQUN6QixNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxJQUFJLENBQUMsUUFBUSxFQUFFLENBQUMsQ0FBQyxDQUFDO1lBQzlELElBQUksSUFBSSxLQUFLLFVBQVU7Z0JBQUUsSUFBSSxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxDQUFDOztnQkFDL0MsSUFBSSxDQUFDLGVBQWUsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUM3QixJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQztnQkFDUixJQUFJLENBQUMsU0FBUyxHQUFHLHFCQUFxQixDQUFDLElBQUksQ0FBQyxDQUFDO1lBQ2pELENBQUM7aUJBQU0sQ0FBQztnQkFDSixJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQztnQkFDdEIsSUFBSSxJQUFJLEtBQUssVUFBVTtvQkFBRSxJQUFJLENBQUMsa0JBQWtCLEVBQUUsQ0FBQzs7b0JBQzlDLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQztZQUNoQyxDQUFDO1FBQ0wsQ0FBQyxDQUFDO1FBQ0YsSUFBSSxDQUFDLFNBQVMsR0FBRyxxQkFBcUIsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUNqRCxDQUFDO0lBRUQ7OztPQUdHO0lBQ0ssZ0JBQWdCLENBQ3BCLEdBQTZCLEVBQzdCLE9BQWUsRUFBRSxPQUFlLEVBQ2hDLENBQVM7UUFFVCxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVM7WUFBRSxPQUFPO1FBRTVCLE1BQU0sRUFBRSxZQUFZLEVBQUUsUUFBUSxFQUFFLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQztRQUNsRCxNQUFNLE9BQU8sR0FBRyxFQUFFLENBQUM7UUFDbkIsTUFBTSxTQUFTLEdBQUcsRUFBRSxDQUFDO1FBQ3JCLE1BQU0sV0FBVyxHQUFHLEdBQUcsQ0FBQyxNQUFNLENBQUMsS0FBSyxHQUFHLENBQUMsR0FBRyxPQUFPLENBQUM7UUFDbkQsTUFBTSxJQUFJLEdBQUcsT0FBTyxHQUFHLE9BQU8sQ0FBQztRQUMvQixNQUFNLEtBQUssR0FBRyxJQUFJLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDaEQsTUFBTSxHQUFHLEdBQUcsQ0FBQyxDQUFTLEVBQUUsRUFBRSxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUMsR0FBRyxPQUFPLENBQUMsR0FBRyxLQUFLLENBQUM7UUFFM0QsNkRBQTZEO1FBQzdELE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxHQUFHLENBQUMsRUFBRSxHQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQzVDLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQzVDLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxHQUFLLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQzVDLE1BQU0sS0FBSyxHQUFHLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQztRQUVwQyxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDWCxLQUFLLE1BQU0sRUFBRSxJQUFJLFFBQVEsRUFBRSxDQUFDO1lBQ3hCLDREQUE0RDtZQUM1RCxNQUFNLE1BQU0sR0FBRyxZQUFZLENBQUMsU0FBUyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxFQUFFLENBQUMsR0FBRyxJQUFJLEVBQUUsQ0FBQyxHQUFHLElBQUksRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDO1lBQ2xGLElBQUksTUFBTSxLQUFLLENBQUMsQ0FBQztnQkFBRSxTQUFTO1lBQzVCLE1BQU0sQ0FBQyxHQUFHLE9BQU8sR0FBRyxNQUFNLEdBQUcsU0FBUyxDQUFDO1lBQ3ZDLE1BQU0sRUFBRSxHQUFHLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUM7WUFDdkIsTUFBTSxFQUFFLEdBQUcsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQztZQUN2QixHQUFHLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQztZQUN4QixHQUFHLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQztZQUNsQixHQUFHLENBQUMsT0FBTyxHQUFHLE9BQU8sQ0FBQztZQUN0QixHQUFHLENBQUMsU0FBUyxFQUFFLENBQUM7WUFBQyxHQUFHLENBQUMsTUFBTSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztZQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDO1lBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBQ3hFLENBQUM7UUFDRCxHQUFHLENBQUMsT0FBTyxFQUFFLENBQUM7SUFDbEIsQ0FBQztJQUVPLFlBQVksQ0FBQyxNQUFjO1FBQy9CLE1BQU0sTUFBTSxHQUFHLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDbkUsTUFBTSxRQUFRLEdBQUcsQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUM7UUFDOUUsSUFBSSxDQUFDLFlBQVksR0FBRyxFQUFFLEdBQUcsRUFBRSxNQUFNLEdBQUcsUUFBUSxFQUFFLEdBQUcsRUFBRSxNQUFNLEdBQUcsUUFBUSxFQUFFLENBQUM7UUFDdkUsSUFBSSxDQUFDLGtCQUFrQixFQUFFLENBQUM7SUFDOUIsQ0FBQztJQUVPLFNBQVMsQ0FBQyxNQUFjO1FBQzVCLE1BQU0sTUFBTSxHQUFHLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDN0QsTUFBTSxRQUFRLEdBQUcsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUM7UUFDeEUsSUFBSSxDQUFDLFNBQVMsR0FBRyxFQUFFLEdBQUcsRUFBRSxNQUFNLEdBQUcsUUFBUSxFQUFFLEdBQUcsRUFBRSxNQUFNLEdBQUcsUUFBUSxFQUFFLENBQUM7UUFDcEUsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO0lBQzNCLENBQUM7Q0FDSjtBQVVELE1BQU0sZ0JBQWdCO0lBdUNsQjtRQXRDSSxpQ0FBaUM7UUFDekIsaUJBQVksR0FBMEIsSUFBSSxDQUFDO1FBQy9DLFdBQU0sR0FBaUIsRUFBRSxDQUFDO1FBQzFCLGdCQUFXLEdBQWtCLElBQUksQ0FBQyxDQUFPLDZCQUE2QjtRQUN0RSxtQkFBYyxHQUFnQixJQUFJLEdBQUcsRUFBRSxDQUFDLENBQUMsNkJBQTZCO1FBQ3RFLFNBQUksR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO1FBQzVCLGdCQUFXLEdBQUcsQ0FBQyxDQUFDO1FBRXhCLHdDQUF3QztRQUNoQyxlQUFVLEdBQUcsS0FBSyxDQUFDO1FBQ25CLGlCQUFZLEdBQWtCLElBQUksQ0FBQztRQUNuQyxnQkFBVyxHQUE2QyxJQUFJLENBQUM7UUFDN0QsZUFBVSxHQUF5QixJQUFJLENBQUM7UUFDeEMsbUJBQWMsR0FBa0IsSUFBSSxDQUFDO1FBQ3JDLG1CQUFjLEdBQWtCLElBQUksQ0FBQztRQUNyQyxjQUFTLEdBQUcsSUFBSSxHQUFHLEVBQStELENBQUM7UUFFM0YsaURBQWlEO1FBQ3pDLGdCQUFXLEdBQUcsS0FBSyxDQUFDO1FBQ3BCLG1CQUFjLEdBQWtCLElBQUksQ0FBQztRQUNyQyxxQkFBZ0IsR0FBa0IsSUFBSSxDQUFDO1FBQ3ZDLFlBQU8sR0FBd0MsSUFBSSxDQUFDO1FBQzVELDhGQUE4RjtRQUN0RixnQkFBVyxHQUFxQyxJQUFJLENBQUM7UUFDckQsY0FBUyxHQUFxQyxJQUFJLENBQUM7UUFFM0QsNkVBQTZFO1FBQ3JFLGdCQUFXLEdBU1IsSUFBSSxDQUFDO1FBR1osSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQ25CLGlEQUFpRDtRQUNqRCxJQUFJLENBQUMsWUFBWSxHQUFHLFFBQVEsQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDbEQsSUFBSSxDQUFDLFlBQVksQ0FBQyxTQUFTLEdBQUcsZ0JBQWdCLENBQUM7UUFDL0MsSUFBSSxDQUFDLFlBQVksQ0FBQyxLQUFLLENBQUMsUUFBUSxHQUFHLE9BQU8sQ0FBQztRQUMzQyxJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssQ0FBQyxhQUFhLEdBQUcsTUFBTSxDQUFDO1FBQy9DLElBQUksQ0FBQyxZQUFZLENBQUMsS0FBSyxDQUFDLE9BQU8sR0FBRyxNQUFNLENBQUM7UUFDekMsSUFBSSxDQUFDLFlBQVksQ0FBQyxLQUFLLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQztRQUN4QyxRQUFRLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUM7SUFDakQsQ0FBQztJQUVPLFdBQVc7O1FBQ2YsY0FBUSxDQUFDLGNBQWMsQ0FBQyxpQkFBaUIsQ0FBQywwQ0FBRSxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLENBQUM7UUFDaEcsY0FBUSxDQUFDLGNBQWMsQ0FBQyxnQkFBZ0IsQ0FBQywwQ0FBRSxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUM7UUFDOUYsY0FBUSxDQUFDLGNBQWMsQ0FBQyxpQkFBaUIsQ0FBQywwQ0FBRSxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLENBQUM7UUFDaEcsY0FBUSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQUMsMENBQUUsZ0JBQWdCLENBQUMsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQyxDQUFDO1FBQzFGLGNBQVEsQ0FBQyxjQUFjLENBQUMsZUFBZSxDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsQ0FBQztRQUM1RixjQUFRLENBQUMsY0FBYyxDQUFDLGlCQUFpQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsQ0FBQztRQUNoRyxjQUFRLENBQUMsY0FBYyxDQUFDLGtCQUFrQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsWUFBWSxFQUFFLENBQUMsQ0FBQztRQUNsRyxjQUFRLENBQUMsY0FBYyxDQUFDLGdCQUFnQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsQ0FBQztRQUM5RixjQUFRLENBQUMsY0FBYyxDQUFDLGdCQUFnQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsQ0FBQztRQUM5RixjQUFRLENBQUMsY0FBYyxDQUFDLGlCQUFpQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsQ0FBQztRQUNoRyxjQUFRLENBQUMsY0FBYyxDQUFDLHFCQUFxQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsZUFBZSxFQUFFLENBQUMsQ0FBQztRQUN4RyxjQUFRLENBQUMsY0FBYyxDQUFDLG1CQUFtQixDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsYUFBYSxFQUFFLENBQUMsQ0FBQztRQUNwRyxjQUFRLENBQUMsY0FBYyxDQUFDLFlBQVksQ0FBQywwQ0FBRSxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3ZGLGNBQVEsQ0FBQyxjQUFjLENBQUMsYUFBYSxDQUFDLDBDQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDekYsY0FBUSxDQUFDLGNBQWMsQ0FBQyxhQUFhLENBQUMsMENBQUUsZ0JBQWdCLENBQUMsT0FBTyxFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQ2hILENBQUM7SUFFTyxRQUFRO1FBQ1osT0FBTyxTQUFTLElBQUksQ0FBQyxXQUFXLEVBQUUsRUFBRSxDQUFDO0lBQ3pDLENBQUM7SUFFTyxXQUFXLENBQUMsV0FBNEIsRUFBRSxhQUFzQjtRQUNwRSxNQUFNLFNBQVMsR0FBRyxRQUFRLENBQUMsY0FBYyxDQUFDLGFBQWEsQ0FBcUIsQ0FBQztRQUM3RSxNQUFNLElBQUksR0FBRyxhQUFhLGFBQWIsYUFBYSxjQUFiLGFBQWEsR0FBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLElBQUksSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDLENBQUM7UUFDMUUsU0FBUyxDQUFDLEtBQUssR0FBRyxFQUFFLENBQUM7UUFDckIsTUFBTSxLQUFLLEdBQWUsRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLFdBQVcsQ0FBQyxDQUFDLENBQUMsSUFBSSxnQ0FBYyxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLGdDQUFjLEVBQUUsRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLENBQUM7UUFDbEksSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDeEIsTUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDO1FBQ3RDLElBQUksQ0FBQyxXQUFXLEdBQUcsTUFBTSxDQUFDO1FBQzFCLElBQUksQ0FBQyxjQUFjLENBQUMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQ2hDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztRQUNmLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQztJQUNsQixDQUFDO0lBRU8sVUFBVTtRQUNkLElBQUksSUFBSSxDQUFDLFdBQVcsS0FBSyxJQUFJO1lBQUUsT0FBTztRQUN0QyxNQUFNLEdBQUcsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQztRQUMxQyxJQUFJLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsR0FBRyxHQUFHLENBQUMsSUFBSSxTQUFTLENBQUMsQ0FBQztJQUN0RCxDQUFDO0lBRU8sV0FBVztRQUNmLElBQUksSUFBSSxDQUFDLFdBQVcsS0FBSyxJQUFJO1lBQUUsT0FBTztRQUN0QyxNQUFNLFVBQVUsR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDO1FBQ3BDLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUVsQyx5REFBeUQ7UUFDekQsTUFBTSxVQUFVLEdBQUcsSUFBSSxHQUFHLEVBQVUsQ0FBQztRQUNyQyxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUM1QixJQUFJLENBQUMsR0FBRyxVQUFVO2dCQUFFLFVBQVUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7aUJBQ2pDLElBQUksQ0FBQyxHQUFHLFVBQVU7Z0JBQUUsVUFBVSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDbkQsQ0FBQyxDQUFDLENBQUM7UUFDSCxJQUFJLENBQUMsY0FBYyxHQUFHLFVBQVUsQ0FBQztRQUVqQyxJQUFJLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsQ0FBQztRQUNsRyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDZixJQUFJLENBQUMsTUFBTSxFQUFFLENBQUM7SUFDbEIsQ0FBQztJQUVPLFdBQVc7UUFDZixPQUFPLElBQUksQ0FBQyxXQUFXLEtBQUssSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztJQUNsRixDQUFDO0lBRU8sb0JBQW9CO1FBQ3hCLE9BQU8sQ0FBQyxHQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7SUFDMUQsQ0FBQztJQUVPLFFBQVE7UUFDWixNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDN0IsSUFBSSxDQUFDLENBQUMsRUFBRSxDQUFDO1lBQUMsS0FBSyxDQUFDLDZDQUE2QyxDQUFDLENBQUM7WUFBQyxPQUFPO1FBQUMsQ0FBQztRQUN6RSxNQUFNLEdBQUcsR0FBRyxRQUFRLENBQUUsUUFBUSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQXNCLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQzlGLE1BQU0sR0FBRyxHQUFHLFFBQVEsQ0FBRSxRQUFRLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBc0IsQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDOUYsTUFBTSxTQUFTLEdBQUcsSUFBSSxDQUFDLFdBQVcsS0FBSyxJQUFJLElBQUksSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsU0FBUyxDQUFDO1FBQ3ZGLElBQUksS0FBSyxDQUFDLEdBQUcsQ0FBQyxJQUFJLEtBQUssQ0FBQyxHQUFHLENBQUM7WUFBRSxPQUFPO1FBRXJDLElBQUksU0FBUyxFQUFFLENBQUM7WUFDWixNQUFNLFVBQVUsR0FBRyxDQUFDLENBQUMsb0JBQW9CLEVBQUUsQ0FBQztZQUM1QyxNQUFNLE9BQU8sR0FBRyxDQUFDLENBQUMsa0JBQWtCLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDO1lBQ2xGLE1BQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDO1lBQzNELENBQUMsQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLDBCQUFlLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDO1lBQzlELE1BQU0sUUFBUSxHQUFHLENBQUMsQ0FBQyxrQkFBa0IsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7WUFDbkYsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1lBQ2YsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO1lBQ2QsSUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLFVBQVUsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLElBQUksSUFBSSxDQUFDLFdBQVcsS0FBSyxJQUFJLEVBQUUsQ0FBQztnQkFDOUUsSUFBSSxDQUFDLHFCQUFxQixDQUFDLElBQUksQ0FBQyxXQUFXLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsVUFBVSxDQUFDLENBQUM7WUFDMUYsQ0FBQztRQUNMLENBQUM7YUFBTSxDQUFDO1lBQ0osQ0FBQyxDQUFDLGlCQUFpQixDQUFDLElBQUksMEJBQWUsQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUM7WUFDMUQsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1lBQ2YsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBQ2xCLENBQUM7SUFDTCxDQUFDO0lBRU8sU0FBUztRQUNiLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUM3QixJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFBQyxLQUFLLENBQUMsNkNBQTZDLENBQUMsQ0FBQztZQUFDLE9BQU87UUFBQyxDQUFDO1FBQ3pFLE1BQU0sR0FBRyxHQUFHLFFBQVEsQ0FBRSxRQUFRLENBQUMsY0FBYyxDQUFDLGVBQWUsQ0FBc0IsQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDL0YsTUFBTSxTQUFTLEdBQUcsSUFBSSxDQUFDLFdBQVcsS0FBSyxJQUFJLElBQUksSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsU0FBUyxDQUFDO1FBQ3ZGLElBQUksS0FBSyxDQUFDLEdBQUcsQ0FBQztZQUFFLE9BQU87UUFFdkIsSUFBSSxTQUFTLEVBQUUsQ0FBQztZQUNaLHFGQUFxRjtZQUNyRixNQUFNLFVBQVUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLG9CQUFvQixFQUFFLEVBQUUsR0FBRyxDQUFDLENBQUM7WUFDdEQsTUFBTSxPQUFPLEdBQUcsQ0FBQyxDQUFDLGtCQUFrQixFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztZQUNsRixNQUFNLFFBQVEsR0FBRyxJQUFJLENBQUMsaUJBQWlCLENBQUMsT0FBTyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQztZQUMzRCxDQUFDLENBQUMsa0JBQWtCLENBQUMsR0FBRyxFQUFFLFNBQVMsQ0FBQyxDQUFDO1lBQ3JDLE1BQU0sUUFBUSxHQUFHLENBQUMsQ0FBQyxrQkFBa0IsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7WUFDbkYsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1lBQ2YsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO1lBQ2QsSUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLFVBQVUsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLElBQUksSUFBSSxDQUFDLFdBQVcsS0FBSyxJQUFJLEVBQUUsQ0FBQztnQkFDOUUsSUFBSSxDQUFDLHFCQUFxQixDQUFDLElBQUksQ0FBQyxXQUFXLEVBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsVUFBVSxDQUFDLENBQUM7WUFDMUYsQ0FBQztRQUNMLENBQUM7YUFBTSxDQUFDO1lBQ0osQ0FBQyxDQUFDLGtCQUFrQixDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUMsQ0FBQztZQUNqQyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7WUFDZixJQUFJLENBQUMsTUFBTSxFQUFFLENBQUM7UUFDbEIsQ0FBQztJQUNMLENBQUM7SUFFTyxXQUFXO1FBQ2YsTUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQzdCLElBQUksQ0FBQyxDQUFDO1lBQUUsT0FBTztRQUNmLE1BQU0sR0FBRyxHQUFHLFFBQVEsQ0FBRSxRQUFRLENBQUMsY0FBYyxDQUFDLGVBQWUsQ0FBc0IsQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDL0YsTUFBTSxHQUFHLEdBQUcsUUFBUSxDQUFFLFFBQVEsQ0FBQyxjQUFjLENBQUMsZUFBZSxDQUFzQixDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztRQUMvRixNQUFNLE1BQU0sR0FBSSxRQUFRLENBQUMsY0FBYyxDQUFDLGtCQUFrQixDQUFzQixDQUFDLE9BQU8sQ0FBQztRQUN6RixJQUFJLEtBQUssQ0FBQyxHQUFHLENBQUMsSUFBSSxLQUFLLENBQUMsR0FBRyxDQUFDO1lBQUUsT0FBTztRQUNyQyxDQUFDLENBQUMsb0JBQW9CLENBQUMsSUFBSSwwQkFBZSxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxNQUFNLENBQUMsQ0FBQztRQUM5RCxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDZixJQUFJLENBQUMsTUFBTSxFQUFFLENBQUM7SUFDbEIsQ0FBQztJQUVPLFlBQVk7UUFDaEIsTUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQzdCLElBQUksQ0FBQyxDQUFDO1lBQUUsT0FBTztRQUNmLE1BQU0sR0FBRyxHQUFHLFFBQVEsQ0FBRSxRQUFRLENBQUMsY0FBYyxDQUFDLHNCQUFzQixDQUFzQixDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztRQUN0RyxNQUFNLE1BQU0sR0FBSSxRQUFRLENBQUMsY0FBYyxDQUFDLGtCQUFrQixDQUFzQixDQUFDLE9BQU8sQ0FBQztRQUN6RixJQUFJLEtBQUssQ0FBQyxHQUFHLENBQUM7WUFBRSxPQUFPO1FBQ3ZCLENBQUMsQ0FBQyxxQkFBcUIsQ0FBQyxHQUFHLEVBQUUsTUFBTSxDQUFDLENBQUM7UUFDckMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ2YsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO0lBQ2xCLENBQUM7SUFFTyxVQUFVO1FBQ2QsTUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQzdCLElBQUksQ0FBQyxDQUFDO1lBQUUsT0FBTztRQUNmLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQztRQUNWLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQztJQUNsQixDQUFDO0lBRUQ7aUVBQzZEO0lBQ3JELGdCQUFnQjs7UUFDcEIsTUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1FBQzdCLElBQUksQ0FBQyxDQUFDO1lBQUUsT0FBTztRQUNmLE1BQU0sVUFBVSxHQUFHLENBQUMsQ0FBQyxvQkFBb0IsRUFBRSxDQUFDO1FBQzVDLE1BQU0sT0FBTyxHQUFHLENBQUMsQ0FBQyxrQkFBa0IsRUFBRSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDbEYsQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO1FBQ1YsTUFBTSxRQUFRLEdBQUcsQ0FBQyxDQUFDLGtCQUFrQixFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNuRixJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDZixJQUFJLENBQUMsTUFBTSxFQUFFLENBQUM7UUFDZCxJQUFJLElBQUksQ0FBQyxXQUFXLEtBQUssSUFBSSxJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU0sR0FBRyxRQUFRLENBQUMsTUFBTSxJQUFJLFVBQVUsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQztZQUMzRixNQUFNLFFBQVEsR0FBRyxPQUFPLENBQUMsTUFBTSxHQUFHLENBQUM7Z0JBQy9CLENBQUMsQ0FBQyxJQUFJLENBQUMsaUJBQWlCLENBQUMsT0FBTyxFQUFFLG1CQUFPLENBQUMsQ0FBQyxDQUFDLDBDQUFFLEdBQUcsbUNBQUksQ0FBQyxFQUFFLG1CQUFPLENBQUMsT0FBTyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsMENBQUUsR0FBRyxtQ0FBSSxDQUFDLENBQUM7Z0JBQzlGLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDVCxJQUFJLENBQUMscUJBQXFCLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxVQUFVLENBQUMsQ0FBQztRQUMxRixDQUFDO0lBQ0wsQ0FBQztJQUVPLFVBQVU7UUFDZCxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDN0IsSUFBSSxDQUFDLENBQUM7WUFBRSxPQUFPO1FBQ2YsQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO1FBQ1YsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ2YsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO0lBQ2xCLENBQUM7SUFFTyxXQUFXO1FBQ2YsTUFBTSxPQUFPLEdBQUcsSUFBSSxDQUFDLG9CQUFvQixFQUFFLENBQUM7UUFDNUMsSUFBSSxPQUFPLENBQUMsTUFBTSxHQUFHLENBQUMsRUFBRSxDQUFDO1lBQ3JCLEtBQUssQ0FBQyw2Q0FBNkMsQ0FBQyxDQUFDO1lBQ3JELE9BQU87UUFDWCxDQUFDO1FBQ0QsTUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUNuQyxNQUFNLEVBQUUsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ25DLElBQUksQ0FBQyxXQUFXLENBQUMsZ0NBQWMsQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSSxNQUFNLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDO0lBQzFGLENBQUM7SUFFTyxlQUFlO1FBQ25CLE1BQU0sT0FBTyxHQUFHLElBQUksQ0FBQyxvQkFBb0IsRUFBRSxDQUFDO1FBQzVDLElBQUksT0FBTyxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUUsQ0FBQztZQUNyQixLQUFLLENBQUMsb0RBQW9ELENBQUMsQ0FBQztZQUM1RCxPQUFPO1FBQ1gsQ0FBQztRQUNELE1BQU0sRUFBRSxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDbkMsTUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUNuQyxJQUFJLENBQUMsV0FBVyxDQUFDLGdDQUFjLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLEtBQUssQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLElBQUksTUFBTSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztJQUNqRyxDQUFDO0lBRU8sYUFBYTtRQUNqQixNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDN0IsTUFBTSxRQUFRLEdBQUcsUUFBUSxDQUFDLGNBQWMsQ0FBQyxvQkFBb0IsQ0FBRSxDQUFDO1FBQ2hFLElBQUksQ0FBQyxDQUFDLEVBQUUsQ0FBQztZQUFDLFFBQVEsQ0FBQyxXQUFXLEdBQUcsb0JBQW9CLENBQUM7WUFBQyxPQUFPO1FBQUMsQ0FBQztRQUNoRSxNQUFNLEdBQUcsR0FBRyxRQUFRLENBQUUsUUFBUSxDQUFDLGNBQWMsQ0FBQyxpQkFBaUIsQ0FBc0IsQ0FBQyxLQUFLLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDakcsSUFBSSxLQUFLLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQztZQUFDLFFBQVEsQ0FBQyxXQUFXLEdBQUcsb0JBQW9CLENBQUM7WUFBQyxPQUFPO1FBQUMsQ0FBQztRQUN4RSxNQUFNLEtBQUssR0FBRyxDQUFDLENBQUMsUUFBUSxDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUNyQyxNQUFNLE1BQU0sR0FBRyxDQUFDLENBQUMsUUFBUSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUNyQyxRQUFRLENBQUMsV0FBVyxHQUFHLEdBQUcsR0FBRyxXQUFXLEtBQUssWUFBWSxNQUFNLEVBQUUsQ0FBQztRQUNsRSxRQUFRLENBQUMsS0FBSyxDQUFDLEtBQUssR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDO0lBQ3pELENBQUM7SUFFTyxJQUFJLENBQUMsTUFBYztRQUN2QixNQUFNLE1BQU0sR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ25ELE1BQU0sUUFBUSxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEdBQUcsTUFBTSxDQUFDO1FBQzlELElBQUksQ0FBQyxJQUFJLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxHQUFHLFFBQVEsRUFBRSxHQUFHLEVBQUUsTUFBTSxHQUFHLFFBQVEsRUFBRSxDQUFDO1FBQy9ELElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQztJQUNsQixDQUFDO0lBRU8sT0FBTztRQUNYLGdFQUFnRTtRQUNoRSxNQUFNLE9BQU8sR0FBRyxJQUFJLENBQUMsb0JBQW9CLEVBQUU7YUFDdEMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUM7YUFDOUIsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxFQUFFLENBQUMsQ0FBQztRQUMvQixNQUFNLFFBQVEsR0FBRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDcEMsTUFBTSxHQUFHLEdBQUcsT0FBTyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU87WUFDcEMsQ0FBQyxDQUFDLENBQUMsUUFBUSxJQUFJLENBQUMsUUFBUSxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUUxRCxJQUFJLEdBQUcsQ0FBQyxNQUFNLEtBQUssQ0FBQyxFQUFFLENBQUM7WUFBQyxJQUFJLENBQUMsSUFBSSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUM7WUFBQyxPQUFPO1FBQUMsQ0FBQztRQUVuRSxNQUFNLElBQUksR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUM1RSxNQUFNLElBQUksR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLEdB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Q0FBQztRQUFDLEdBQUcsQ0FBQyxTQUFTLEdBQUcsR0FBRyxDQUFDO1FBQzlDLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxTQUFTLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztZQUNsQyxNQUFNLEdBQUcsR0FBRyxPQUFPLEdBQUcsQ0FBQyxHQUFHLFFBQVEsQ0FBQztZQUNuQyxNQUFNLENBQUMsR0FBRyxPQUFPLEdBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTyxDQUFDLEdBQUcsS0FBSyxDQUFDO1lBQzVDLEdBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1lBQUMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUNuRCxHQUFHLENBQUMsU0FBUyxHQUFHLE1BQU0sQ0FBQztZQUFDLEdBQUcsQ0FBQyxJQUFJLEdBQUcsaUJBQWlCLENBQUM7WUFDckQsR0FBRyxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDN0MsQ0FBQztRQUNELEdBQUcsQ0FBQyxNQUFNLEVBQUUsQ0FBQztJQUNqQixDQUFDO0NBQ0o7QUFFRCxJQUFJLFVBQVUsRUFBRSxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vc3JjL3N0eWxlcy5jc3MiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qcyIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvc291cmNlTWFwcy5qcyIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvLi9zcmMvc3R5bGVzLmNzcz80NGIyIiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luamVjdFN0eWxlc0ludG9TdHlsZVRhZy5qcyIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRCeVNlbGVjdG9yLmpzIiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy8uL25vZGVfbW9kdWxlcy9zdHlsZS1sb2FkZXIvZGlzdC9ydW50aW1lL2luc2VydFN0eWxlRWxlbWVudC5qcyIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanMiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVEb21BUEkuanMiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanMiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vYm91bmRhcnkudHMiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vZGlzam9pbnRlZC1jb21wbGV4LXJhbmdlLnRzIiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy8uL2ZyZXF1ZW5jeS1ncm91cC50cyIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvLi9yYW5nZS50cyIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvLi9zcGFyc2UtYm91bmRhcnkudHMiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy93ZWJwYWNrL3J1bnRpbWUvY29tcGF0IGdldCBkZWZhdWx0IGV4cG9ydCIsIndlYnBhY2s6Ly9mcmVxdWVuY3lyYW5nZXMvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2ZyZXF1ZW5jeXJhbmdlcy93ZWJwYWNrL3J1bnRpbWUvbm9uY2UiLCJ3ZWJwYWNrOi8vZnJlcXVlbmN5cmFuZ2VzLy4vc3JjL2luZGV4LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEltcG9ydHNcbmltcG9ydCBfX19DU1NfTE9BREVSX0FQSV9TT1VSQ0VNQVBfSU1QT1JUX19fIGZyb20gXCIuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L3J1bnRpbWUvc291cmNlTWFwcy5qc1wiO1xuaW1wb3J0IF9fX0NTU19MT0FERVJfQVBJX0lNUE9SVF9fXyBmcm9tIFwiLi4vbm9kZV9tb2R1bGVzL2Nzcy1sb2FkZXIvZGlzdC9ydW50aW1lL2FwaS5qc1wiO1xudmFyIF9fX0NTU19MT0FERVJfRVhQT1JUX19fID0gX19fQ1NTX0xPQURFUl9BUElfSU1QT1JUX19fKF9fX0NTU19MT0FERVJfQVBJX1NPVVJDRU1BUF9JTVBPUlRfX18pO1xuLy8gTW9kdWxlXG5fX19DU1NfTE9BREVSX0VYUE9SVF9fXy5wdXNoKFttb2R1bGUuaWQsIGAvKiBGbG9hdGluZyB2YWx1ZSBkaXNwbGF5IGZvciBncm91cCBjYW52YXMgZHJhZyAqL1xyXG4uZmctdmFsdWUtZmxvYXQge1xyXG4gICAgYmFja2dyb3VuZDogIzIyMjtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzRhOTBlMjtcclxuICAgIGJvcmRlci1yYWRpdXM6IDZweDtcclxuICAgIHBhZGRpbmc6IDJweCAxMHB4O1xyXG4gICAgZm9udC1zaXplOiAxLjFyZW07XHJcbiAgICBmb250LWZhbWlseTogaW5oZXJpdDtcclxuICAgIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsMCwwLDAuMjUpO1xyXG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICB6LWluZGV4OiAxMDAwO1xyXG4gICAgdXNlci1zZWxlY3Q6IG5vbmU7XHJcbiAgICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMXM7XHJcbiAgICBvcGFjaXR5OiAwLjk1O1xyXG59XHJcbmJvZHkge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzFhMWExYTtcclxuICAgIGNvbG9yOiAjZjBmMGYwO1xyXG4gICAgZm9udC1mYW1pbHk6IC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgJ1NlZ29lIFVJJywgUm9ib3RvLCBIZWx2ZXRpY2EsIEFyaWFsLCBzYW5zLXNlcmlmO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gICAgcGFkZGluZzogMnJlbTtcclxufVxyXG5cclxuLmNvbnRhaW5lciB7XHJcbiAgICB3aWR0aDogOTUlO1xyXG4gICAgbWF4LXdpZHRoOiAxNjAwcHg7XHJcbn1cclxuXHJcbmgxLCBoMiwgaDMge1xyXG4gICAgY29sb3I6ICM0YTkwZTI7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgIzRhOTBlMjtcclxuICAgIHBhZGRpbmctYm90dG9tOiA4cHg7XHJcbn1cclxuXHJcbi5tb2RlLXNlbGVjdG9yIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDJyZW07XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuXHJcbi5tb2RlLXNlbGVjdG9yIGxhYmVsIHtcclxuICAgIG1hcmdpbjogMCAxcmVtO1xyXG4gICAgZm9udC1zaXplOiAxLjJyZW07XHJcbn1cclxuXHJcbi5jYWxjdWxhdG9yLXZpZXcge1xyXG4gICAgLyogZGlzcGxheTogbm9uZTsgKi8gLyogTWFuYWdlZCBieSBKUyAqL1xyXG59XHJcblxyXG4ubWFpbi1jb250ZW50IHtcclxuICAgIGRpc3BsYXk6IGdyaWQ7XHJcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxZnIgMmZyO1xyXG4gICAgZ2FwOiAycmVtO1xyXG59XHJcblxyXG4uY29udHJvbHMtc2VjdGlvbiwgLm9wZXJhdGlvbnMtc2VjdGlvbiwgLnJlc3VsdHMtc2VjdGlvbiB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMmEyYTJhO1xyXG4gICAgcGFkZGluZzogMS41cmVtO1xyXG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gICAgYm94LXNoYWRvdzogMCAycHggMTBweCByZ2JhKDAsMCwwLDAuNSk7XHJcbn1cclxuXHJcbi5pbnB1dC1ncm91cCB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxcmVtO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGdhcDogMC41cmVtO1xyXG59XHJcblxyXG5pbnB1dFt0eXBlPVwibnVtYmVyXCJdIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMzYTNhM2E7XHJcbiAgICBjb2xvcjogI2YwZjBmMDtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkICM1NTU7XHJcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgICBwYWRkaW5nOiAwLjVyZW07XHJcbiAgICB3aWR0aDogMTAwcHg7XHJcbn1cclxuXHJcbmJ1dHRvbiB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNGE5MGUyO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgcGFkZGluZzogMC41cmVtIDFyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuMnM7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxuICAgIG1hcmdpbi1ib3R0b206IDAuNXJlbTtcclxufVxyXG5cclxuYnV0dG9uOmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMzNTdhYmQ7XHJcbn1cclxuXHJcbi5kZWxldGUtYnRuIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNjMDM5MmI7XHJcbn1cclxuXHJcbi5kZWxldGUtYnRuOmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNlNzRjM2M7XHJcbn1cclxuXHJcbi5yZXN1bHRzLXNlY3Rpb24gaDIsIC5yZXN1bHRzLXNlY3Rpb24gaDMge1xyXG4gICAgbWFyZ2luLXRvcDogMS41cmVtO1xyXG59XHJcblxyXG4ucmVzdWx0cy1zZWN0aW9uIGgyOmZpcnN0LWNoaWxkLCAucmVzdWx0cy1zZWN0aW9uIGgzOmZpcnN0LWNoaWxkIHtcclxuICAgIG1hcmdpbi10b3A6IDA7XHJcbn1cclxuXHJcbmNhbnZhcyB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMWUxZTFlO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMC41cmVtO1xyXG59XHJcblxyXG4ubnVtZXJpYy1yZXN1bHQge1xyXG4gICAgbWFyZ2luLXRvcDogMXJlbTtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMxZTFlMWU7XHJcbiAgICBwYWRkaW5nOiAxcmVtO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcclxuICAgIG1pbi1oZWlnaHQ6IDUwcHg7XHJcbiAgICB3aGl0ZS1zcGFjZTogcHJlLXdyYXA7XHJcbiAgICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XHJcbn1cclxuXHJcbi5lbnRpdHktbGlzdCB7XHJcbiAgICBtYXJnaW4tdG9wOiAxcmVtO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzFlMWUxZTtcclxuICAgIHBhZGRpbmc6IDFyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjNDQ0O1xyXG4gICAgbWluLWhlaWdodDogMTAwcHg7XHJcbn1cclxuXHJcbi5jYW52YXMtaGVhZGVyIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gICAgbWFyZ2luLXRvcDogMS41cmVtO1xyXG59XHJcblxyXG4uY2FudmFzLWhlYWRlcjpmaXJzdC1jaGlsZCB7XHJcbiAgICBtYXJnaW4tdG9wOiAwO1xyXG59XHJcblxyXG4uY2FudmFzLWhlYWRlciBoMiB7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBib3JkZXItYm90dG9tOiBub25lO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDA7XHJcbn1cclxuXHJcbi56b29tLWNvbnRyb2xzIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBnYXA6IDAuMjVyZW07XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG59XHJcblxyXG4uem9vbS1jb250cm9scyBidXR0b24ge1xyXG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gICAgcGFkZGluZzogMC4yNXJlbSAwLjdyZW07XHJcbiAgICBtYXJnaW4tYm90dG9tOiAwO1xyXG4gICAgZm9udC1zaXplOiAxcmVtO1xyXG4gICAgbGluZS1oZWlnaHQ6IDEuMjtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMzYTRhNmE7XHJcbiAgICBtaW4td2lkdGg6IDJyZW07XHJcbn1cclxuXHJcbi56b29tLWNvbnRyb2xzIGJ1dHRvbjpob3ZlciB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNGE1YThhO1xyXG59XHJcblxyXG4vKiDilIDilIAgRnJlcXVlbmN5IEdyb3VwIENhbGN1bGF0b3Ig4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAICovXHJcblxyXG4uZnJlcWdyb3VwLWxheW91dCB7XHJcbiAgICBkaXNwbGF5OiBncmlkO1xyXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyIDJmcjtcclxuICAgIGdhcDogMnJlbTtcclxufVxyXG5cclxuLmZyZXFncm91cC1saXN0LXBhbmVsLFxyXG4uZnJlcWdyb3VwLWVkaXRvci1wYW5lbCxcclxuLmZyZXFncm91cC1yZXN1bHRzLXBhbmVsIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMyYTJhMmE7XHJcbiAgICBwYWRkaW5nOiAxLjVyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDJweCAxMHB4IHJnYmEoMCwwLDAsMC41KTtcclxufVxyXG5cclxuLmZnLWdyb3VwLWxpc3Qge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBnYXA6IDAuNHJlbTtcclxuICAgIG1hcmdpbi10b3A6IDAuNXJlbTtcclxuICAgIG1pbi1oZWlnaHQ6IDgwcHg7XHJcbiAgICBtYXgtaGVpZ2h0OiAzMDBweDtcclxuICAgIG92ZXJmbG93LXk6IGF1dG87XHJcbn1cclxuXHJcbi5mZy1ncm91cC1pdGVtIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgZ2FwOiAwLjVyZW07XHJcbiAgICBiYWNrZ3JvdW5kOiAjMWUxZTFlO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgIHBhZGRpbmc6IDAuNHJlbSAwLjdyZW07XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuMTVzLCBib3JkZXItY29sb3IgMC4xNXM7XHJcbn1cclxuXHJcbi5mZy1ncm91cC1pdGVtOmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQ6ICMyZTJlMmU7XHJcbn1cclxuXHJcbi5mZy1ncm91cC1pdGVtLnNlbGVjdGVkLXByaW1hcnkge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjNGE5MGUyO1xyXG4gICAgYmFja2dyb3VuZDogIzFhMmEzYTtcclxufVxyXG5cclxuLmZnLWdyb3VwLWl0ZW0uc2VsZWN0ZWQtc2Vjb25kYXJ5IHtcclxuICAgIGJvcmRlci1jb2xvcjogI2YzOWMxMjtcclxuICAgIGJhY2tncm91bmQ6ICMyYTFlMGE7XHJcbn1cclxuXHJcbi5mZy1ncm91cC1pdGVtIC5mZy1ncm91cC1sYWJlbCB7XHJcbiAgICBmbGV4OiAxO1xyXG4gICAgZm9udC1zaXplOiAwLjk1cmVtO1xyXG4gICAgb3V0bGluZTogbm9uZTtcclxuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgY29sb3I6ICNmMGYwZjA7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbn1cclxuXHJcbi5mZy1ncm91cC1pdGVtIC5mZy1ncm91cC1sYWJlbDpmb2N1cyB7XHJcbiAgICBiYWNrZ3JvdW5kOiAjM2EzYTNhO1xyXG4gICAgYm9yZGVyLXJhZGl1czogM3B4O1xyXG4gICAgcGFkZGluZzogMCA0cHg7XHJcbiAgICBjdXJzb3I6IHRleHQ7XHJcbn1cclxuXHJcbi5mZy1ncm91cC1pdGVtIC5mZy1ncm91cC1tZXRhIHtcclxuICAgIGZvbnQtc2l6ZTogMC43NXJlbTtcclxuICAgIGNvbG9yOiAjODg4O1xyXG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxufVxyXG5cclxuLmZnLWdyb3VwLWF1dG9tZXJnZS1sYWJlbCB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGdhcDogMnB4O1xyXG4gICAgZm9udC1zaXplOiAwLjcycmVtO1xyXG4gICAgY29sb3I6ICNhYWE7XHJcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgbWFyZ2luLWxlZnQ6IDRweDtcclxuICAgIGZsZXgtc2hyaW5rOiAwO1xyXG59XHJcblxyXG4uZmctZ3JvdXAtYXV0b21lcmdlLWxhYmVsOmhhcyguZmctZ3JvdXAtYXV0b21lcmdlLWNiOmNoZWNrZWQpIHtcclxuICAgIGNvbG9yOiAjNGE5MGUyO1xyXG59XHJcblxyXG4uZmctZ3JvdXAtYXV0b21lcmdlLWNiIHtcclxuICAgIHdpZHRoOiAxM3B4O1xyXG4gICAgaGVpZ2h0OiAxM3B4O1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgYWNjZW50LWNvbG9yOiAjNGE5MGUyO1xyXG4gICAgZmxleC1zaHJpbms6IDA7XHJcbn1cclxuXHJcbi5mZy1ncm91cC1jYiB7XHJcbiAgICBmbGV4LXNocmluazogMDtcclxuICAgIHdpZHRoOiAxNnB4O1xyXG4gICAgaGVpZ2h0OiAxNnB4O1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgYWNjZW50LWNvbG9yOiAjNGE5MGUyO1xyXG59XHJcblxyXG4uZmctY2FudmFzLWJsb2NrIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDEuNXJlbTtcclxufVxyXG5cclxuLmZnLWNhbnZhcy1ibG9jay1oZWFkZXIge1xyXG4gICAgZm9udC1zaXplOiAwLjlyZW07XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgY29sb3I6ICM0YTkwZTI7XHJcbiAgICBwYWRkaW5nOiAwLjNyZW0gMDtcclxuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjNDQ0O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMC4yNXJlbTtcclxufVxyXG5cclxuLmZnLWdyb3VwLWNhbnZhcyB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMWUxZTFlO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWFyZ2luLXRvcDogMC4yNXJlbTtcclxufVxyXG5cclxuLmZnLWhpbnQge1xyXG4gICAgZm9udC1zaXplOiAwLjgycmVtO1xyXG4gICAgY29sb3I6ICM4ODg7XHJcbiAgICBtYXJnaW46IDAuM3JlbSAwIDAuNnJlbSAwO1xyXG59XHJcblxyXG4uZmctY29udGFpbnMtcmVzdWx0IHtcclxuICAgIG1hcmdpbi10b3A6IDAuNXJlbTtcclxuICAgIHBhZGRpbmc6IDAuNHJlbSAwLjdyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgICBiYWNrZ3JvdW5kOiAjMWUxZTFlO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcclxuICAgIGZvbnQtc2l6ZTogMC45cmVtO1xyXG4gICAgbWluLWhlaWdodDogMnJlbTtcclxufVxyXG5cclxuaW5wdXRbdHlwZT1cInRleHRcIl0ge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzNhM2EzYTtcclxuICAgIGNvbG9yOiAjZjBmMGYwO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzU1NTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgIHBhZGRpbmc6IDAuNXJlbTtcclxufVxyXG5gLCBcIlwiLHtcInZlcnNpb25cIjozLFwic291cmNlc1wiOltcIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMuY3NzXCJdLFwibmFtZXNcIjpbXSxcIm1hcHBpbmdzXCI6XCJBQUFBLGlEQUFpRDtBQUNqRDtJQUNJLGdCQUFnQjtJQUNoQixXQUFXO0lBQ1gseUJBQXlCO0lBQ3pCLGtCQUFrQjtJQUNsQixpQkFBaUI7SUFDakIsaUJBQWlCO0lBQ2pCLG9CQUFvQjtJQUNwQixzQ0FBc0M7SUFDdEMsb0JBQW9CO0lBQ3BCLGVBQWU7SUFDZixhQUFhO0lBQ2IsaUJBQWlCO0lBQ2pCLHdCQUF3QjtJQUN4QixhQUFhO0FBQ2pCO0FBQ0E7SUFDSSx5QkFBeUI7SUFDekIsY0FBYztJQUNkLGdHQUFnRztJQUNoRyxhQUFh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Q2xCLGNBQWM7SUFDZCxZQUFZO0FBQ2hCOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCxtQkFBbUI7QUFDdkI7O0FBRUE7SUFDSSxhQUFhO0lBQ2IsbUJBQW1CO0lBQ25CLFFBQVE7SUFDUixrQkFBa0I7SUFDbEIsV0FBVztJQUNYLG1CQUFtQjtJQUNuQixlQUFlO0lBQ2YsZ0JBQWdCO0lBQ2hCLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxjQUFjO0FBQ2xCOztBQUVBO0lBQ0ksV0FBVztJQUNYLFlBQVk7SUFDWixlQUFlO0lBQ2YscUJBQXFCO0lBQ3JCLGNBQWM7QUFDbEI7O0FBRUE7SUFDSSxjQUFjO0lBQ2QsV0FBVztJQUNYLFlBQVk7SUFDWixlQUFlO0lBQ2YscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0kscUJBQXFCO0FBQ3pCOztBQUVBO0lBQ0ksaUJBQWlCO0lBQ2pCLGdCQUFnQjtJQUNoQixjQUFjO0lBQ2QsaUJBQWlCO0lBQ2pCLDZCQUE2QjtJQUM3QixzQkFBc0I7QUFDMUI7O0FBRUE7SUFDSSx5QkFBeUI7SUFDekIsc0JBQXNCO0lBQ3RCLGtCQUFrQjtJQUNsQixXQUFXO0lBQ1gsbUJBQW1CO0FBQ3ZCOztBQUVBO0lBQ0ksa0JBQWtCO0lBQ2xCLFdBQVc7SUFDWCx5QkFBeUI7QUFDN0I7O0FBRUE7SUFDSSxrQkFBa0I7SUFDbEIsc0JBQXNCO0lBQ3RCLGtCQUFrQjtJQUNsQixtQkFBbUI7SUFDbkIsc0JBQXNCO0lBQ3RCLGlCQUFpQjtJQUNqQixnQkFBZ0I7QUFDcEI7O0FBRUE7SUFDSSx5QkFBeUI7SUFDekIsY0FBYztJQUNkLHNCQUFzQjtJQUN0QixrQkFBa0I7SUFDbEIsZUFBZTtBQUNuQlwiLFwic291cmNlc0NvbnRlbnRcIjpbXCIvKiBGbG9hdGluZyB2YWx1ZSBkaXNwbGF5IGZvciBncm91cCBjYW52YXMgZHJhZyAqL1xcclxcbi5mZy12YWx1ZS1mbG9hdCB7XFxyXFxuICAgIGJhY2tncm91bmQ6ICMyMjI7XFxyXFxuICAgIGNvbG9yOiAjZmZmO1xcclxcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjNGE5MGUyO1xcclxcbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XFxyXFxuICAgIHBhZGRpbmc6IDJweCAxMHB4O1xcclxcbiAgICBmb250LXNpemU6IDEuMXJlbTtcXHJcXG4gICAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XFxyXFxuICAgIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsMCwwLDAuMjUpO1xcclxcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcXHJcXG4gICAgcG9zaXRpb246IGZpeGVkO1xcclxcbiAgICB6LWluZGV4OiAxMDAwO1xcclxcbiAgICB1c2VyLXNlbGVjdDogbm9uZTtcXHJcXG4gICAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjFzO1xcclxcbiAgICBvcGFjaXR5OiAwLjk1O1xcclxcbn1cXHJcXG5ib2R5IHtcXHJcXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzFhMWExYTtcXHJcXG4gICAgY29sb3I6ICNmMGYwZjA7XFxyXFxuICAgIGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZjtcXHJcXG4gICAgZGlzcGxheTogZmxleDtcXHJcXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxyXFxuICAgIHBhZGRpbmc6IDJyZW07XFxyXFxufVxcclxcblxcclxcbi5jb250YWluZXIge1xcclxcbiAgICB3aWR0aDogOTUlO1xcclxcbiAgICBtYXgtd2lkdGg6IDE2MDBweDtcXHJcXG59XFxyXFxuXFxyXFxuaDEsIGgyLCBoMyB7XFxyXFxuICAgIGNvbG9yOiAjNGE5MGUyO1xcclxcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgIzRhOTBlMjtcXHJcXG4gICAgcGFkZGluZy1ib3R0b206IDhweDtcXHJcXG59XFxyXFxuXFxyXFxuLm1vZGUtc2VsZWN0b3Ige1xcclxcbiAgICBtYXJnaW4tYm90dG9tOiAycmVtO1xcclxcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XFxyXFxufVxcclxcblxcclxcbi5tb2RlLXNlbGVjdG9yIGxhYmVsIHtcXHJcXG4gICAgbWFyZ2luOiAwIDFyZW07XFxyXFxuICAgIGZvbnQtc2l6ZTogMS4ycmVtO1xcclxcbn1cXHJcXG5cXHJcXG4uY2FsY3VsYXRvci12aWV3IHtcXHJcXG4gICAgLyogZGlzcGxheTogbm9uZTsgKi8gLyogTWFuYWdlZCBieSBKUyAqL1xcclxcbn1cXHJcXG5cXHJcXG4ubWFpbi1jb250ZW50IHtcXHJcXG4gICAgZGlzcGxheTogZ3JpZDtcXHJcXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyIDJmcjtcXHJcXG4gICAgZ2FwOiAycmVtO1xcclxcbn1cXHJcXG5cXHJcXG4uY29udHJvbHMtc2VjdGlvbiwgLm9wZXJhdGlvbnMtc2VjdGlvbiwgLnJlc3VsdHMtc2VjdGlvbiB7XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICMyYTJhMmE7XFxyXFxuICAgIHBhZGRpbmc6IDEuNXJlbTtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xcclxcbiAgICBib3gtc2hhZG93OiAwIDJweCAxMHB4IHJnYmEoMCwwLDAsMC41KTtcXHJcXG59XFxyXFxuXFxyXFxuLmlucHV0LWdyb3VwIHtcXHJcXG4gICAgbWFyZ2luLWJvdHRvbTogMXJlbTtcXHJcXG4gICAgZGlzcGxheTogZmxleDtcXHJcXG4gICAgZ2FwOiAwLjVyZW07XFxyXFxufVxcclxcblxcclxcbmlucHV0W3R5cGU9XFxcIm51bWJlclxcXCJdIHtcXHJcXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzNhM2EzYTtcXHJcXG4gICAgY29sb3I6ICNmMGYwZjA7XFxyXFxuICAgIGJvcmRlcjogMXB4IHNvbGlkICM1NTU7XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcXHJcXG4gICAgcGFkZGluZzogMC41cmVtO1xcclxcbiAgICB3aWR0aDogMTAwcHg7XFxyXFxufVxcclxcblxcclxcbmJ1dHRvbiB7XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICM0YTkwZTI7XFxyXFxuICAgIGNvbG9yOiB3aGl0ZTtcXHJcXG4gICAgYm9yZGVyOiBub25lO1xcclxcbiAgICBwYWRkaW5nOiAwLjVyZW0gMXJlbTtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xcclxcbiAgICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxuICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4ycztcXHJcXG4gICAgZGlzcGxheTogYmxvY2s7XFxyXFxuICAgIG1hcmdpbi1ib3R0b206IDAuNXJlbTtcXHJcXG59XFxyXFxuXFxyXFxuYnV0dG9uOmhvdmVyIHtcXHJcXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzM1N2FiZDtcXHJcXG59XFxyXFxuXFxyXFxuLmRlbGV0ZS1idG4ge1xcclxcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjYzAzOTJiO1xcclxcbn1cXHJcXG5cXHJcXG4uZGVsZXRlLWJ0bjpob3ZlciB7XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICNlNzRjM2M7XFxyXFxufVxcclxcblxcclxcbi5yZXN1bHRzLXNlY3Rpb24gaDIsIC5yZXN1bHRzLXNlY3Rpb24gaDMge1xcclxcbiAgICBtYXJnaW4tdG9wOiAxLjVyZW07XFxyXFxufVxcclxcblxcclxcbi5yZXN1bHRzLXNlY3Rpb24gaDI6Zmlyc3QtY2hpbGQsIC5yZXN1bHRzLXNlY3Rpb24gaDM6Zmlyc3QtY2hpbGQge1xcclxcbiAgICBtYXJnaW4tdG9wOiAwO1xcclxcbn1cXHJcXG5cXHJcXG5jYW52YXMge1xcclxcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMWUxZTFlO1xcclxcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjNDQ0O1xcclxcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XFxyXFxuICAgIHdpZHRoOiAxMDAlO1xcclxcbiAgICBtYXJnaW4tdG9wOiAwLjVyZW07XFxyXFxufVxcclxcblxcclxcbi5udW1lcmljLXJlc3VsdCB7XFxyXFxuICAgIG1hcmdpbi10b3A6IDFyZW07XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICMxZTFlMWU7XFxyXFxuICAgIHBhZGRpbmc6IDFyZW07XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcXHJcXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcXHJcXG4gICAgbWluLWhlaWdodDogNTBweDtcXHJcXG4gICAgd2hpdGUtc3BhY2U6IHByZS13cmFwO1xcclxcbiAgICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XFxyXFxufVxcclxcblxcclxcbi5lbnRpdHktbGlzdCB7XFxyXFxuICAgIG1hcmdpbi10b3A6IDFyZW07XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICMxZTFlMWU7XFxyXFxuICAgIHBhZGRpbmc6IDFyZW07XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcXHJcXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcXHJcXG4gICAgbWluLWhlaWdodDogMTAwcHg7XFxyXFxufVxcclxcblxcclxcbi5jYW52YXMtaGVhZGVyIHtcXHJcXG4gICAgZGlzcGxheTogZmxleDtcXHJcXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xcclxcbiAgICBtYXJnaW4tdG9wOiAxLjVyZW07XFxyXFxufVxcclxcblxcclxcbi5jYW52YXMtaGVhZGVyOmZpcnN0LWNoaWxkIHtcXHJcXG4gICAgbWFyZ2luLXRvcDogMDtcXHJcXG59XFxyXFxuXFxyXFxuLmNhbnZhcy1oZWFkZXIgaDIge1xcclxcbiAgICBtYXJnaW46IDA7XFxyXFxuICAgIGJvcmRlci1ib3R0b206IG5vbmU7XFxyXFxuICAgIHBhZGRpbmctYm90dG9tOiAwO1xcclxcbn1cXHJcXG5cXHJcXG4uem9vbS1jb250cm9scyB7XFxyXFxuICAgIGRpc3BsYXk6IGZsZXg7XFxyXFxuICAgIGdhcDogMC4yNXJlbTtcXHJcXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXHJcXG59XFxyXFxuXFxyXFxuLnpvb20tY29udHJvbHMgYnV0dG9uIHtcXHJcXG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xcclxcbiAgICBwYWRkaW5nOiAwLjI1cmVtIDAuN3JlbTtcXHJcXG4gICAgbWFyZ2luLWJvdHRvbTogMDtcXHJcXG4gICAgZm9udC1zaXplOiAxcmVtO1xcclxcbiAgICBsaW5lLWhlaWdodDogMS4yO1xcclxcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM2E0YTZhO1xcclxcbiAgICBtaW4td2lkdGg6IDJyZW07XFxyXFxufVxcclxcblxcclxcbi56b29tLWNvbnRyb2xzIGJ1dHRvbjpob3ZlciB7XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICM0YTVhOGE7XFxyXFxufVxcclxcblxcclxcbi8qIOKUgOKUgCBGcmVxdWVuY3kgR3JvdXAgQ2FsY3VsYXRvciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIAgKi9cXHJcXG5cXHJcXG4uZnJlcWdyb3VwLWxheW91dCB7XFxyXFxuICAgIGRpc3BsYXk6IGdyaWQ7XFxyXFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmciAyZnI7XFxyXFxuICAgIGdhcDogMnJlbTtcXHJcXG59XFxyXFxuXFxyXFxuLmZyZXFncm91cC1saXN0LXBhbmVsLFxcclxcbi5mcmVxZ3JvdXAtZWRpdG9yLXBhbmVsLFxcclxcbi5mcmVxZ3JvdXAtcmVzdWx0cy1wYW5lbCB7XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICMyYTJhMmE7XFxyXFxuICAgIHBhZGRpbmc6IDEuNXJlbTtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xcclxcbiAgICBib3gtc2hhZG93OiAwIDJweCAxMHB4IHJnYmEoMCwwLDAsMC41KTtcXHJcXG59XFxyXFxuXFxyXFxuLmZnLWdyb3VwLWxpc3Qge1xcclxcbiAgICBkaXNwbGF5OiBmbGV4O1xcclxcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xcclxcbiAgICBnYXA6IDAuNHJlbTtcXHJcXG4gICAgbWFyZ2luLXRvcDogMC41cmVtO1xcclxcbiAgICBtaW4taGVpZ2h0OiA4MHB4O1xcclxcbiAgICBtYXgtaGVpZ2h0OiAzMDBweDtcXHJcXG4gICAgb3ZlcmZsb3cteTogYXV0bztcXHJcXG59XFxyXFxuXFxyXFxuLmZnLWdyb3VwLWl0ZW0ge1xcclxcbiAgICBkaXNwbGF5OiBmbGV4O1xcclxcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgICBnYXA6IDAuNXJlbTtcXHJcXG4gICAgYmFja2dyb3VuZDogIzFlMWUxZTtcXHJcXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xcclxcbiAgICBwYWRkaW5nOiAwLjRyZW0gMC43cmVtO1xcclxcbiAgICBjdXJzb3I6IHBvaW50ZXI7XFxyXFxuICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4xNXMsIGJvcmRlci1jb2xvciAwLjE1cztcXHJcXG59XFxyXFxuXFxyXFxuLmZnLWdyb3VwLWl0ZW06aG92ZXIge1xcclxcbiAgICBiYWNrZ3JvdW5kOiAjMmUyZTJlO1xcclxcbn1cXHJcXG5cXHJcXG4uZmctZ3JvdXAtaXRlbS5zZWxlY3RlZC1wcmltYXJ5IHtcXHJcXG4gICAgYm9yZGVyLWNvbG9yOiAjNGE5MGUyO1xcclxcbiAgICBiYWNrZ3JvdW5kOiAjMWEyYTNhO1xcclxcbn1cXHJcXG5cXHJcXG4uZmctZ3JvdXAtaXRlbS5zZWxlY3RlZC1zZWNvbmRhcnkge1xcclxcbiAgICBib3JkZXItY29sb3I6ICNmMzljMTI7XFxyXFxuICAgIGJhY2tncm91bmQ6ICMyYTFlMGE7XFxyXFxufVxcclxcblxcclxcbi5mZy1ncm91cC1pdGVtIC5mZy1ncm91cC1sYWJlbCB7XFxyXFxuICAgIGZsZXg6IDE7XFxyXFxuICAgIGZvbnQtc2l6ZTogMC45NXJlbTtcXHJcXG4gICAgb3V0bGluZTogbm9uZTtcXHJcXG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XFxyXFxuICAgIGJvcmRlcjogbm9uZTtcXHJcXG4gICAgY29sb3I6ICNmMGYwZjA7XFxyXFxuICAgIGN1cnNvcjogcG9pbnRlcjtcXHJcXG59XFxyXFxuXFxyXFxuLmZnLWdyb3VwLWl0ZW0gLmZnLWdyb3VwLWxhYmVsOmZvY3VzIHtcXHJcXG4gICAgYmFja2dyb3VuZDogIzNhM2EzYTtcXHJcXG4gICAgYm9yZGVyLXJhZGl1czogM3B4O1xcclxcbiAgICBwYWRkaW5nOiAwIDRweDtcXHJcXG4gICAgY3Vyc29yOiB0ZXh0O1xcclxcbn1cXHJcXG5cXHJcXG4uZmctZ3JvdXAtaXRlbSAuZmctZ3JvdXAtbWV0YSB7XFxyXFxuICAgIGZvbnQtc2l6ZTogMC43NXJlbTtcXHJcXG4gICAgY29sb3I6ICM4ODg7XFxyXFxuICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XFxyXFxufVxcclxcblxcclxcbi5mZy1ncm91cC1hdXRvbWVyZ2UtbGFiZWwge1xcclxcbiAgICBkaXNwbGF5OiBmbGV4O1xcclxcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xcclxcbiAgICBnYXA6IDJweDtcXHJcXG4gICAgZm9udC1zaXplOiAwLjcycmVtO1xcclxcbiAgICBjb2xvcjogI2FhYTtcXHJcXG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcXHJcXG4gICAgY3Vyc29yOiBwb2ludGVyO1xcclxcbiAgICBtYXJnaW4tbGVmdDogNHB4O1xcclxcbiAgICBmbGV4LXNocmluazogMDtcXHJcXG59XFxyXFxuXFxyXFxuLmZnLWdyb3VwLWF1dG9tZXJnZS1sYWJlbDpoYXMoLmZnLWdyb3VwLWF1dG9tZXJnZS1jYjpjaGVja2VkKSB7XFxyXFxuICAgIGNvbG9yOiAjNGE5MGUyO1xcclxcbn1cXHJcXG5cXHJcXG4uZmctZ3JvdXAtYXV0b21lcmdlLWNiIHtcXHJcXG4gICAgd2lkdGg6IDEzcHg7XFxyXFxuICAgIGhlaWdodDogMTNweDtcXHJcXG4gICAgY3Vyc29yOiBwb2ludGVyO1xcclxcbiAgICBhY2NlbnQtY29sb3I6ICM0YTkwZTI7XFxyXFxuICAgIGZsZXgtc2hyaW5rOiAwO1xcclxcbn1cXHJcXG5cXHJcXG4uZmctZ3JvdXAtY2Ige1xcclxcbiAgICBmbGV4LXNocmluazogMDtcXHJcXG4gICAgd2lkdGg6IDE2cHg7XFxyXFxuICAgIGhlaWdodDogMTZweDtcXHJcXG4gICAgY3Vyc29yOiBwb2ludGVyO1xcclxcbiAgICBhY2NlbnQtY29sb3I6ICM0YTkwZTI7XFxyXFxufVxcclxcblxcclxcbi5mZy1jYW52YXMtYmxvY2sge1xcclxcbiAgICBtYXJnaW4tYm90dG9tOiAxLjVyZW07XFxyXFxufVxcclxcblxcclxcbi5mZy1jYW52YXMtYmxvY2staGVhZGVyIHtcXHJcXG4gICAgZm9udC1zaXplOiAwLjlyZW07XFxyXFxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XFxyXFxuICAgIGNvbG9yOiAjNGE5MGUyO1xcclxcbiAgICBwYWRkaW5nOiAwLjNyZW0gMDtcXHJcXG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICM0NDQ7XFxyXFxuICAgIG1hcmdpbi1ib3R0b206IDAuMjVyZW07XFxyXFxufVxcclxcblxcclxcbi5mZy1ncm91cC1jYW52YXMge1xcclxcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMWUxZTFlO1xcclxcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjNDQ0O1xcclxcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XFxyXFxuICAgIHdpZHRoOiAxMDAlO1xcclxcbiAgICBtYXJnaW4tdG9wOiAwLjI1cmVtO1xcclxcbn1cXHJcXG5cXHJcXG4uZmctaGludCB7XFxyXFxuICAgIGZvbnQtc2l6ZTogMC44MnJlbTtcXHJcXG4gICAgY29sb3I6ICM4ODg7XFxyXFxuICAgIG1hcmdpbjogMC4zcmVtIDAgMC42cmVtIDA7XFxyXFxufVxcclxcblxcclxcbi5mZy1jb250YWlucy1yZXN1bHQge1xcclxcbiAgICBtYXJnaW4tdG9wOiAwLjVyZW07XFxyXFxuICAgIHBhZGRpbmc6IDAuNHJlbSAwLjdyZW07XFxyXFxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcXHJcXG4gICAgYmFja2dyb3VuZDogIzFlMWUxZTtcXHJcXG4gICAgYm9yZGVyOiAxcHggc29saWQgIzQ0NDtcXHJcXG4gICAgZm9udC1zaXplOiAwLjlyZW07XFxyXFxuICAgIG1pbi1oZWlnaHQ6IDJyZW07XFxyXFxufVxcclxcblxcclxcbmlucHV0W3R5cGU9XFxcInRleHRcXFwiXSB7XFxyXFxuICAgIGJhY2tncm91bmQtY29sb3I6ICMzYTNhM2E7XFxyXFxuICAgIGNvbG9yOiAjZjBmMGYwO1xcclxcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjNTU1O1xcclxcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XFxyXFxuICAgIHBhZGRpbmc6IDAuNXJlbTtcXHJcXG59XFxyXFxuXCJdLFwic291cmNlUm9vdFwiOlwiXCJ9XSk7XG4vLyBFeHBvcnRzXG5leHBvcnQgZGVmYXVsdCBfX19DU1NfTE9BREVSX0VYUE9SVF9fXztcbiIsIlwidXNlIHN0cmljdFwiO1xuXG4vKlxuICBNSVQgTGljZW5zZSBodHRwOi8vd3d3Lm9wZW5zb3VyY2Uub3JnL2xpY2Vuc2VzL21pdC1saWNlbnNlLnBocFxuICBBdXRob3IgVG9iaWFzIEtvcHBlcnMgQHNva3JhXG4qL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoY3NzV2l0aE1hcHBpbmdUb1N0cmluZykge1xuICB2YXIgbGlzdCA9IFtdO1xuXG4gIC8vIHJldHVybiB0aGUgbGlzdCBvZiBtb2R1bGVzIGFzIGNzcyBzdHJpbmdcbiAgbGlzdC50b1N0cmluZyA9IGZ1bmN0aW9uIHRvU3RyaW5nKCkge1xuICAgIHJldHVybiB0aGlzLm1hcChmdW5jdGlvbiAoaXRlbSkge1xuICAgICAgdmFyIGNvbnRlbnQgPSBcIlwiO1xuICAgICAgdmFyIG5lZWRMYXllciA9IHR5cGVvZiBpdGVtWzVdICE9PSBcInVuZGVmaW5lZFwiO1xuICAgICAgaWYgKGl0ZW1bNF0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIkBtZWRpYSBcIi5jb25jYXQoaXRlbVsyXSwgXCIge1wiKTtcbiAgICAgIH1cbiAgICAgIGlmIChuZWVkTGF5ZXIpIHtcbiAgICAgICAgY29udGVudCArPSBcIkBsYXllclwiLmNvbmNhdChpdGVtWzVdLmxlbmd0aCA+IDAgPyBcIiBcIi5jb25jYXQoaXRlbVs1XSkgOiBcIlwiLCBcIiB7XCIpO1xuICAgICAgfVxuICAgICAgY29udGVudCArPSBjc3NXaXRoTWFwcGluZ1RvU3RyaW5nKGl0ZW0pO1xuICAgICAgaWYgKG5lZWRMYXllcikge1xuICAgICAgICBjb250ZW50ICs9IFwifVwiO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW1bMl0pIHtcbiAgICAgICAgY29udGVudCArPSBcIn1cIjtcbiAgICAgIH1cbiAgICAgIGlmIChpdGVtWzRdKSB7XG4gICAgICAgIGNvbnRlbnQgKz0gXCJ9XCI7XG4gICAgICB9XG4gICAgICByZXR1cm4gY29udGVudDtcbiAgICB9KS5qb2luKFwiXCIpO1xuICB9O1xuXG4gIC8vIGltcG9ydCBhIGxpc3Qgb2YgbW9kdWxlcyBpbnRvIHRoZSBsaXN0XG4gIGxpc3QuaSA9IGZ1bmN0aW9uIGkobW9kdWxlcywgbWVkaWEsIGRlZHVwZSwgc3VwcG9ydHMsIGxheWVyKSB7XG4gICAgaWYgKHR5cGVvZiBtb2R1bGVzID09PSBcInN0cmluZ1wiKSB7XG4gICAgICBtb2R1bGVzID0gW1tudWxsLCBtb2R1bGVzLCB1bmRlZmluZWRdXTtcbiAgICB9XG4gICAgdmFyIGFscmVhZHlJbXBvcnRlZE1vZHVsZXMgPSB7fTtcbiAgICBpZiAoZGVkdXBlKSB7XG4gICAgICBmb3IgKHZhciBrID0gMDsgayA8IHRoaXMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgdmFyIGlkID0gdGhpc1trXVswXTtcbiAgICAgICAgaWYgKGlkICE9IG51bGwpIHtcbiAgICAgICAgICBhbHJlYWR5SW1wb3J0ZWRNb2R1bGVzW2lkXSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yICh2YXIgX2sgPSAwOyBfayA8IG1vZHVsZXMubGVuZ3RoOyBfaysrKSB7XG4gICAgICB2YXIgaXRlbSA9IFtdLmNvbmNhdChtb2R1bGVzW19rXSk7XG4gICAgICBpZiAoZGVkdXBlICYmIGFscmVhZHlJbXBvcnRlZE1vZHVsZXNbaXRlbVswXV0pIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIGxheWVyICE9PSBcInVuZGVmaW5lZFwiKSB7XG4gICAgICAgIGlmICh0eXBlb2YgaXRlbVs1XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbGF5ZXJcIi5jb25jYXQoaXRlbVs1XS5sZW5ndGggPiAwID8gXCIgXCIuY29uY2F0KGl0ZW1bNV0pIDogXCJcIiwgXCIge1wiKS5jb25jYXQoaXRlbVsxXSwgXCJ9XCIpO1xuICAgICAgICAgIGl0ZW1bNV0gPSBsYXllcjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG1lZGlhKSB7XG4gICAgICAgIGlmICghaXRlbVsyXSkge1xuICAgICAgICAgIGl0ZW1bMl0gPSBtZWRpYTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpdGVtWzFdID0gXCJAbWVkaWEgXCIuY29uY2F0KGl0ZW1bMl0sIFwiIHtcIikuY29uY2F0KGl0ZW1bMV0sIFwifVwiKTtcbiAgICAgICAgICBpdGVtWzJdID0gbWVkaWE7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChzdXBwb3J0cykge1xuICAgICAgICBpZiAoIWl0ZW1bNF0pIHtcbiAgICAgICAgICBpdGVtWzRdID0gXCJcIi5jb25jYXQoc3VwcG9ydHMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGl0ZW1bMV0gPSBcIkBzdXBwb3J0cyAoXCIuY29uY2F0KGl0ZW1bNF0sIFwiKSB7XCIpLmNvbmNhdChpdGVtWzFdLCBcIn1cIik7XG4gICAgICAgICAgaXRlbVs0XSA9IHN1cHBvcnRzO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBsaXN0LnB1c2goaXRlbSk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gbGlzdDtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGl0ZW0pIHtcbiAgdmFyIGNvbnRlbnQgPSBpdGVtWzFdO1xuICB2YXIgY3NzTWFwcGluZyA9IGl0ZW1bM107XG4gIGlmICghY3NzTWFwcGluZykge1xuICAgIHJldHVybiBjb250ZW50O1xuICB9XG4gIGlmICh0eXBlb2YgYnRvYSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgdmFyIGJhc2U2NCA9IGJ0b2EodW5lc2NhcGUoZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KGNzc01hcHBpbmcpKSkpO1xuICAgIHZhciBkYXRhID0gXCJzb3VyY2VNYXBwaW5nVVJMPWRhdGE6YXBwbGljYXRpb24vanNvbjtjaGFyc2V0PXV0Zi04O2Jhc2U2NCxcIi5jb25jYXQoYmFzZTY0KTtcbiAgICB2YXIgc291cmNlTWFwcGluZyA9IFwiLyojIFwiLmNvbmNhdChkYXRhLCBcIiAqL1wiKTtcbiAgICByZXR1cm4gW2NvbnRlbnRdLmNvbmNhdChbc291cmNlTWFwcGluZ10pLmpvaW4oXCJcXG5cIik7XG4gIH1cbiAgcmV0dXJuIFtjb250ZW50XS5qb2luKFwiXFxuXCIpO1xufTsiLCJcbiAgICAgIGltcG9ydCBBUEkgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbmplY3RTdHlsZXNJbnRvU3R5bGVUYWcuanNcIjtcbiAgICAgIGltcG9ydCBkb21BUEkgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zdHlsZURvbUFQSS5qc1wiO1xuICAgICAgaW1wb3J0IGluc2VydEZuIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvaW5zZXJ0QnlTZWxlY3Rvci5qc1wiO1xuICAgICAgaW1wb3J0IHNldEF0dHJpYnV0ZXMgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9zZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMuanNcIjtcbiAgICAgIGltcG9ydCBpbnNlcnRTdHlsZUVsZW1lbnQgZnJvbSBcIiEuLi9ub2RlX21vZHVsZXMvc3R5bGUtbG9hZGVyL2Rpc3QvcnVudGltZS9pbnNlcnRTdHlsZUVsZW1lbnQuanNcIjtcbiAgICAgIGltcG9ydCBzdHlsZVRhZ1RyYW5zZm9ybUZuIGZyb20gXCIhLi4vbm9kZV9tb2R1bGVzL3N0eWxlLWxvYWRlci9kaXN0L3J1bnRpbWUvc3R5bGVUYWdUcmFuc2Zvcm0uanNcIjtcbiAgICAgIGltcG9ydCBjb250ZW50LCAqIGFzIG5hbWVkRXhwb3J0IGZyb20gXCIhIS4uL25vZGVfbW9kdWxlcy9jc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4vc3R5bGVzLmNzc1wiO1xuICAgICAgXG4gICAgICBcblxudmFyIG9wdGlvbnMgPSB7fTtcblxub3B0aW9ucy5zdHlsZVRhZ1RyYW5zZm9ybSA9IHN0eWxlVGFnVHJhbnNmb3JtRm47XG5vcHRpb25zLnNldEF0dHJpYnV0ZXMgPSBzZXRBdHRyaWJ1dGVzO1xub3B0aW9ucy5pbnNlcnQgPSBpbnNlcnRGbi5iaW5kKG51bGwsIFwiaGVhZFwiKTtcbm9wdGlvbnMuZG9tQVBJID0gZG9tQVBJO1xub3B0aW9ucy5pbnNlcnRTdHlsZUVsZW1lbnQgPSBpbnNlcnRTdHlsZUVsZW1lbnQ7XG5cbnZhciB1cGRhdGUgPSBBUEkoY29udGVudCwgb3B0aW9ucyk7XG5cblxuXG5leHBvcnQgKiBmcm9tIFwiISEuLi9ub2RlX21vZHVsZXMvY3NzLWxvYWRlci9kaXN0L2Nqcy5qcyEuL3N0eWxlcy5jc3NcIjtcbiAgICAgICBleHBvcnQgZGVmYXVsdCBjb250ZW50ICYmIGNvbnRlbnQubG9jYWxzID8gY29udGVudC5sb2NhbHMgOiB1bmRlZmluZWQ7XG4iLCJcInVzZSBzdHJpY3RcIjtcblxudmFyIHN0eWxlc0luRE9NID0gW107XG5mdW5jdGlvbiBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKSB7XG4gIHZhciByZXN1bHQgPSAtMTtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHlsZXNJbkRPTS5sZW5ndGg7IGkrKykge1xuICAgIGlmIChzdHlsZXNJbkRPTVtpXS5pZGVudGlmaWVyID09PSBpZGVudGlmaWVyKSB7XG4gICAgICByZXN1bHQgPSBpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5mdW5jdGlvbiBtb2R1bGVzVG9Eb20obGlzdCwgb3B0aW9ucykge1xuICB2YXIgaWRDb3VudE1hcCA9IHt9O1xuICB2YXIgaWRlbnRpZmllcnMgPSBbXTtcbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBsaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgdmFyIGl0ZW0gPSBsaXN0W2ldO1xuICAgIHZhciBpZCA9IG9wdGlvbnMuYmFzZSA/IGl0ZW1bMF0gKyBvcHRpb25zLmJhc2UgOiBpdGVtWzBdO1xuICAgIHZhciBjb3VudCA9IGlkQ291bnRNYXBbaWRdIHx8IDA7XG4gICAgdmFyIGlkZW50aWZpZXIgPSBcIlwiLmNvbmNhdChpZCwgXCIgXCIpLmNvbmNhdChjb3VudCk7XG4gICAgaWRDb3VudE1hcFtpZF0gPSBjb3VudCArIDE7XG4gICAgdmFyIGluZGV4QnlJZGVudGlmaWVyID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoaWRlbnRpZmllcik7XG4gICAgdmFyIG9iaiA9IHtcbiAgICAgIGNzczogaXRlbVsxXSxcbiAgICAgIG1lZGlhOiBpdGVtWzJdLFxuICAgICAgc291cmNlTWFwOiBpdGVtWzNdLFxuICAgICAgc3VwcG9ydHM6IGl0ZW1bNF0sXG4gICAgICBsYXllcjogaXRlbVs1XVxuICAgIH07XG4gICAgaWYgKGluZGV4QnlJZGVudGlmaWVyICE9PSAtMSkge1xuICAgICAgc3R5bGVzSW5ET01baW5kZXhCeUlkZW50aWZpZXJdLnJlZmVyZW5jZXMrKztcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4QnlJZGVudGlmaWVyXS51cGRhdGVyKG9iaik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZhciB1cGRhdGVyID0gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucyk7XG4gICAgICBvcHRpb25zLmJ5SW5kZXggPSBpO1xuICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKGksIDAsIHtcbiAgICAgICAgaWRlbnRpZmllcjogaWRlbnRpZmllcixcbiAgICAgICAgdXBkYXRlcjogdXBkYXRlcixcbiAgICAgICAgcmVmZXJlbmNlczogMVxuICAgICAgfSk7XG4gICAgfVxuICAgIGlkZW50aWZpZXJzLnB1c2goaWRlbnRpZmllcik7XG4gIH1cbiAgcmV0dXJuIGlkZW50aWZpZXJzO1xufVxuZnVuY3Rpb24gYWRkRWxlbWVudFN0eWxlKG9iaiwgb3B0aW9ucykge1xuICB2YXIgYXBpID0gb3B0aW9ucy5kb21BUEkob3B0aW9ucyk7XG4gIGFwaS51cGRhdGUob2JqKTtcbiAgdmFyIHVwZGF0ZXIgPSBmdW5jdGlvbiB1cGRhdGVyKG5ld09iaikge1xuICAgIGlmIChuZXdPYmopIHtcbiAgICAgIGlmIChuZXdPYmouY3NzID09PSBvYmouY3NzICYmIG5ld09iai5tZWRpYSA9PT0gb2JqLm1lZGlhICYmIG5ld09iai5zb3VyY2VNYXAgPT09IG9iai5zb3VyY2VNYXAgJiYgbmV3T2JqLnN1cHBvcnRzID09PSBvYmouc3VwcG9ydHMgJiYgbmV3T2JqLmxheWVyID09PSBvYmoubGF5ZXIpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgYXBpLnVwZGF0ZShvYmogPSBuZXdPYmopO1xuICAgIH0gZWxzZSB7XG4gICAgICBhcGkucmVtb3ZlKCk7XG4gICAgfVxuICB9O1xuICByZXR1cm4gdXBkYXRlcjtcbn1cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKGxpc3QsIG9wdGlvbnMpIHtcbiAgb3B0aW9ucyA9IG9wdGlvbnMgfHwge307XG4gIGxpc3QgPSBsaXN0IHx8IFtdO1xuICB2YXIgbGFzdElkZW50aWZpZXJzID0gbW9kdWxlc1RvRG9tKGxpc3QsIG9wdGlvbnMpO1xuICByZXR1cm4gZnVuY3Rpb24gdXBkYXRlKG5ld0xpc3QpIHtcbiAgICBuZXdMaXN0ID0gbmV3TGlzdCB8fCBbXTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IGkrKykge1xuICAgICAgdmFyIGlkZW50aWZpZXIgPSBsYXN0SWRlbnRpZmllcnNbaV07XG4gICAgICB2YXIgaW5kZXggPSBnZXRJbmRleEJ5SWRlbnRpZmllcihpZGVudGlmaWVyKTtcbiAgICAgIHN0eWxlc0luRE9NW2luZGV4XS5yZWZlcmVuY2VzLS07XG4gICAgfVxuICAgIHZhciBuZXdMYXN0SWRlbnRpZmllcnMgPSBtb2R1bGVzVG9Eb20obmV3TGlzdCwgb3B0aW9ucyk7XG4gICAgZm9yICh2YXIgX2kgPSAwOyBfaSA8IGxhc3RJZGVudGlmaWVycy5sZW5ndGg7IF9pKyspIHtcbiAgICAgIHZhciBfaWRlbnRpZmllciA9IGxhc3RJZGVudGlmaWVyc1tfaV07XG4gICAgICB2YXIgX2luZGV4ID0gZ2V0SW5kZXhCeUlkZW50aWZpZXIoX2lkZW50aWZpZXIpO1xuICAgICAgaWYgKHN0eWxlc0luRE9NW19pbmRleF0ucmVmZXJlbmNlcyA9PT0gMCkge1xuICAgICAgICBzdHlsZXNJbkRPTVtfaW5kZXhdLnVwZGF0ZXIoKTtcbiAgICAgICAgc3R5bGVzSW5ET00uc3BsaWNlKF9pbmRleCwgMSk7XG4gICAgICB9XG4gICAgfVxuICAgIGxhc3RJZGVudGlmaWVycyA9IG5ld0xhc3RJZGVudGlmaWVycztcbiAgfTtcbn07IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbnZhciBtZW1vID0ge307XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gZ2V0VGFyZ2V0KHRhcmdldCkge1xuICBpZiAodHlwZW9mIG1lbW9bdGFyZ2V0XSA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHZhciBzdHlsZVRhcmdldCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodGFyZ2V0KTtcblxuICAgIC8vIFNwZWNpYWwgY2FzZSB0byByZXR1cm4gaGVhZCBvZiBpZnJhbWUgaW5zdGVhZCBvZiBpZnJhbWUgaXRzZWxmXG4gICAgaWYgKHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCAmJiBzdHlsZVRhcmdldCBpbnN0YW5jZW9mIHdpbmRvdy5IVE1MSUZyYW1lRWxlbWVudCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gVGhpcyB3aWxsIHRocm93IGFuIGV4Y2VwdGlvbiBpZiBhY2Nlc3MgdG8gaWZyYW1lIGlzIGJsb2NrZWRcbiAgICAgICAgLy8gZHVlIHRvIGNyb3NzLW9yaWdpbiByZXN0cmljdGlvbnNcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBzdHlsZVRhcmdldC5jb250ZW50RG9jdW1lbnQuaGVhZDtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLy8gaXN0YW5idWwgaWdub3JlIG5leHRcbiAgICAgICAgc3R5bGVUYXJnZXQgPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgICBtZW1vW3RhcmdldF0gPSBzdHlsZVRhcmdldDtcbiAgfVxuICByZXR1cm4gbWVtb1t0YXJnZXRdO1xufVxuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydEJ5U2VsZWN0b3IoaW5zZXJ0LCBzdHlsZSkge1xuICB2YXIgdGFyZ2V0ID0gZ2V0VGFyZ2V0KGluc2VydCk7XG4gIGlmICghdGFyZ2V0KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGRuJ3QgZmluZCBhIHN0eWxlIHRhcmdldC4gVGhpcyBwcm9iYWJseSBtZWFucyB0aGF0IHRoZSB2YWx1ZSBmb3IgdGhlICdpbnNlcnQnIHBhcmFtZXRlciBpcyBpbnZhbGlkLlwiKTtcbiAgfVxuICB0YXJnZXQuYXBwZW5kQ2hpbGQoc3R5bGUpO1xufVxubW9kdWxlLmV4cG9ydHMgPSBpbnNlcnRCeVNlbGVjdG9yOyIsIlwidXNlIHN0cmljdFwiO1xuXG4vKiBpc3RhbmJ1bCBpZ25vcmUgbmV4dCAgKi9cbmZ1bmN0aW9uIGluc2VydFN0eWxlRWxlbWVudChvcHRpb25zKSB7XG4gIHZhciBlbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpO1xuICBvcHRpb25zLnNldEF0dHJpYnV0ZXMoZWxlbWVudCwgb3B0aW9ucy5hdHRyaWJ1dGVzKTtcbiAgb3B0aW9ucy5pbnNlcnQoZWxlbWVudCwgb3B0aW9ucy5vcHRpb25zKTtcbiAgcmV0dXJuIGVsZW1lbnQ7XG59XG5tb2R1bGUuZXhwb3J0cyA9IGluc2VydFN0eWxlRWxlbWVudDsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXMoc3R5bGVFbGVtZW50KSB7XG4gIHZhciBub25jZSA9IHR5cGVvZiBfX3dlYnBhY2tfbm9uY2VfXyAhPT0gXCJ1bmRlZmluZWRcIiA/IF9fd2VicGFja19ub25jZV9fIDogbnVsbDtcbiAgaWYgKG5vbmNlKSB7XG4gICAgc3R5bGVFbGVtZW50LnNldEF0dHJpYnV0ZShcIm5vbmNlXCIsIG5vbmNlKTtcbiAgfVxufVxubW9kdWxlLmV4cG9ydHMgPSBzZXRBdHRyaWJ1dGVzV2l0aG91dEF0dHJpYnV0ZXM7IiwiXCJ1c2Ugc3RyaWN0XCI7XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopIHtcbiAgdmFyIGNzcyA9IFwiXCI7XG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJAc3VwcG9ydHMgKFwiLmNvbmNhdChvYmouc3VwcG9ydHMsIFwiKSB7XCIpO1xuICB9XG4gIGlmIChvYmoubWVkaWEpIHtcbiAgICBjc3MgKz0gXCJAbWVkaWEgXCIuY29uY2F0KG9iai5tZWRpYSwgXCIge1wiKTtcbiAgfVxuICB2YXIgbmVlZExheWVyID0gdHlwZW9mIG9iai5sYXllciAhPT0gXCJ1bmRlZmluZWRcIjtcbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIkBsYXllclwiLmNvbmNhdChvYmoubGF5ZXIubGVuZ3RoID4gMCA/IFwiIFwiLmNvbmNhdChvYmoubGF5ZXIpIDogXCJcIiwgXCIge1wiKTtcbiAgfVxuICBjc3MgKz0gb2JqLmNzcztcbiAgaWYgKG5lZWRMYXllcikge1xuICAgIGNzcyArPSBcIn1cIjtcbiAgfVxuICBpZiAob2JqLm1lZGlhKSB7XG4gICAgY3NzICs9IFwifVwiO1xuICB9XG4gIGlmIChvYmouc3VwcG9ydHMpIHtcbiAgICBjc3MgKz0gXCJ9XCI7XG4gIH1cbiAgdmFyIHNvdXJjZU1hcCA9IG9iai5zb3VyY2VNYXA7XG4gIGlmIChzb3VyY2VNYXAgJiYgdHlwZW9mIGJ0b2EgIT09IFwidW5kZWZpbmVkXCIpIHtcbiAgICBjc3MgKz0gXCJcXG4vKiMgc291cmNlTWFwcGluZ1VSTD1kYXRhOmFwcGxpY2F0aW9uL2pzb247YmFzZTY0LFwiLmNvbmNhdChidG9hKHVuZXNjYXBlKGVuY29kZVVSSUNvbXBvbmVudChKU09OLnN0cmluZ2lmeShzb3VyY2VNYXApKSkpLCBcIiAqL1wiKTtcbiAgfVxuXG4gIC8vIEZvciBvbGQgSUVcbiAgLyogaXN0YW5idWwgaWdub3JlIGlmICAqL1xuICBvcHRpb25zLnN0eWxlVGFnVHJhbnNmb3JtKGNzcywgc3R5bGVFbGVtZW50LCBvcHRpb25zLm9wdGlvbnMpO1xufVxuZnVuY3Rpb24gcmVtb3ZlU3R5bGVFbGVtZW50KHN0eWxlRWxlbWVudCkge1xuICAvLyBpc3RhbmJ1bCBpZ25vcmUgaWZcbiAgaWYgKHN0eWxlRWxlbWVudC5wYXJlbnROb2RlID09PSBudWxsKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHN0eWxlRWxlbWVudC5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudCk7XG59XG5cbi8qIGlzdGFuYnVsIGlnbm9yZSBuZXh0ICAqL1xuZnVuY3Rpb24gZG9tQVBJKG9wdGlvbnMpIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gXCJ1bmRlZmluZWRcIikge1xuICAgIHJldHVybiB7XG4gICAgICB1cGRhdGU6IGZ1bmN0aW9uIHVwZGF0ZSgpIHt9LFxuICAgICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7fVxuICAgIH07XG4gIH1cbiAgdmFyIHN0eWxlRWxlbWVudCA9IG9wdGlvbnMuaW5zZXJ0U3R5bGVFbGVtZW50KG9wdGlvbnMpO1xuICByZXR1cm4ge1xuICAgIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKG9iaikge1xuICAgICAgYXBwbHkoc3R5bGVFbGVtZW50LCBvcHRpb25zLCBvYmopO1xuICAgIH0sXG4gICAgcmVtb3ZlOiBmdW5jdGlvbiByZW1vdmUoKSB7XG4gICAgICByZW1vdmVTdHlsZUVsZW1lbnQoc3R5bGVFbGVtZW50KTtcbiAgICB9XG4gIH07XG59XG5tb2R1bGUuZXhwb3J0cyA9IGRvbUFQSTsiLCJcInVzZSBzdHJpY3RcIjtcblxuLyogaXN0YW5idWwgaWdub3JlIG5leHQgICovXG5mdW5jdGlvbiBzdHlsZVRhZ1RyYW5zZm9ybShjc3MsIHN0eWxlRWxlbWVudCkge1xuICBpZiAoc3R5bGVFbGVtZW50LnN0eWxlU2hlZXQpIHtcbiAgICBzdHlsZUVsZW1lbnQuc3R5bGVTaGVldC5jc3NUZXh0ID0gY3NzO1xuICB9IGVsc2Uge1xuICAgIHdoaWxlIChzdHlsZUVsZW1lbnQuZmlyc3RDaGlsZCkge1xuICAgICAgc3R5bGVFbGVtZW50LnJlbW92ZUNoaWxkKHN0eWxlRWxlbWVudC5maXJzdENoaWxkKTtcbiAgICB9XG4gICAgc3R5bGVFbGVtZW50LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKGNzcykpO1xuICB9XG59XG5tb2R1bGUuZXhwb3J0cyA9IHN0eWxlVGFnVHJhbnNmb3JtOyIsIi8qKlxyXG4gKiBIZWxwZXIgZnVuY3Rpb24gdG8gZW5mb3JjZSBpbnRlZ2VyIHZhbHVlcyBmb3IgZnJlcXVlbmN5IGRvbWFpbi5cclxuICogU2lsZW50bHkgcm91bmRzIGFueSBkZWNpbWFsIGlucHV0IHRvIHRoZSBuZWFyZXN0IGludGVnZXIuXHJcbiAqIEBwYXJhbSB2YWx1ZSAtIFRoZSBudW1lcmljIHZhbHVlIHRvIGNvbnZlcnQgdG8gYW4gaW50ZWdlclxyXG4gKiBAcmV0dXJucyBUaGUgcm91bmRlZCBpbnRlZ2VyIHZhbHVlXHJcbiAqL1xyXG5mdW5jdGlvbiBlbnN1cmVJbnRlZ2VyKHZhbHVlOiBudW1iZXIpOiBudW1iZXIge1xyXG5cdHJldHVybiBNYXRoLnJvdW5kKHZhbHVlKTtcclxufVxyXG5cclxuLyoqXHJcbiAqIFJlcHJlc2VudHMgYSBzaW1wbGUgYm91bmRhcnkgd2l0aCBtaW4gYW5kIG1heCB2YWx1ZXMuXHJcbiAqIEFsbCB2YWx1ZXMgYXJlIGF1dG9tYXRpY2FsbHkgcm91bmRlZCB0byBpbnRlZ2VycyBmb3IgZnJlcXVlbmN5IGRvbWFpbiBjb21wbGlhbmNlLlxyXG4gKi9cclxuZXhwb3J0IGNsYXNzIENvbnRpZ3VvdXNSYW5nZSB7XHJcblx0cHJpdmF0ZSByZWFkb25seSBtaW5WYWx1ZTogbnVtYmVyO1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgbWF4VmFsdWU6IG51bWJlcjtcclxuXHJcblx0Y29uc3RydWN0b3IoKTtcclxuXHRjb25zdHJ1Y3RvcihtaW5WYWw6IG51bWJlciwgbWF4VmFsOiBudW1iZXIpO1xyXG5cdGNvbnN0cnVjdG9yKGJvdW5kYXJ5OiBbbnVtYmVyLCBudW1iZXJdKTtcclxuXHRjb25zdHJ1Y3RvcihhcmcxPzogbnVtYmVyIHwgW251bWJlciwgbnVtYmVyXSwgYXJnMj86IG51bWJlcikge1xyXG5cdFx0aWYgKGFyZzEgPT09IHVuZGVmaW5lZCkge1xyXG5cdFx0XHR0aGlzLm1pblZhbHVlID0gMDtcclxuXHRcdFx0dGhpcy5tYXhWYWx1ZSA9IDA7XHJcblx0XHR9IGVsc2UgaWYgKEFycmF5LmlzQXJyYXkoYXJnMSkpIHtcclxuXHRcdFx0Ly8gRnJlcXVlbmN5IGRvbWFpbjogUm91bmQgdG8gaW50ZWdlcnMgYW5kIGVuc3VyZSBwcm9wZXIgbWluL21heCBvcmRlclxyXG5cdFx0XHRjb25zdCB2YWwxID0gZW5zdXJlSW50ZWdlcihhcmcxWzBdKTtcclxuXHRcdFx0Y29uc3QgdmFsMiA9IGVuc3VyZUludGVnZXIoYXJnMVsxXSk7XHJcblx0XHRcdHRoaXMubWluVmFsdWUgPSBNYXRoLm1pbih2YWwxLCB2YWwyKTtcclxuXHRcdFx0dGhpcy5tYXhWYWx1ZSA9IE1hdGgubWF4KHZhbDEsIHZhbDIpO1xyXG5cdFx0fSBlbHNlIGlmIChhcmcyICE9PSB1bmRlZmluZWQpIHtcclxuXHRcdFx0Ly8gRnJlcXVlbmN5IGRvbWFpbjogUm91bmQgdG8gaW50ZWdlcnMgYW5kIGVuc3VyZSBwcm9wZXIgbWluL21heCBvcmRlclxyXG5cdFx0XHRjb25zdCB2YWwxID0gZW5zdXJlSW50ZWdlcihhcmcxKTtcclxuXHRcdFx0Y29uc3QgdmFsMiA9IGVuc3VyZUludGVnZXIoYXJnMik7XHJcblx0XHRcdHRoaXMubWluVmFsdWUgPSBNYXRoLm1pbih2YWwxLCB2YWwyKTtcclxuXHRcdFx0dGhpcy5tYXhWYWx1ZSA9IE1hdGgubWF4KHZhbDEsIHZhbDIpO1xyXG5cdFx0fSBlbHNlIHtcclxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKCdJbnZhbGlkIGNvbnN0cnVjdG9yIGFyZ3VtZW50cycpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0LyoqIFN0YXRpYyBtZXRob2QgdG8gY29tcHV0ZSB0aGUgaW50ZXJzZWN0aW9uIG9mIHR3byBib3VuZGFyaWVzLlxyXG5cdCAqIFJldHVybnMgYSBuZXcgQm91bmRhcnkgcmVwcmVzZW50aW5nIHRoZSBvdmVybGFwcGluZyByZWdpb24sIG9yIG51bGwgaWYgdGhleSBkbyBub3Qgb3ZlcmxhcC4gKi9cclxuXHRwdWJsaWMgc3RhdGljIGludGVyc2VjdGlvbihiMTogQ29udGlndW91c1JhbmdlLCBiMjogQ29udGlndW91c1JhbmdlKTogQ29udGlndW91c1JhbmdlIHwgbnVsbCB7XHJcblx0XHRpZiAoYjEuY29udGFpbnMoYjIpKSB7XHJcblx0XHRcdC8vICAgYjEgIHwtLS0tLS0tLS0tLS0tLS0tfFxyXG5cdFx0XHQvLyAgIGIyICAgICB8LS0tLS0tLS0tfFxyXG5cdFx0XHRyZXR1cm4gYjI7XHJcblx0XHR9IGVsc2UgaWYgKGIyLmNvbnRhaW5zKGIxKSkge1xyXG5cdFx0XHQvLyAgIGIxICAgICB8LS0tLS0tLS18XHJcblx0XHRcdC8vICAgYjIgIHwtLS0tLS0tLS0tLS0tLS0tfFxyXG5cdFx0XHRyZXR1cm4gYjE7XHJcblx0XHR9IGVsc2UgaWYgKGIxLm1pbigpID49IGIyLm1pbigpICYmIGIxLm1pbigpIDw9IGIyLm1heCgpICYmIGIxLm1heCgpID49IGIyLm1heCgpKSB7XHJcblx0XHRcdC8vICAgYjEgICAgICAgIHwtLS0tLS0tLS0tLS0tLS0tLS0tLXxcclxuXHRcdFx0Ly8gICBiMiAgIHwtLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdHJldHVybiBuZXcgQ29udGlndW91c1JhbmdlKGIxLm1pbigpLCBiMi5tYXgoKSk7XHJcblx0XHR9IGVsc2UgaWYgKGIxLm1pbigpIDw9IGIyLm1pbigpICYmIGIxLm1heCgpID49IGIyLm1pbigpICYmIGIyLm1heCgpID49IGIxLm1heCgpKSB7XHJcblx0XHRcdC8vICAgYjEgIHwtLS0tLS0tLS0tLS0tLS0tfFxyXG5cdFx0XHQvLyAgIGIyICAgICAgICAgIHwtLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdHJldHVybiBuZXcgQ29udGlndW91c1JhbmdlKGIyLm1pbigpLCBiMS5tYXgoKSk7XHJcblx0XHR9XHJcblx0XHQvLyBub3Qgb3ZlcmxhcHBpbmdcclxuXHRcdHJldHVybiBudWxsO1xyXG5cdH1cclxuXHJcblx0LyoqIFN0YXRpYyBtZXRob2QgdG8gY29tcHV0ZSB0aGUgdW5pb24gb2YgdHdvIGJvdW5kYXJpZXMuXHJcblx0ICogUmV0dXJucyBhIG5ldyBCb3VuZGFyeSByZXByZXNlbnRpbmcgdGhlIGNvbWJpbmVkIHJlZ2lvbiBpZiB0aGV5IG92ZXJsYXAsXHJcblx0ICogb3IgYW4gZW1wdHkgQm91bmRhcnkgaWYgdGhleSBkbyBub3QuICovXHJcblx0cHVibGljIHN0YXRpYyBqb2luKGJhc2U6IENvbnRpZ3VvdXNSYW5nZSwgYWRkaXRpb246IENvbnRpZ3VvdXNSYW5nZSk6IENvbnRpZ3VvdXNSYW5nZSB7XHJcblx0XHQvLyB0d28gYm91bmRhcmllcyBjYW4gYmUgam9pbmVkIG9ubHkgaWYgdGhleSBvdmVybGFwXHJcblx0XHRpZiAoYmFzZS5pc092ZXJsYXBwaW5nKGFkZGl0aW9uKSkge1xyXG5cdFx0XHRyZXR1cm4gbmV3IENvbnRpZ3VvdXNSYW5nZShNYXRoLm1pbihiYXNlLm1pbigpLCBhZGRpdGlvbi5taW4oKSksIE1hdGgubWF4KGJhc2UubWF4KCksIGFkZGl0aW9uLm1heCgpKSk7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gbmV3IENvbnRpZ3VvdXNSYW5nZSgpO1xyXG5cdH1cclxuXHJcblx0cHVibGljIG1pbigpOiBudW1iZXIge1xyXG5cdFx0cmV0dXJuIHRoaXMubWluVmFsdWU7XHJcblx0fVxyXG5cclxuXHQvKiogSW4gZnJlcXVlbmN5IGRvbWFpbiwgbWF4IGFuZCBtaW4gYXJlIGludGVyY2hhbmdlYWJsZSBpbiB0ZXJtcyBvZiBvcmRlciwgYnV0IHdlIGVuZm9yY2UgbWluIDw9IG1heCBmb3IgY29uc2lzdGVuY3kgKi9cclxuXHRwdWJsaWMgbWF4KCk6IG51bWJlciB7XHJcblx0XHRyZXR1cm4gdGhpcy5tYXhWYWx1ZTtcclxuXHR9XHJcblxyXG5cdC8qKiBUaGUgdG90YWwgc3BhbiBvZiB0aGUgYm91bmRhcnkgKi9cclxuXHRwdWJsaWMgd2lkdGgoKTogbnVtYmVyIHtcclxuXHRcdHJldHVybiB0aGlzLm1heFZhbHVlIC0gdGhpcy5taW5WYWx1ZTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBjb250YWlucyhkYXR1bTogbnVtYmVyKTogYm9vbGVhbjtcclxuXHRwdWJsaWMgY29udGFpbnMoYm91bmRhcnk6IENvbnRpZ3VvdXNSYW5nZSk6IGJvb2xlYW47XHJcblx0cHVibGljIGNvbnRhaW5zKGFyZzogbnVtYmVyIHwgQ29udGlndW91c1JhbmdlKTogYm9vbGVhbiB7XHJcblx0XHRpZiAodHlwZW9mIGFyZyA9PT0gJ251bWJlcicpIHtcclxuXHRcdFx0cmV0dXJuIHRoaXMubWF4VmFsdWUgPj0gYXJnICYmIGFyZyA+PSB0aGlzLm1pblZhbHVlO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIHRoaXMubWluVmFsdWUgPD0gYXJnLm1pbigpICYmIHRoaXMubWF4VmFsdWUgPj0gYXJnLm1heCgpO1xyXG5cdH1cclxuXHJcblx0cHVibGljIGlzT3ZlcmxhcHBpbmcoYm91bmRhcnk6IENvbnRpZ3VvdXNSYW5nZSk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuIChcclxuXHRcdFx0dGhpcy5jb250YWlucyhib3VuZGFyeS5taW4oKSkgfHxcclxuXHRcdFx0dGhpcy5jb250YWlucyhib3VuZGFyeS5tYXgoKSkgfHxcclxuXHRcdFx0Ym91bmRhcnkuY29udGFpbnModGhpcy5taW4oKSkgfHxcclxuXHRcdFx0Ym91bmRhcnkuY29udGFpbnModGhpcy5tYXgoKSlcclxuXHRcdCk7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgaXNWYWxpZCgpOiBib29sZWFuIHtcclxuXHRcdHJldHVybiB0aGlzLm1pblZhbHVlIDw9IHRoaXMubWF4VmFsdWU7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgaXNOdWxsKCk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuIHRoaXMubWluVmFsdWUgPT09IHRoaXMubWF4VmFsdWUgJiYgdGhpcy5taW5WYWx1ZSA9PT0gMDtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBpbnRlcnNlY3Rpb24oYm91bmRhcnk6IENvbnRpZ3VvdXNSYW5nZSk6IENvbnRpZ3VvdXNSYW5nZSB8IG51bGwge1xyXG5cdFx0cmV0dXJuIENvbnRpZ3VvdXNSYW5nZS5pbnRlcnNlY3Rpb24odGhpcywgYm91bmRhcnkpO1xyXG5cdH1cclxuXHJcblx0cHVibGljIHVuaW9uKGJvdW5kYXJ5OiBDb250aWd1b3VzUmFuZ2UpOiBDb250aWd1b3VzUmFuZ2Uge1xyXG5cdFx0cmV0dXJuIENvbnRpZ3VvdXNSYW5nZS5qb2luKHRoaXMsIGJvdW5kYXJ5KTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBqb2luKGFkZGl0aW9uOiBDb250aWd1b3VzUmFuZ2UpOiBDb250aWd1b3VzUmFuZ2Uge1xyXG5cdFx0cmV0dXJuIENvbnRpZ3VvdXNSYW5nZS5qb2luKHRoaXMsIGFkZGl0aW9uKTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBlcXVhbHMob3RoZXI6IENvbnRpZ3VvdXNSYW5nZSk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuIHRoaXMubWluKCkgPT09IG90aGVyLm1pbigpICYmIHRoaXMubWF4KCkgPT09IG90aGVyLm1heCgpO1xyXG5cdH1cclxuXHJcblx0cHVibGljIG5vdEVxdWFscyhvdGhlcjogQ29udGlndW91c1JhbmdlKTogYm9vbGVhbiB7XHJcblx0XHRyZXR1cm4gIXRoaXMuZXF1YWxzKG90aGVyKTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBsZXNzVGhhbihvdGhlcjogQ29udGlndW91c1JhbmdlKTogYm9vbGVhbiB7XHJcblx0XHRyZXR1cm4gdGhpcy5taW4oKSA8IG90aGVyLm1pbigpO1xyXG5cdH1cclxuXHJcblx0cHVibGljIHRvUGFpcigpOiBbbnVtYmVyLCBudW1iZXJdIHtcclxuXHRcdHJldHVybiBbdGhpcy5taW5WYWx1ZSwgdGhpcy5tYXhWYWx1ZV07XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgdG9TdHJpbmcoKTogc3RyaW5nIHtcclxuXHRcdHJldHVybiBgWyR7dGhpcy5taW5WYWx1ZX0sICR7dGhpcy5tYXhWYWx1ZX1dYDtcclxuXHR9XHJcbn1cclxuIiwiaW1wb3J0IHsgQ29udGlndW91c1JhbmdlIH0gZnJvbSAnLi9ib3VuZGFyeSc7XHJcbmltcG9ydCB7IERpc2NyZXRlUmFuZ2UgfSBmcm9tICcuL3JhbmdlJztcclxuXHJcbi8qKlxyXG4gKiBEaXNqb2ludGVkIHJhbmdlIGlzIHRoZSByYW5nZSB3aGVyZSBzdWJyYW5nZXMgZG8gbm90IG92ZXJsYXBcclxuICovXHJcbmV4cG9ydCBjbGFzcyBEaXNqb2ludGVkRGlzY3JldGVSYW5nZSB7XHJcblx0cHJpdmF0ZSByYW5nZUxpc3Q6IERpc2NyZXRlUmFuZ2VbXSA9IFtdO1xyXG5cclxuXHRjb25zdHJ1Y3RvcigpO1xyXG5cdGNvbnN0cnVjdG9yKHJhbmdlOiBEaXNjcmV0ZVJhbmdlKTtcclxuXHRjb25zdHJ1Y3RvcihyYW5nZT86IERpc2NyZXRlUmFuZ2UpIHtcclxuXHRcdGlmIChyYW5nZSAhPT0gdW5kZWZpbmVkKSB7XHJcblx0XHRcdHRoaXMuYWRkU3ViUmFuZ2UocmFuZ2UpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0LyoqIFN0aXRjaGVzIDIgcmFuZ2VzIGludG8gMSBpZiBwb3NzaWJsZSAqL1xyXG5cdHB1YmxpYyBzdGF0aWMgc3RpdGNoQ29udGlndW91cyhyMTogRGlzY3JldGVSYW5nZSwgcjI6IERpc2NyZXRlUmFuZ2UpOiBEaXNjcmV0ZVJhbmdlIHtcclxuXHRcdGlmIChyMS5nZXRTdGVwKCkgIT09IHIyLmdldFN0ZXAoKSkge1xyXG5cdFx0XHRyZXR1cm4gbmV3IERpc2NyZXRlUmFuZ2UoKTtcclxuXHRcdH1cclxuXHJcblx0XHRjb25zdCBlbXB0eVJhbmdlID0gbmV3IERpc2NyZXRlUmFuZ2UoKTtcclxuXHRcdGlmIChyMS5lcXVhbHMoZW1wdHlSYW5nZSkgJiYgIXIyLmVxdWFscyhlbXB0eVJhbmdlKSkge1xyXG5cdFx0XHRyZXR1cm4gcjI7XHJcblx0XHR9IGVsc2UgaWYgKHIyLmVxdWFscyhlbXB0eVJhbmdlKSAmJiAhcjEuZXF1YWxzKGVtcHR5UmFuZ2UpKSB7XHJcblx0XHRcdHJldHVybiByMTtcclxuXHRcdH0gZWxzZSBpZiAocjEubGFzdCgpID09PSByMi5maXJzdCgpKSB7XHJcblx0XHRcdHJldHVybiBuZXcgRGlzY3JldGVSYW5nZShyMS5maXJzdCgpLCByMi5sYXN0KCksIHIxLmdldFN0ZXAoKSk7XHJcblx0XHR9XHJcblxyXG5cdFx0cmV0dXJuIG5ldyBEaXNjcmV0ZVJhbmdlKCk7XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBDcmVhdGVzIGEgdW5pb24gb2YgdGhlIGdpdmVuIHJhbmdlcy4gQWxsIHJhbmdlcyBtdXN0IHNoYXJlIHRoZSBzYW1lIHN0ZXAgdmFsdWUuXHJcblx0ICogT3ZlcmxhcHBpbmcgb3IgYWRqYWNlbnQgKHdpdGhpbiBvbmUgc3RlcCkgYWxpZ25lZCByYW5nZXMgYXJlIG1lcmdlZC5cclxuXHQgKiBAdGhyb3dzIEVycm9yIGlmIGFueSB0d28gcmFuZ2VzIGhhdmUgZGlmZmVyZW50IHN0ZXAgdmFsdWVzLlxyXG5cdCAqL1xyXG5cdHB1YmxpYyBzdGF0aWMgdW5pb24ocmFuZ2VzOiBEaXNjcmV0ZVJhbmdlW10pOiBEaXNqb2ludGVkRGlzY3JldGVSYW5nZSB7XHJcblx0XHRpZiAocmFuZ2VzLmxlbmd0aCA9PT0gMCkge1xyXG5cdFx0XHRyZXR1cm4gbmV3IERpc2pvaW50ZWREaXNjcmV0ZVJhbmdlKCk7XHJcblx0XHR9XHJcblxyXG5cdFx0Y29uc3Qgc3RlcCA9IHJhbmdlc1swXS5nZXRTdGVwKCk7XHJcblx0XHRmb3IgKGNvbnN0IHIgb2YgcmFuZ2VzKSB7XHJcblx0XHRcdGlmIChyLmdldFN0ZXAoKSAhPT0gc3RlcCkge1xyXG5cdFx0XHRcdHRocm93IG5ldyBFcnJvcihcclxuXHRcdFx0XHRcdGBVbmlvbiByZXF1aXJlcyBhbGwgcmFuZ2VzIHRvIGhhdmUgdGhlIHNhbWUgc3RlcC4gYCArXHJcblx0XHRcdFx0XHRgUmFuZ2UgWyR7ci5maXJzdCgpfSwgJHtyLmxhc3QoKX0sIHN0ZXA9JHtyLmdldFN0ZXAoKX1dIGlzIGluY29tcGF0aWJsZSBgICtcclxuXHRcdFx0XHRcdGB3aXRoIHN0ZXA9JHtzdGVwfS5gXHJcblx0XHRcdFx0KTtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cclxuXHRcdC8vIFNvcnQgYnkgc3RhcnQgdmFsdWUsIHRoZW4gbWVyZ2Ugb3ZlcmxhcHBpbmcgb3Igc3RlcC1hZGphY2VudCBhbGlnbmVkIHJhbmdlc1xyXG5cdFx0Y29uc3Qgc29ydGVkID0gWy4uLnJhbmdlc10uc29ydCgoYSwgYikgPT4gYS5maXJzdCgpIC0gYi5maXJzdCgpKTtcclxuXHRcdGNvbnN0IG1lcmdlZDogRGlzY3JldGVSYW5nZVtdID0gW107XHJcblx0XHRsZXQgY3VycmVudCA9IHNvcnRlZFswXTtcclxuXHJcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IHNvcnRlZC5sZW5ndGg7IGkrKykge1xyXG5cdFx0XHRjb25zdCBuZXh0ID0gc29ydGVkW2ldO1xyXG5cdFx0XHRjb25zdCBpc0FsaWduZWQgPSAobmV4dC5maXJzdCgpIC0gY3VycmVudC5maXJzdCgpKSAlIHN0ZXAgPT09IDA7XHJcblx0XHRcdGNvbnN0IGlzQWRqYWNlbnRPck92ZXJsYXBwaW5nID0gbmV4dC5maXJzdCgpIDw9IGN1cnJlbnQubGFzdCgpICsgc3RlcDtcclxuXHJcblx0XHRcdGlmIChpc0FsaWduZWQgJiYgaXNBZGphY2VudE9yT3ZlcmxhcHBpbmcpIHtcclxuXHRcdFx0XHQvLyBFeHRlbmQgY3VycmVudCB0byBjb3ZlciBuZXh0XHJcblx0XHRcdFx0Y3VycmVudCA9IG5ldyBEaXNjcmV0ZVJhbmdlKGN1cnJlbnQuZmlyc3QoKSwgTWF0aC5tYXgoY3VycmVudC5sYXN0KCksIG5leHQubGFzdCgpKSwgc3RlcCk7XHJcblx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0bWVyZ2VkLnB1c2goY3VycmVudCk7XHJcblx0XHRcdFx0Y3VycmVudCA9IG5leHQ7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHRcdG1lcmdlZC5wdXNoKGN1cnJlbnQpO1xyXG5cclxuXHRcdGNvbnN0IHJlc3VsdCA9IG5ldyBEaXNqb2ludGVkRGlzY3JldGVSYW5nZSgpO1xyXG5cdFx0Zm9yIChjb25zdCByIG9mIG1lcmdlZCkge1xyXG5cdFx0XHRyZXN1bHQuYWRkU3ViUmFuZ2Uocik7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gcmVzdWx0O1xyXG5cdH1cclxuXHJcblx0LyoqIEdldHMgdGhlIG1pbmltdW0gdmFsdWUgYWNyb3NzIGFsbCBzdWJyYW5nZXMsIG9yIGluZGljYXRlcyBmYWlsdXJlIGlmIGVtcHR5LiAqL1xyXG5cdHB1YmxpYyBnZXRNaW5WYWx1ZSgpOiB7IHZhbHVlOiBudW1iZXI7IHN1Y2Nlc3M6IGJvb2xlYW4gfSB7XHJcblx0XHRpZiAodGhpcy5pc0VtcHR5KCkpIHtcclxuXHRcdFx0cmV0dXJuIHsgdmFsdWU6IDAsIHN1Y2Nlc3M6IGZhbHNlIH07XHJcblx0XHR9XHJcblx0XHRyZXR1cm4geyB2YWx1ZTogdGhpcy5yYW5nZUxpc3RbMF0uZmlyc3QoKSwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdH1cclxuXHJcblx0LyoqIEdldHMgdGhlIG1heGltdW0gdmFsdWUgYWNyb3NzIGFsbCBzdWJyYW5nZXMsIG9yIGluZGljYXRlcyBmYWlsdXJlIGlmIGVtcHR5LiAqL1xyXG5cdHB1YmxpYyBnZXRNYXhWYWx1ZSgpOiB7IHZhbHVlOiBudW1iZXI7IHN1Y2Nlc3M6IGJvb2xlYW4gfSB7XHJcblx0XHRpZiAodGhpcy5pc0VtcHR5KCkpIHtcclxuXHRcdFx0cmV0dXJuIHsgdmFsdWU6IDAsIHN1Y2Nlc3M6IGZhbHNlIH07XHJcblx0XHR9XHJcblx0XHRjb25zdCBsYXN0UmFuZ2UgPSB0aGlzLnJhbmdlTGlzdFt0aGlzLnJhbmdlTGlzdC5sZW5ndGggLSAxXTtcclxuXHRcdHJldHVybiB7IHZhbHVlOiBsYXN0UmFuZ2UubGFzdCgpLCBzdWNjZXNzOiB0cnVlIH07XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgZ2V0U3RlcCgpOiBudW1iZXIge1xyXG5cdFx0aWYgKHRoaXMuaXNFbXB0eSgpKSB7XHJcblx0XHRcdHJldHVybiAwO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIHRoaXMucmFuZ2VMaXN0WzBdLmdldFN0ZXAoKTtcclxuXHR9XHJcblx0XHJcbiAgICBwdWJsaWMgZ2V0Qm91bmRhcnkoKTogeyBib3VuZGFyeTogQ29udGlndW91c1JhbmdlOyBzdWNjZXNzOiBib29sZWFuIH0ge1xyXG5cdFx0aWYgKHRoaXMuaXNFbXB0eSgpKSB7XHJcblx0XHRcdHJldHVybiB7IGJvdW5kYXJ5OiBuZXcgQ29udGlndW91c1JhbmdlKCksIHN1Y2Nlc3M6IGZhbHNlIH07XHJcblx0XHR9XHJcblx0XHRjb25zdCBmaXJzdFJhbmdlID0gdGhpcy5yYW5nZUxpc3RbMF07XHJcblx0XHRjb25zdCBsYXN0UmFuZ2UgPSB0aGlzLnJhbmdlTGlzdFt0aGlzLnJhbmdlTGlzdC5sZW5ndGggLSAxXTtcclxuXHRcdHJldHVybiB7IGJvdW5kYXJ5OiBuZXcgQ29udGlndW91c1JhbmdlKGZpcnN0UmFuZ2UuZmlyc3QoKSwgbGFzdFJhbmdlLmxhc3QoKSksIHN1Y2Nlc3M6IHRydWUgfTtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIEFkZHMgYSBzdWJyYW5nZSB0byB0aGUgZGlzam9pbnRlZCByYW5nZS5cclxuXHQgKiBAcGFyYW0gcmFuZ2UgLSBUaGUgc3VicmFuZ2UgdG8gYWRkLlxyXG5cdCAqIEBwYXJhbSBhdXRvTWVyZ2UgLSBXaGVuIHRydWUsIGF0dGVtcHRzIHRvIG1lcmdlIHRoZSBuZXcgcmFuZ2Ugd2l0aCBjb21wYXRpYmxlXHJcblx0ICogICBvdmVybGFwcGluZyBvciBhZGphY2VudCBleGlzdGluZyBzdWJyYW5nZXMgdmlhIGEgdW5pb24gb3BlcmF0aW9uLlxyXG5cdCAqICAgQ29tcGF0aWJpbGl0eSByZXF1aXJlcyB0aGUgc2FtZSBzdGVwIHZhbHVlIGFuZCBhbGlnbmVkIHN0YXJ0czogZXZlcnkgdmFsdWUgaW5cclxuXHQgKiAgIHRoZSBuZXcgcmFuZ2UgbXVzdCBiZSByZWFjaGFibGUgYnkgdHJhdmVyc2luZyB3aXRoIHRoZSBzaGFyZWQgc3RlcCBmcm9tIHRoZVxyXG5cdCAqICAgZXhpc3Rpbmcgc3VicmFuZ2VzIChpLmUuIGAocmFuZ2UuZmlyc3QoKSAtIGV4aXN0aW5nLmZpcnN0KCkpICUgc3RlcCA9PT0gMGApLlxyXG5cdCAqICAgSWYgdGhlIHJhbmdlIGlzIGluY29tcGF0aWJsZSwgcmV0dXJucyBmYWxzZS4gRGVmYXVsdHMgdG8gZmFsc2UuXHJcblx0ICogQHJldHVybnMgVHJ1ZSBpZiB0aGUgcmFuZ2Ugd2FzIGFkZGVkIG9yIG1lcmdlZCBpbnRvIGV4aXN0aW5nIHN1YnJhbmdlcywgZmFsc2UgaWYgcmVqZWN0ZWQuXHJcblx0ICovXHJcblx0cHVibGljIGFkZFN1YlJhbmdlKHJhbmdlOiBEaXNjcmV0ZVJhbmdlLCBhdXRvTWVyZ2U6IGJvb2xlYW4gPSBmYWxzZSk6IGJvb2xlYW4ge1xyXG5cdFx0aWYgKGF1dG9NZXJnZSkge1xyXG5cdFx0XHRpZiAoIXRoaXMuaXNDb21wYXRpYmxlKHJhbmdlKSkge1xyXG5cdFx0XHRcdHJldHVybiBmYWxzZTtcclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0Y29uc3Qgc3RlcCA9IHJhbmdlLmdldFN0ZXAoKTtcclxuXHRcdFx0Y29uc3QgdG9NZXJnZTogRGlzY3JldGVSYW5nZVtdID0gW107XHJcblx0XHRcdGNvbnN0IHRvS2VlcDogRGlzY3JldGVSYW5nZVtdID0gW107XHJcblxyXG5cdFx0XHRmb3IgKGNvbnN0IGV4aXN0aW5nIG9mIHRoaXMucmFuZ2VMaXN0KSB7XHJcblx0XHRcdFx0Y29uc3QgaXNBZGphY2VudE9yT3ZlcmxhcHBpbmcgPVxyXG5cdFx0XHRcdFx0ZXhpc3RpbmcuZmlyc3QoKSA8PSByYW5nZS5sYXN0KCkgKyBzdGVwICYmXHJcblx0XHRcdFx0XHRyYW5nZS5maXJzdCgpIDw9IGV4aXN0aW5nLmxhc3QoKSArIHN0ZXA7XHJcblxyXG5cdFx0XHRcdGlmIChpc0FkamFjZW50T3JPdmVybGFwcGluZykge1xyXG5cdFx0XHRcdFx0dG9NZXJnZS5wdXNoKGV4aXN0aW5nKTtcclxuXHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0dG9LZWVwLnB1c2goZXhpc3RpbmcpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0aWYgKHRvTWVyZ2UubGVuZ3RoID09PSAwKSB7XHJcblx0XHRcdFx0dG9LZWVwLnB1c2gocmFuZ2UpO1xyXG5cdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdGNvbnN0IG5ld0ZpcnN0ID0gTWF0aC5taW4ocmFuZ2UuZmlyc3QoKSwgLi4udG9NZXJnZS5tYXAociA9PiByLmZpcnN0KCkpKTtcclxuXHRcdFx0XHRjb25zdCBuZXdMYXN0ID0gTWF0aC5tYXgocmFuZ2UubGFzdCgpLCAuLi50b01lcmdlLm1hcChyID0+IHIubGFzdCgpKSk7XHJcblx0XHRcdFx0dG9LZWVwLnB1c2gobmV3IERpc2NyZXRlUmFuZ2UobmV3Rmlyc3QsIG5ld0xhc3QsIHN0ZXApKTtcclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0dGhpcy5yYW5nZUxpc3QgPSB0b0tlZXA7XHJcblx0XHRcdHRoaXMucmFuZ2VMaXN0LnNvcnQoKGEsIGIpID0+IGEuZmlyc3QoKSAtIGIuZmlyc3QoKSk7XHJcblx0XHRcdHJldHVybiB0cnVlO1xyXG5cdFx0fVxyXG5cclxuXHRcdGNvbnN0IG92ZXJsYXBwaW5nID0gdGhpcy5pc092ZXJsYXBwaW5nKHJhbmdlKTtcclxuXHRcdGlmICghb3ZlcmxhcHBpbmcpIHtcclxuXHRcdFx0Ly8gaW5zZXJ0IGluIHRoZSBwcm9wZXIgcG9zaXRpb24sIGJ1dCBhc3N1cmUgaXQgaXMgbm90IG92ZXJsYXBwaW5nXHJcblx0XHRcdHRoaXMucmFuZ2VMaXN0LnB1c2gocmFuZ2UpO1xyXG5cdFx0XHR0aGlzLnJhbmdlTGlzdC5zb3J0KChhLCBiKSA9PiBhLmZpcnN0KCkgLSBiLmZpcnN0KCkpO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuICFvdmVybGFwcGluZztcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIFJldHVybnMgdHJ1ZSBpZiB0aGUgZ2l2ZW4gcmFuZ2UgaXMgY29tcGF0aWJsZSB3aXRoIHRoZSBleGlzdGluZyBzdWJyYW5nZXMgZm9yXHJcblx0ICogbWVyZ2luZyBwdXJwb3Nlczogc2FtZSBzdGVwIGFuZCBhbGlnbmVkIHN0YXJ0cyAocmVhY2hhYmxlIHZpYSBzdGVwIHRyYXZlcnNhbCkuXHJcblx0ICogQW4gZW1wdHkgcmFuZ2VMaXN0IGlzIGFsd2F5cyBjb21wYXRpYmxlLlxyXG5cdCAqL1xyXG5cdHByaXZhdGUgaXNDb21wYXRpYmxlKHJhbmdlOiBEaXNjcmV0ZVJhbmdlKTogYm9vbGVhbiB7XHJcblx0XHRpZiAodGhpcy5pc0VtcHR5KCkpIHtcclxuXHRcdFx0cmV0dXJuIHRydWU7XHJcblx0XHR9XHJcblx0XHRjb25zdCBleGlzdGluZyA9IHRoaXMucmFuZ2VMaXN0WzBdO1xyXG5cdFx0cmV0dXJuIHJhbmdlLmdldFN0ZXAoKSA9PT0gZXhpc3RpbmcuZ2V0U3RlcCgpICYmXHJcblx0XHRcdChyYW5nZS5maXJzdCgpIC0gZXhpc3RpbmcuZmlyc3QoKSkgJSBleGlzdGluZy5nZXRTdGVwKCkgPT09IDA7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgaXNPdmVybGFwcGluZyhyYW5nZTogRGlzY3JldGVSYW5nZSk6IGJvb2xlYW4ge1xyXG5cdFx0Zm9yIChjb25zdCBjdXJyUmFuZ2Ugb2YgdGhpcy5yYW5nZUxpc3QpIHtcclxuXHRcdFx0aWYgKGN1cnJSYW5nZS5pc092ZXJsYXBwaW5nKHJhbmdlLmZpcnN0KCksIHJhbmdlLmxhc3QoKSkpIHtcclxuXHRcdFx0XHRyZXR1cm4gdHJ1ZTtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIGZhbHNlO1xyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogU3VidHJhY3RzIGEgcmFuZ2UgZnJvbSB0aGUgY3VycmVudCByYW5nZS5cclxuXHQgKiBAcGFyYW0gc3VidHJhaGVuZFJhbmdlIC0gVGhlIHJhbmdlIHRvIHN1YnRyYWN0LlxyXG5cdCAqIEByZXR1cm5zIFRydWUgaWYgYW55IHBhcnQgb2YgdGhlIHJhbmdlIHdhcyBzdWJ0cmFjdGVkLCBmYWxzZSBvdGhlcndpc2UuXHJcblx0ICovXHJcblx0cHVibGljIHN1YnRyYWN0UmFuZ2Uoc3VidHJhaGVuZFJhbmdlOiBEaXNjcmV0ZVJhbmdlKTogYm9vbGVhbjtcclxuXHRwdWJsaWMgc3VidHJhY3RSYW5nZShzdGFydDogbnVtYmVyLCBzdG9wOiBudW1iZXIpOiBib29sZWFuO1xyXG5cdHB1YmxpYyBzdWJ0cmFjdFJhbmdlKGFyZzE6IERpc2NyZXRlUmFuZ2UgfCBudW1iZXIsIGFyZzI/OiBudW1iZXIpOiBib29sZWFuIHtcclxuXHRcdGlmIChhcmcxIGluc3RhbmNlb2YgRGlzY3JldGVSYW5nZSkge1xyXG5cdFx0XHRyZXR1cm4gdGhpcy5zdWJ0cmFjdFJhbmdlSW1wbChhcmcxLmZpcnN0KCksIGFyZzEubGFzdCgpKTtcclxuXHRcdH0gZWxzZSBpZiAoYXJnMiAhPT0gdW5kZWZpbmVkKSB7XHJcblx0XHRcdHJldHVybiB0aGlzLnN1YnRyYWN0UmFuZ2VJbXBsKGFyZzEsIGFyZzIpO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIGZhbHNlO1xyXG5cdH1cclxuXHJcblx0cHVibGljIGNsZWFyKCk6IHZvaWQge1xyXG5cdFx0dGhpcy5yYW5nZUxpc3QgPSBbXTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBpc0VtcHR5KCk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuIHRoaXMucmFuZ2VMaXN0Lmxlbmd0aCA9PT0gMDtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBnZXRTdWJSYW5nZUxpc3QoKTogRGlzY3JldGVSYW5nZVtdIHtcclxuXHRcdHJldHVybiBbLi4udGhpcy5yYW5nZUxpc3RdOyAvLyByZXR1cm4gY29weVxyXG5cdH1cclxuXHJcblx0cHVibGljIGdldFN1YlJhbmdlQ291bnQoKTogbnVtYmVyIHtcclxuXHRcdHJldHVybiB0aGlzLnJhbmdlTGlzdC5sZW5ndGg7XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBDaGVja3MgdGhhdCB2YWx1ZSB0IGlzIHdpdGhpbiB0aGUgYm91bmRhcmllcyBhbmQgaXMgcmVhY2hhYmxlIHZpYSBzdGVwIHZhbHVlXHJcblx0ICovXHJcblx0cHVibGljIGNvbnRhaW5zKHQ6IG51bWJlcik6IGJvb2xlYW4ge1xyXG5cdFx0Zm9yIChjb25zdCByIG9mIHRoaXMucmFuZ2VMaXN0KSB7XHJcblx0XHRcdGlmIChyLmNvbnRhaW5zKHQpKSB7XHJcblx0XHRcdFx0cmV0dXJuIHRydWU7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHRcdHJldHVybiBmYWxzZTtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIENoZWNrcyB0aGF0IHZhbHVlIHQgaXMgaW4gdGhlIHJhbmdlLCBidXQgZG9lcyBub3QgZ3VhcmFudGVlIGl0IGlzIHJlYWNoYWJsZSB2aWEgc3RlcCB2YWx1ZVxyXG5cdCAqL1xyXG5cdHB1YmxpYyBpc1dpdGhpbih0OiBudW1iZXIpOiBib29sZWFuIHtcclxuXHRcdGZvciAoY29uc3QgciBvZiB0aGlzLnJhbmdlTGlzdCkge1xyXG5cdFx0XHRpZiAoci5pc1dpdGhpbih0KSkge1xyXG5cdFx0XHRcdHJldHVybiB0cnVlO1xyXG5cdFx0XHR9XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gZmFsc2U7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgY291bnQoKTogbnVtYmVyIHtcclxuXHRcdGxldCBjb3VudCA9IDA7XHJcblx0XHRmb3IgKGNvbnN0IHIgb2YgdGhpcy5yYW5nZUxpc3QpIHtcclxuXHRcdFx0Y291bnQgKz0gci5jb3VudCgpO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIGNvdW50O1xyXG5cdH1cclxuXHJcblx0cHVibGljIHVud3JhcCgpOiBudW1iZXJbXSB7XHJcblx0XHRjb25zdCBsaXN0OiBudW1iZXJbXSA9IFtdO1xyXG5cdFx0Zm9yIChjb25zdCByIG9mIHRoaXMucmFuZ2VMaXN0KSB7XHJcblx0XHRcdGNvbnN0IHVud3JhcHBlZFJhbmdlID0gci51bndyYXAoKTtcclxuXHRcdFx0bGlzdC5wdXNoKC4uLnVud3JhcHBlZFJhbmdlKTtcclxuXHRcdH1cclxuXHRcdHJldHVybiBsaXN0O1xyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogSm9pbnMgYWRqYWNlbnQgc3VicmFuZ2VzIG9ubHkgaWYgdGhlIGZpcnN0IHN1YnJhbmdlIGVuZHMgb24gdGhlIHNhbWUgdmFsdWVcclxuXHQgKiBhcyB0aGUgc2Vjb25kIHN1YnJhbmdlIHN0YXJ0c1xyXG5cdCAqL1xyXG5cdHB1YmxpYyBzdGl0Y2hDb250aWd1b3VzKCk6IHZvaWQge1xyXG5cdFx0aWYgKHRoaXMuZ2V0U3ViUmFuZ2VDb3VudCgpIDw9IDEpIHtcclxuXHRcdFx0cmV0dXJuO1xyXG5cdFx0fVxyXG5cclxuXHRcdGNvbnN0IG5ld1JhbmdlTGlzdDogRGlzY3JldGVSYW5nZVtdID0gW107XHJcblxyXG5cdFx0Ly8gU3RhcnQgd2l0aCBmaXJzdCB0d28gcmFuZ2VzXHJcblx0XHRsZXQgY3VycmVudFJhbmdlID0gRGlzam9pbnRlZERpc2NyZXRlUmFuZ2Uuc3RpdGNoQ29udGlndW91cyh0aGlzLnJhbmdlTGlzdFswXSwgdGhpcy5yYW5nZUxpc3RbMV0pO1xyXG5cclxuXHRcdGNvbnN0IGVtcHR5UmFuZ2UgPSBuZXcgRGlzY3JldGVSYW5nZSgpO1xyXG5cdFx0aWYgKCFjdXJyZW50UmFuZ2UuZXF1YWxzKGVtcHR5UmFuZ2UpKSB7XHJcblx0XHRcdG5ld1JhbmdlTGlzdC5wdXNoKGN1cnJlbnRSYW5nZSk7XHJcblx0XHR9IGVsc2Uge1xyXG5cdFx0XHRuZXdSYW5nZUxpc3QucHVzaCh0aGlzLnJhbmdlTGlzdFswXSk7XHJcblx0XHRcdG5ld1JhbmdlTGlzdC5wdXNoKHRoaXMucmFuZ2VMaXN0WzFdKTtcclxuXHRcdH1cclxuXHJcblx0XHRpZiAodGhpcy5nZXRTdWJSYW5nZUNvdW50KCkgPiAyKSB7XHJcblx0XHRcdGZvciAobGV0IGkgPSAyOyBpIDwgdGhpcy5yYW5nZUxpc3QubGVuZ3RoOyBpKyspIHtcclxuXHRcdFx0XHRjb25zdCBsYXN0SW5OZXcgPSBuZXdSYW5nZUxpc3RbbmV3UmFuZ2VMaXN0Lmxlbmd0aCAtIDFdO1xyXG5cdFx0XHRcdGN1cnJlbnRSYW5nZSA9IERpc2pvaW50ZWREaXNjcmV0ZVJhbmdlLnN0aXRjaENvbnRpZ3VvdXMobGFzdEluTmV3LCB0aGlzLnJhbmdlTGlzdFtpXSk7XHJcblxyXG5cdFx0XHRcdGlmICghY3VycmVudFJhbmdlLmVxdWFscyhlbXB0eVJhbmdlKSkge1xyXG5cdFx0XHRcdFx0Ly8gUmVwbGFjZSBsYXN0IHdpdGggc3RpdGNoZWQgdmVyc2lvblxyXG5cdFx0XHRcdFx0bmV3UmFuZ2VMaXN0W25ld1JhbmdlTGlzdC5sZW5ndGggLSAxXSA9IGN1cnJlbnRSYW5nZTtcclxuXHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0bmV3UmFuZ2VMaXN0LnB1c2godGhpcy5yYW5nZUxpc3RbaV0pO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cclxuXHRcdHRoaXMucmFuZ2VMaXN0ID0gbmV3UmFuZ2VMaXN0O1xyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogVHdvIERpc2pvaW50ZWRDb21wbGV4UmFuZ2VzIGFyZSBlcXVhbCBpZiB0aGV5IGhhdmUgdGhlIHNhbWUgbnVtYmVyIG9mIHN1YnJhbmdlcyBhbmQgZWFjaCBjb3JyZXNwb25kaW5nIHN1YnJhbmdlIGlzIGVxdWFsLlxyXG5cdCAqL1xyXG5cdHB1YmxpYyBlcXVhbHMob3RoZXI6IERpc2pvaW50ZWREaXNjcmV0ZVJhbmdlKTogYm9vbGVhbiB7XHJcblx0XHQvLyBDaGVjayBpZiB0aGUgbnVtYmVyIG9mIHN1YnJhbmdlcyBpcyB0aGUgc2FtZVxyXG5cdFx0aWYgKHRoaXMuZ2V0U3ViUmFuZ2VDb3VudCgpICE9PSBvdGhlci5nZXRTdWJSYW5nZUNvdW50KCkpIHtcclxuXHRcdFx0cmV0dXJuIGZhbHNlO1xyXG5cdFx0fVxyXG5cclxuXHRcdC8vIENoZWNrIGVxdWFsaXR5IG9mIGNvcnJlc3BvbmRpbmcgc3VicmFuZ2VzXHJcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucmFuZ2VMaXN0Lmxlbmd0aDsgaSsrKSB7XHJcblx0XHRcdGlmICghdGhpcy5yYW5nZUxpc3RbaV0uZXF1YWxzKG90aGVyLmdldFN1YlJhbmdlTGlzdCgpW2ldKSkge1xyXG5cdFx0XHRcdHJldHVybiBmYWxzZTtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cclxuXHRcdHJldHVybiB0cnVlO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBzdWJ0cmFjdFJhbmdlSW1wbChzdGFydDogbnVtYmVyLCBzdG9wOiBudW1iZXIpOiBib29sZWFuIHtcclxuXHRcdGNvbnN0IG5ld1JhbmdlczogRGlzY3JldGVSYW5nZVtdID0gW107XHJcblxyXG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnJhbmdlTGlzdC5sZW5ndGg7ICkge1xyXG5cdFx0XHRjb25zdCByYW5nZUl0ZXIgPSB0aGlzLnJhbmdlTGlzdFtpXTtcclxuXHJcblx0XHRcdGlmIChyYW5nZUl0ZXIuaXNPdmVybGFwcGluZyhzdGFydCwgc3RvcCkpIHtcclxuXHRcdFx0XHRpZiAoc3RhcnQgPD0gcmFuZ2VJdGVyLmZpcnN0KCkgJiYgc3RvcCA+PSByYW5nZUl0ZXIubGFzdCgpKSB7XHJcblx0XHRcdFx0XHQvLyBDb21wbGV0ZSBvdmVybGFwOyBlbnRpcmUgc3VicmFuZ2UgZ29lcyBhd2F5XHJcblx0XHRcdFx0XHR0aGlzLnJhbmdlTGlzdC5zcGxpY2UoaSwgMSk7XHJcblx0XHRcdFx0XHQvLyBEb24ndCBpbmNyZW1lbnQgaSwgY29udGludWUgd2l0aCBzYW1lIGluZGV4XHJcblx0XHRcdFx0fSBlbHNlIGlmIChzdGFydCA+IHJhbmdlSXRlci5maXJzdCgpICYmIHN0b3AgPCByYW5nZUl0ZXIubGFzdCgpKSB7XHJcblx0XHRcdFx0XHQvLyBTdWJ0cmFoZW5kIGlzIGZ1bGx5IGNvbnRhaW5lZCB3aXRoaW4gdGhlIHN1YnJhbmdlXHJcblx0XHRcdFx0XHQvLyBTcGxpdCBpbnRvIHR3byByYW5nZXNcclxuXHJcblx0XHRcdFx0XHRjb25zdCBjb3JyZWN0aW9uQ29lZmYgPSAoc3RhcnQgLSByYW5nZUl0ZXIuZmlyc3QoKSkgJSByYW5nZUl0ZXIuZ2V0U3RlcCgpID09PSAwID8gLTEgOiAwO1xyXG5cdFx0XHRcdFx0Y29uc3QgbmV3U3RvcExlZnQgPVxyXG5cdFx0XHRcdFx0XHRyYW5nZUl0ZXIuZmlyc3QoKSArXHJcblx0XHRcdFx0XHRcdHJhbmdlSXRlci5nZXRTdGVwKCkgKlxyXG5cdFx0XHRcdFx0XHRcdChNYXRoLmZsb29yKChzdGFydCAtIHJhbmdlSXRlci5maXJzdCgpKSAvIHJhbmdlSXRlci5nZXRTdGVwKCkpICsgY29ycmVjdGlvbkNvZWZmKTtcclxuXHRcdFx0XHRcdG5ld1Jhbmdlcy5wdXNoKG5ldyBEaXNjcmV0ZVJhbmdlKHJhbmdlSXRlci5maXJzdCgpLCBuZXdTdG9wTGVmdCwgcmFuZ2VJdGVyLmdldFN0ZXAoKSkpO1xyXG5cclxuXHRcdFx0XHRcdGNvbnN0IG5ld1N0YXJ0UmlnaHQgPVxyXG5cdFx0XHRcdFx0XHRyYW5nZUl0ZXIuZmlyc3QoKSArXHJcblx0XHRcdFx0XHRcdHJhbmdlSXRlci5nZXRTdGVwKCkgKiAoMSArIE1hdGguZmxvb3IoKHN0b3AgLSByYW5nZUl0ZXIuZmlyc3QoKSkgLyByYW5nZUl0ZXIuZ2V0U3RlcCgpKSk7XHJcblx0XHRcdFx0XHRuZXdSYW5nZXMucHVzaChuZXcgRGlzY3JldGVSYW5nZShuZXdTdGFydFJpZ2h0LCByYW5nZUl0ZXIubGFzdCgpLCByYW5nZUl0ZXIuZ2V0U3RlcCgpKSk7XHJcblxyXG5cdFx0XHRcdFx0dGhpcy5yYW5nZUxpc3Quc3BsaWNlKGksIDEpO1xyXG5cdFx0XHRcdH0gZWxzZSBpZiAoc3RvcCA+PSByYW5nZUl0ZXIuZmlyc3QoKSAmJiBzdGFydCA8IHJhbmdlSXRlci5maXJzdCgpKSB7XHJcblx0XHRcdFx0XHQvLyBMZWZ0IHNpZGUgb2YgdGhlIHN1YnJhbmdlIGlzIHRvIGJlIHJlbW92ZWRcclxuXHRcdFx0XHRcdGNvbnN0IG5ld1N0YXJ0ID1cclxuXHRcdFx0XHRcdFx0cmFuZ2VJdGVyLmZpcnN0KCkgK1xyXG5cdFx0XHRcdFx0XHRyYW5nZUl0ZXIuZ2V0U3RlcCgpICogKDEgKyBNYXRoLmZsb29yKChzdG9wIC0gcmFuZ2VJdGVyLmZpcnN0KCkpIC8gcmFuZ2VJdGVyLmdldFN0ZXAoKSkpO1xyXG5cdFx0XHRcdFx0bmV3UmFuZ2VzLnB1c2gobmV3IERpc2NyZXRlUmFuZ2UobmV3U3RhcnQsIHJhbmdlSXRlci5sYXN0KCksIHJhbmdlSXRlci5nZXRTdGVwKCkpKTtcclxuXHRcdFx0XHRcdHRoaXMucmFuZ2VMaXN0LnNwbGljZShpLCAxKTtcclxuXHRcdFx0XHR9IGVsc2UgaWYgKHJhbmdlSXRlci5sYXN0KCkgPj0gc3RhcnQgJiYgcmFuZ2VJdGVyLmxhc3QoKSA8IHN0b3ApIHtcclxuXHRcdFx0XHRcdC8vIFJpZ2h0IHNpZGUgb2YgdGhlIHN1YnJhbmdlIGlzIHRvIGJlIHJlbW92ZWRcclxuXHRcdFx0XHRcdGNvbnN0IGNvcnJlY3Rpb25Db2VmZiA9IChzdGFydCAtIHJhbmdlSXRlci5maXJzdCgpKSAlIHJhbmdlSXRlci5nZXRTdGVwKCkgPT09IDAgPyAtMSA6IDA7XHJcblx0XHRcdFx0XHRjb25zdCBuZXdTdG9wID1cclxuXHRcdFx0XHRcdFx0cmFuZ2VJdGVyLmZpcnN0KCkgK1xyXG5cdFx0XHRcdFx0XHRyYW5nZUl0ZXIuZ2V0U3RlcCgpICpcclxuXHRcdFx0XHRcdFx0XHQoTWF0aC5mbG9vcigoc3RhcnQgLSByYW5nZUl0ZXIuZmlyc3QoKSkgLyByYW5nZUl0ZXIuZ2V0U3RlcCgpKSArIGNvcnJlY3Rpb25Db2VmZik7XHJcblx0XHRcdFx0XHRuZXdSYW5nZXMucHVzaChuZXcgRGlzY3JldGVSYW5nZShyYW5nZUl0ZXIuZmlyc3QoKSwgbmV3U3RvcCwgcmFuZ2VJdGVyLmdldFN0ZXAoKSkpO1xyXG5cdFx0XHRcdFx0dGhpcy5yYW5nZUxpc3Quc3BsaWNlKGksIDEpO1xyXG5cdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRpKys7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdGkrKztcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cclxuXHRcdC8vIEFkZCBuZXcgcmFuZ2VzIGFuZCBzb3J0XHJcblx0XHRmb3IgKGNvbnN0IHIgb2YgbmV3UmFuZ2VzKSB7XHJcblx0XHRcdHRoaXMucmFuZ2VMaXN0LnB1c2gocik7XHJcblx0XHR9XHJcblx0XHR0aGlzLnJhbmdlTGlzdC5zb3J0KChhLCBiKSA9PiBhLmZpcnN0KCkgLSBiLmZpcnN0KCkpO1xyXG5cclxuXHRcdHJldHVybiB0cnVlO1xyXG5cdH1cclxufVxyXG4iLCJpbXBvcnQgeyBDb250aWd1b3VzUmFuZ2UgfSBmcm9tICcuL2JvdW5kYXJ5JztcclxuaW1wb3J0IHsgQ29udGlndW91c1JhbmdlU2V0IH0gZnJvbSAnLi9zcGFyc2UtYm91bmRhcnknO1xyXG5cclxuLyoqXHJcbiAqIEZyZXF1ZW5jeUdyb3VwIGlzIGEgZG9tYWluLXNwZWNpZmljIGZhY2FkZSBvdmVyIFNwYXJzZUJvdW5kYXJ5IGZvciBtYW5hZ2luZ1xyXG4gKiBmcmVxdWVuY3kgcmFuZ2VzIGFuZCBzaW5nbGUgZnJlcXVlbmN5IHBvaW50cy5cclxuICpcclxuICogVGhlIGNsYXNzIG1haW50YWlucyB0d28tc3RhdGUgc3RvcmFnZTpcclxuICogIC0gU2VwYXJhdGVkOiByYW5nZXMgbGl2ZSBpbiBmcmVxUmFuZ2VzLCBzaW5nbGVzIGxpdmUgaW4gZnJlcVNpbmdsZXMuXHJcbiAqICAtIE1lcmdlZDogZXZlcnl0aGluZyBpcyB1bmlmaWVkIGluIGZyZXFSYW5nZXMgKHNpbmdsZXMgYXMgcG9pbnQgcmFuZ2VzKSxcclxuICogICAgICAgICAgICBmcmVxU2luZ2xlcyBpcyBlbXB0eS5cclxuICpcclxuICogQWRkaW5nIHdpdGggYXV0b01lcmdlPXRydWUgdHJpZ2dlcnMgYSBmdWxsIG1lcmdlIGludG8gZnJlcVJhbmdlcy5cclxuICogQWRkaW5nIHdpdGggYXV0b01lcmdlPWZhbHNlIChkZWZhdWx0KSBrZWVwcyB0aGUgaXRlbSBpbiBpdHMgcmVzcGVjdGl2ZVxyXG4gKiBjb2xsZWN0aW9uIHdpdGhvdXQgYWx0ZXJpbmcgdGhlIGV4aXN0aW5nIHN0YXRlLlxyXG4gKlxyXG4gKiBBbGwgdmFsdWVzIGFyZSBlbmZvcmNlZCBhcyBpbnRlZ2VycyB0aHJvdWdoIHNpbGVudCByb3VuZGluZy5cclxuICovXHJcbmV4cG9ydCBjbGFzcyBGcmVxdWVuY3lHcm91cCB7XHJcblx0cHJpdmF0ZSBmcmVxUmFuZ2VzOiBDb250aWd1b3VzUmFuZ2VTZXQ7XHJcblx0cHJpdmF0ZSBmcmVxU2luZ2xlczogbnVtYmVyW107XHJcblxyXG5cdGNvbnN0cnVjdG9yKCk7XHJcblx0Y29uc3RydWN0b3IoZ3JvdXA6IEZyZXF1ZW5jeUdyb3VwKTtcclxuXHRjb25zdHJ1Y3Rvcihhcmc/OiBGcmVxdWVuY3lHcm91cCkge1xyXG5cdFx0dGhpcy5mcmVxUmFuZ2VzID0gbmV3IENvbnRpZ3VvdXNSYW5nZVNldCgpO1xyXG5cdFx0dGhpcy5mcmVxU2luZ2xlcyA9IFtdO1xyXG5cdFx0aWYgKGFyZyBpbnN0YW5jZW9mIEZyZXF1ZW5jeUdyb3VwKSB7XHJcblx0XHRcdHRoaXMuZnJlcVJhbmdlcyA9IG5ldyBDb250aWd1b3VzUmFuZ2VTZXQoYXJnLmZyZXFSYW5nZXMpO1xyXG5cdFx0XHR0aGlzLmZyZXFTaW5nbGVzID0gWy4uLmFyZy5mcmVxU2luZ2xlc107XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHQvLyDilIDilIAgU3RhdGljIGhlbHBlcnMg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXHJcblxyXG5cdC8qKlxyXG5cdCAqIFN0aXRjaGVzIHN1Yi1yYW5nZXMgdGhhdCBhcmUgYWRqYWNlbnQgaW4gdGhlIGludGVnZXIgZG9tYWluIChhLm1heCArIDEgPT0gYi5taW4pXHJcblx0ICogaW50byBhIHNpbmdsZSB3aWRlciByYW5nZS4gTXVzdCBiZSBjYWxsZWQgYWZ0ZXIgYW55IGF1dG9NZXJnZSBvcGVyYXRpb24gb24gYVxyXG5cdCAqIENvbnRpZ3VvdXNSYW5nZVNldCB0aGF0IHJlcHJlc2VudHMgaW50ZWdlciBmcmVxdWVuY2llcy5cclxuXHQgKi9cclxuXHRwcml2YXRlIHN0YXRpYyBtZXJnZUludGVnZXJBZGphY2VudChzZXQ6IENvbnRpZ3VvdXNSYW5nZVNldCk6IENvbnRpZ3VvdXNSYW5nZVNldCB7XHJcblx0XHRjb25zdCByYW5nZXMgPSBzZXQuZ2V0U3ViQ29udGlndW91c1JhbmdlcygpOyAvLyBhbHJlYWR5IHNvcnRlZCBieSBtaW5cclxuXHRcdGlmIChyYW5nZXMubGVuZ3RoIDw9IDEpIHJldHVybiBzZXQ7XHJcblx0XHRjb25zdCBtZXJnZWQ6IENvbnRpZ3VvdXNSYW5nZVtdID0gW3Jhbmdlc1swXV07XHJcblx0XHRmb3IgKGxldCBpID0gMTsgaSA8IHJhbmdlcy5sZW5ndGg7IGkrKykge1xyXG5cdFx0XHRjb25zdCBsYXN0ID0gbWVyZ2VkW21lcmdlZC5sZW5ndGggLSAxXTtcclxuXHRcdFx0Y29uc3QgY3VyciA9IHJhbmdlc1tpXTtcclxuXHRcdFx0aWYgKGxhc3QubWF4KCkgKyAxID49IGN1cnIubWluKCkpIHtcclxuXHRcdFx0XHQvLyBhZGphY2VudCBvciBvdmVybGFwcGluZyBpbiBpbnRlZ2VyIHNwYWNlIOKAlCBleHRlbmQgdGhlIGxhc3QgcmFuZ2VcclxuXHRcdFx0XHRtZXJnZWRbbWVyZ2VkLmxlbmd0aCAtIDFdID0gbmV3IENvbnRpZ3VvdXNSYW5nZShsYXN0Lm1pbigpLCBNYXRoLm1heChsYXN0Lm1heCgpLCBjdXJyLm1heCgpKSk7XHJcblx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0bWVyZ2VkLnB1c2goY3Vycik7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHRcdGNvbnN0IHJlc3VsdCA9IG5ldyBDb250aWd1b3VzUmFuZ2VTZXQoKTtcclxuXHRcdGZvciAoY29uc3QgciBvZiBtZXJnZWQpIHJlc3VsdC5hZGRDb250aWd1b3VzUmFuZ2UociwgZmFsc2UpO1xyXG5cdFx0cmV0dXJuIHJlc3VsdDtcclxuXHR9XHJcblxyXG5cdC8qKiBSZXR1cm5zIGEgbWVyZ2VkIENvbnRpZ3VvdXNSYW5nZVNldCBmcm9tIGEgRnJlcXVlbmN5R3JvdXAgd2l0aG91dCBtdXRhdGluZyBpdC4gKi9cclxuXHRwcml2YXRlIHN0YXRpYyB0b01lcmdlZFNldChnOiBGcmVxdWVuY3lHcm91cCk6IENvbnRpZ3VvdXNSYW5nZVNldCB7XHJcblx0XHRjb25zdCBzZXQgPSBuZXcgQ29udGlndW91c1JhbmdlU2V0KGcuZnJlcVJhbmdlcyk7XHJcblx0XHRmb3IgKGNvbnN0IGYgb2YgZy5mcmVxU2luZ2xlcykge1xyXG5cdFx0XHRzZXQuYWRkQ29udGlndW91c1JhbmdlKG5ldyBDb250aWd1b3VzUmFuZ2UoZiwgZiksIHRydWUpO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIEZyZXF1ZW5jeUdyb3VwLm1lcmdlSW50ZWdlckFkamFjZW50KHNldCk7XHJcblx0fVxyXG5cclxuXHQvKiogQ3JlYXRlcyBhIG1lcmdlZCB1bmlvbiBvZiB0d28gRnJlcXVlbmN5R3JvdXBzLiAqL1xyXG5cdHB1YmxpYyBzdGF0aWMgdW5pb24oZzE6IEZyZXF1ZW5jeUdyb3VwLCBnMjogRnJlcXVlbmN5R3JvdXApOiBGcmVxdWVuY3lHcm91cCB7XHJcblx0XHRjb25zdCBtZXJnZWQxID0gRnJlcXVlbmN5R3JvdXAudG9NZXJnZWRTZXQoZzEpO1xyXG5cdFx0Y29uc3QgbWVyZ2VkMiA9IEZyZXF1ZW5jeUdyb3VwLnRvTWVyZ2VkU2V0KGcyKTtcclxuXHRcdGNvbnN0IHJlc3VsdCA9IG5ldyBGcmVxdWVuY3lHcm91cCgpO1xyXG5cdFx0cmVzdWx0LmZyZXFSYW5nZXMgPSBGcmVxdWVuY3lHcm91cC5tZXJnZUludGVnZXJBZGphY2VudChDb250aWd1b3VzUmFuZ2VTZXQudW5pb24obWVyZ2VkMSwgbWVyZ2VkMikpO1xyXG5cdFx0cmV0dXJuIHJlc3VsdDtcclxuXHR9XHJcblxyXG5cdC8qKiBDcmVhdGVzIGEgbWVyZ2VkIGludGVyc2VjdGlvbiBvZiB0d28gRnJlcXVlbmN5R3JvdXBzLiAqL1xyXG5cdHB1YmxpYyBzdGF0aWMgaW50ZXJzZWN0aW9uKGcxOiBGcmVxdWVuY3lHcm91cCwgZzI6IEZyZXF1ZW5jeUdyb3VwKTogRnJlcXVlbmN5R3JvdXAge1xyXG5cdFx0Y29uc3QgbWVyZ2VkMSA9IEZyZXF1ZW5jeUdyb3VwLnRvTWVyZ2VkU2V0KGcxKTtcclxuXHRcdGNvbnN0IG1lcmdlZDIgPSBGcmVxdWVuY3lHcm91cC50b01lcmdlZFNldChnMik7XHJcblx0XHRjb25zdCByZXN1bHQgPSBuZXcgRnJlcXVlbmN5R3JvdXAoKTtcclxuXHRcdHJlc3VsdC5mcmVxUmFuZ2VzID0gRnJlcXVlbmN5R3JvdXAubWVyZ2VJbnRlZ2VyQWRqYWNlbnQoQ29udGlndW91c1JhbmdlU2V0LmludGVyc2VjdGlvbihtZXJnZWQxLCBtZXJnZWQyKSk7XHJcblx0XHRyZXR1cm4gcmVzdWx0O1xyXG5cdH1cclxuXHJcblx0Ly8g4pSA4pSAIE11dGF0aW9uIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxyXG5cclxuXHQvKipcclxuXHQgKiBNZXJnZXMgYWxsIHNpbmdsZXMgZnJvbSBmcmVxU2luZ2xlcyBpbnRvIGZyZXFSYW5nZXMgYXMgcG9pbnQgcmFuZ2VzIChhdXRvTWVyZ2UpLlxyXG5cdCAqIEFmdGVyIHRoaXMgY2FsbCBmcmVxU2luZ2xlcyBpcyBlbXB0eSBhbmQgdGhlIGdyb3VwIGlzIGluIG1lcmdlZCBzdGF0ZS5cclxuXHQgKi9cclxuXHRwdWJsaWMgbWVyZ2UoKTogdm9pZCB7XHJcblx0XHR0aGlzLmZyZXFSYW5nZXMgPSBuZXcgQ29udGlndW91c1JhbmdlU2V0KHRoaXMuZnJlcVJhbmdlcyk7XHJcblx0XHRmb3IgKGNvbnN0IGYgb2YgdGhpcy5mcmVxU2luZ2xlcykge1xyXG5cdFx0XHR0aGlzLmZyZXFSYW5nZXMuYWRkQ29udGlndW91c1JhbmdlKG5ldyBDb250aWd1b3VzUmFuZ2UoZiwgZiksIHRydWUpO1xyXG5cdFx0fVxyXG5cdFx0dGhpcy5mcmVxU2luZ2xlcyA9IFtdO1xyXG5cdFx0dGhpcy5mcmVxUmFuZ2VzID0gRnJlcXVlbmN5R3JvdXAubWVyZ2VJbnRlZ2VyQWRqYWNlbnQodGhpcy5mcmVxUmFuZ2VzKTtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIEFkZHMgYSBmcmVxdWVuY3kgcmFuZ2UuXHJcblx0ICogQHBhcmFtIGF1dG9NZXJnZSAtIFdoZW4gdHJ1ZSwgYWRkcyB3aXRoIG1lcmdlIGludG8gZnJlcVJhbmdlcyBhbmQgYWJzb3Jic1xyXG5cdCAqICAgYWxsIGZyZXFTaW5nbGVzIGludG8gZnJlcVJhbmdlcy4gV2hlbiBmYWxzZSwgYWRkcyB0byBmcmVxUmFuZ2VzIHdpdGhvdXRcclxuXHQgKiAgIG1lcmdpbmcgdGhlIGV4aXN0aW5nIHN0YXRlLlxyXG5cdCAqL1xyXG5cdHB1YmxpYyBhZGRGcmVxdWVuY3lSYW5nZShjb250aWd1b3VzUmFuZ2U6IENvbnRpZ3VvdXNSYW5nZSwgYXV0b01lcmdlID0gZmFsc2UpOiB2b2lkIHtcclxuXHRcdHRoaXMuZnJlcVJhbmdlcy5hZGRDb250aWd1b3VzUmFuZ2UoY29udGlndW91c1JhbmdlLCBhdXRvTWVyZ2UpO1xyXG5cdFx0aWYgKGF1dG9NZXJnZSkge1xyXG5cdFx0XHR0aGlzLm1lcmdlKCk7XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBBZGRzIGEgc2luZ2xlIGZyZXF1ZW5jeS5cclxuXHQgKiBAcGFyYW0gYXV0b01lcmdlIC0gV2hlbiB0cnVlLCBhZGRzIGFzIGEgcG9pbnQgcmFuZ2UgaW50byBmcmVxUmFuZ2VzICh3aXRoIG1lcmdlKVxyXG5cdCAqICAgYW5kIGFic29yYnMgYWxsIGZyZXFTaW5nbGVzLiBXaGVuIGZhbHNlLCBhZGRzIHRvIGZyZXFTaW5nbGVzOyBza2lwcyBkdXBsaWNhdGVzLlxyXG5cdCAqL1xyXG5cdHB1YmxpYyBhZGRTaW5nbGVGcmVxdWVuY3koZnJlcXVlbmN5OiBudW1iZXIsIGF1dG9NZXJnZSA9IGZhbHNlKTogdm9pZCB7XHJcblx0XHRjb25zdCBmID0gTWF0aC5yb3VuZChmcmVxdWVuY3kpO1xyXG5cdFx0aWYgKGF1dG9NZXJnZSkge1xyXG5cdFx0XHQvLyBBZGQgdGhlIG5ldyB2YWx1ZSBhcyBhIHBvaW50IHJhbmdlLCB0aGVuIGFic29yYiBhbGwgZXhpc3Rpbmcgc2luZ2xlcyB0b29cclxuXHRcdFx0dGhpcy5mcmVxUmFuZ2VzLmFkZENvbnRpZ3VvdXNSYW5nZShuZXcgQ29udGlndW91c1JhbmdlKGYsIGYpLCB0cnVlKTtcclxuXHRcdFx0dGhpcy5tZXJnZSgpO1xyXG5cdFx0fSBlbHNlIHtcclxuXHRcdFx0aWYgKCF0aGlzLmZyZXFTaW5nbGVzLmluY2x1ZGVzKGYpKSB7XHJcblx0XHRcdFx0dGhpcy5mcmVxU2luZ2xlcy5wdXNoKGYpO1xyXG5cdFx0XHRcdHRoaXMuZnJlcVNpbmdsZXMuc29ydCgoYSwgYikgPT4gYSAtIGIpO1xyXG5cdFx0XHR9XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBSZW1vdmVzIGEgZnJlcXVlbmN5IHJhbmdlLlxyXG5cdCAqIEBwYXJhbSBzdHJpY3QgLSBXaGVuIHRydWUsIG9ubHkgcmVtb3ZlcyBpZiB0aGUgZXhhY3QgcmFuZ2UgZXhpc3RzIGluIGZyZXFSYW5nZXMuXHJcblx0ICogICBXaGVuIGZhbHNlLCBzdWJ0cmFjdHMgdGhlIHJhbmdlIGZyb20gYW55IG92ZXJsYXBwaW5nIHN1Yi1yYW5nZXMgYW5kIGFsc29cclxuXHQgKiAgIHJlbW92ZXMgYW55IHNpbmdsZXMgdGhhdCBmYWxsIHdpdGhpbiB0aGUgcmVtb3ZlZCByYW5nZS5cclxuXHQgKiBAcmV0dXJucyBUcnVlIGlmIGFueXRoaW5nIHdhcyByZW1vdmVkLlxyXG5cdCAqL1xyXG5cdHB1YmxpYyByZW1vdmVGcmVxdWVuY3lSYW5nZShjb250aWd1b3VzUmFuZ2U6IENvbnRpZ3VvdXNSYW5nZSwgc3RyaWN0ID0gZmFsc2UpOiBib29sZWFuIHtcclxuXHRcdGNvbnN0IHN1YlJhbmdlcyA9IHRoaXMuZnJlcVJhbmdlcy5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCk7XHJcblx0XHRpZiAoc3RyaWN0KSB7XHJcblx0XHRcdGNvbnN0IGV4YWN0TWF0Y2ggPSBzdWJSYW5nZXMuc29tZShyID0+IHIuZXF1YWxzKGNvbnRpZ3VvdXNSYW5nZSkpO1xyXG5cdFx0XHRpZiAoIWV4YWN0TWF0Y2gpIHJldHVybiBmYWxzZTtcclxuXHRcdFx0dGhpcy5mcmVxUmFuZ2VzID0gbmV3IENvbnRpZ3VvdXNSYW5nZVNldCgpO1xyXG5cdFx0XHRmb3IgKGNvbnN0IHIgb2Ygc3ViUmFuZ2VzKSB7XHJcblx0XHRcdFx0aWYgKCFyLmVxdWFscyhjb250aWd1b3VzUmFuZ2UpKSB7XHJcblx0XHRcdFx0XHR0aGlzLmZyZXFSYW5nZXMuYWRkQ29udGlndW91c1JhbmdlKHIsIGZhbHNlKTtcclxuXHRcdFx0XHR9XHJcblx0XHRcdH1cclxuXHRcdFx0cmV0dXJuIHRydWU7XHJcblx0XHR9XHJcblxyXG5cdFx0dGhpcy5mcmVxUmFuZ2VzLnN1YnRyYWN0Q29udGlndW91c1JhbmdlKGNvbnRpZ3VvdXNSYW5nZSk7XHJcblx0XHR0aGlzLmZyZXFTaW5nbGVzID0gdGhpcy5mcmVxU2luZ2xlcy5maWx0ZXIoZiA9PiAhY29udGlndW91c1JhbmdlLmNvbnRhaW5zKGYpKTtcclxuXHRcdHJldHVybiB0cnVlO1xyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogUmVtb3ZlcyBhIHNpbmdsZSBmcmVxdWVuY3kuXHJcblx0ICogQHBhcmFtIHN0cmljdCAtIFdoZW4gdHJ1ZSwgb25seSByZW1vdmVzIGZyb20gZnJlcVNpbmdsZXMgYW5kIHBvaW50IHJhbmdlcyBpblxyXG5cdCAqICAgZnJlcVJhbmdlczsgZG9lcyBub3QgbW9kaWZ5IG5vbi1wb2ludCByYW5nZXMuXHJcblx0ICogICBXaGVuIGZhbHNlLCBhbHNvIHN1YnRyYWN0cyB0aGUgZnJlcXVlbmN5IGZyb20gYW55IGNvbnRhaW5pbmcgbm9uLXBvaW50IHJhbmdlLlxyXG5cdCAqIEByZXR1cm5zIFRydWUgaWYgYW55dGhpbmcgd2FzIHJlbW92ZWQuXHJcblx0ICovXHJcblx0cHVibGljIHJlbW92ZVNpbmdsZUZyZXF1ZW5jeShmcmVxdWVuY3k6IG51bWJlciwgc3RyaWN0ID0gZmFsc2UpOiBib29sZWFuIHtcclxuXHRcdGNvbnN0IGYgPSBNYXRoLnJvdW5kKGZyZXF1ZW5jeSk7XHJcblx0XHRsZXQgcmVtb3ZlZCA9IGZhbHNlO1xyXG5cclxuXHRcdGNvbnN0IHNpbmdsZXNJZHggPSB0aGlzLmZyZXFTaW5nbGVzLmluZGV4T2YoZik7XHJcblx0XHRpZiAoc2luZ2xlc0lkeCAhPT0gLTEpIHtcclxuXHRcdFx0dGhpcy5mcmVxU2luZ2xlcy5zcGxpY2Uoc2luZ2xlc0lkeCwgMSk7XHJcblx0XHRcdHJlbW92ZWQgPSB0cnVlO1xyXG5cdFx0fVxyXG5cclxuXHRcdGNvbnN0IHN1YlJhbmdlcyA9IHRoaXMuZnJlcVJhbmdlcy5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCk7XHJcblx0XHRjb25zdCBoYXNQb2ludFJhbmdlID0gc3ViUmFuZ2VzLnNvbWUociA9PiByLm1pbigpID09PSBmICYmIHIubWF4KCkgPT09IGYpO1xyXG5cdFx0aWYgKGhhc1BvaW50UmFuZ2UpIHtcclxuXHRcdFx0dGhpcy5mcmVxUmFuZ2VzID0gbmV3IENvbnRpZ3VvdXNSYW5nZVNldCgpO1xyXG5cdFx0XHRmb3IgKGNvbnN0IHIgb2Ygc3ViUmFuZ2VzKSB7XHJcblx0XHRcdFx0aWYgKCEoci5taW4oKSA9PT0gZiAmJiByLm1heCgpID09PSBmKSkge1xyXG5cdFx0XHRcdFx0dGhpcy5mcmVxUmFuZ2VzLmFkZENvbnRpZ3VvdXNSYW5nZShyLCBmYWxzZSk7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9XHJcblx0XHRcdHJlbW92ZWQgPSB0cnVlO1xyXG5cdFx0fVxyXG5cclxuXHRcdGlmICghc3RyaWN0ICYmICFyZW1vdmVkKSB7XHJcblx0XHRcdGNvbnN0IGNvdmVyZWRCeVJhbmdlID0gc3ViUmFuZ2VzLnNvbWUociA9PiByLm1pbigpICE9PSByLm1heCgpICYmIHIuY29udGFpbnMoZikpO1xyXG5cdFx0XHRpZiAoY292ZXJlZEJ5UmFuZ2UpIHtcclxuXHRcdFx0XHR0aGlzLmZyZXFSYW5nZXMuc3VidHJhY3RDb250aWd1b3VzUmFuZ2UobmV3IENvbnRpZ3VvdXNSYW5nZShmLCBmKSk7XHJcblx0XHRcdFx0cmVtb3ZlZCA9IHRydWU7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHJcblx0XHRyZXR1cm4gcmVtb3ZlZDtcclxuXHR9XHJcblxyXG5cdC8vIOKUgOKUgCBRdWVyaWVzIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxyXG5cclxuXHQvKipcclxuXHQgKiBDaGVja3MgaWYgYSBmcmVxdWVuY3kgaXMgY29udGFpbmVkIGluIHRoaXMgZ3JvdXAuXHJcblx0ICogQHBhcmFtIHN0cmljdCAtIFdoZW4gZmFsc2UsIHJldHVybnMgdHJ1ZSBpZiB0aGUgZnJlcXVlbmN5IGlzIGluIGZyZXFTaW5nbGVzLFxyXG5cdCAqICAgaXMgYSBwb2ludCByYW5nZSBpbiBmcmVxUmFuZ2VzLCBvciBmYWxscyB3aXRoaW4gYW55IHJhbmdlIGluIGZyZXFSYW5nZXMuXHJcblx0ICogICBXaGVuIHRydWUsIHJldHVybnMgdHJ1ZSBvbmx5IGlmIHRoZSBmcmVxdWVuY3kgaXMgaW4gZnJlcVNpbmdsZXMgb3IgaXMgYW5cclxuXHQgKiAgIGV4YWN0IHBvaW50IHJhbmdlIGluIGZyZXFSYW5nZXMuXHJcblx0ICovXHJcblx0cHVibGljIGNvbnRhaW5zKGZyZXF1ZW5jeTogbnVtYmVyLCBzdHJpY3Q/OiBib29sZWFuKTogYm9vbGVhbjtcclxuXHQvKipcclxuXHQgKiBDaGVja3MgaWYgYSByYW5nZSBpcyBjb250YWluZWQgaW4gdGhpcyBncm91cC5cclxuXHQgKiBAcGFyYW0gc3RyaWN0IC0gV2hlbiBmYWxzZSwgcmV0dXJucyB0cnVlIGlmIGFueSBzaW5nbGUgc3ViLXJhbmdlIGluIGZyZXFSYW5nZXNcclxuXHQgKiAgIGZ1bGx5IGNvdmVycyB0aGUgZ2l2ZW4gcmFuZ2UuXHJcblx0ICogICBXaGVuIHRydWUsIHJldHVybnMgdHJ1ZSBvbmx5IGlmIHRoZSBleGFjdCByYW5nZSBleGlzdHMgYXMgYSBzdWItcmFuZ2UgaW4gZnJlcVJhbmdlcy5cclxuXHQgKi9cclxuXHRwdWJsaWMgY29udGFpbnMoY29udGlndW91c1JhbmdlOiBDb250aWd1b3VzUmFuZ2UsIHN0cmljdD86IGJvb2xlYW4pOiBib29sZWFuO1xyXG5cdHB1YmxpYyBjb250YWlucyhhcmc6IG51bWJlciB8IENvbnRpZ3VvdXNSYW5nZSwgc3RyaWN0ID0gZmFsc2UpOiBib29sZWFuIHtcclxuXHRcdGlmICh0eXBlb2YgYXJnID09PSAnbnVtYmVyJykge1xyXG5cdFx0XHRjb25zdCBmID0gTWF0aC5yb3VuZChhcmcpO1xyXG5cdFx0XHRpZiAodGhpcy5mcmVxU2luZ2xlcy5pbmNsdWRlcyhmKSkgcmV0dXJuIHRydWU7XHJcblx0XHRcdGNvbnN0IHN1YlJhbmdlcyA9IHRoaXMuZnJlcVJhbmdlcy5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCk7XHJcblx0XHRcdGlmIChzdHJpY3QpIHtcclxuXHRcdFx0XHRyZXR1cm4gc3ViUmFuZ2VzLnNvbWUociA9PiByLm1pbigpID09PSBmICYmIHIubWF4KCkgPT09IGYpO1xyXG5cdFx0XHR9XHJcblx0XHRcdHJldHVybiBzdWJSYW5nZXMuc29tZShyID0+IHIuY29udGFpbnMoZikpO1xyXG5cdFx0fVxyXG5cclxuXHRcdGNvbnN0IHN1YlJhbmdlcyA9IHRoaXMuZnJlcVJhbmdlcy5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCk7XHJcblx0XHRjb25zdCBzaW5nbGVzQXNSYW5nZXMgPSB0aGlzLmZyZXFTaW5nbGVzLm1hcChmID0+IG5ldyBDb250aWd1b3VzUmFuZ2UoZiwgZikpO1xyXG5cdFx0Y29uc3QgYWxsUmFuZ2VzID0gWy4uLnN1YlJhbmdlcywgLi4uc2luZ2xlc0FzUmFuZ2VzXTtcclxuXHRcdGlmIChzdHJpY3QpIHtcclxuXHRcdFx0cmV0dXJuIGFsbFJhbmdlcy5zb21lKHIgPT4gci5lcXVhbHMoYXJnKSk7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gYWxsUmFuZ2VzLnNvbWUociA9PiByLmNvbnRhaW5zKGFyZykpO1xyXG5cdH1cclxuXHJcblx0Ly8g4pSA4pSAIEFjY2Vzc29ycyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcclxuXHJcblx0LyoqXHJcblx0ICogUmV0dXJucyBhbGwgc3ViLXJhbmdlcyBmcm9tIGZyZXFSYW5nZXMgcGx1cyBzaW5nbGVzIGZyb20gZnJlcVNpbmdsZXNcclxuXHQgKiBhcyBwb2ludCByYW5nZXMsIHNvcnRlZCBieSBtaW4gdmFsdWUuXHJcblx0ICovXHJcblx0cHVibGljIGdldEJvdW5kYXJpZXMoKTogQ29udGlndW91c1JhbmdlW10ge1xyXG5cdFx0Y29uc3QgcmFuZ2VzID0gdGhpcy5mcmVxUmFuZ2VzLmdldFN1YkNvbnRpZ3VvdXNSYW5nZXMoKTtcclxuXHRcdGNvbnN0IHNpbmdsZXMgPSB0aGlzLmZyZXFTaW5nbGVzLm1hcChmID0+IG5ldyBDb250aWd1b3VzUmFuZ2UoZiwgZikpO1xyXG5cdFx0cmV0dXJuIFsuLi5yYW5nZXMsIC4uLnNpbmdsZXNdLnNvcnQoKGEsIGIpID0+IGEubWluKCkgLSBiLm1pbigpKTtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIFJldHVybnMgYSBzaW5nbGUgQ29udGlndW91c1JhbmdlIHNwYW5uaW5nIGZyb20gbWluIHRvIG1heCBhY3Jvc3MgYWxsXHJcblx0ICogc3ViLXJhbmdlcyBhbmQgc2luZ2xlcywgb3IgbnVsbCBpZiB0aGUgZ3JvdXAgaXMgZW1wdHkuXHJcblx0ICovXHJcblx0cHVibGljIGdldEJvdW5kYXJ5KCk6IENvbnRpZ3VvdXNSYW5nZSB8IG51bGwge1xyXG5cdFx0Y29uc3QgbWluUmVzdWx0ID0gdGhpcy5taW4oKTtcclxuXHRcdGNvbnN0IG1heFJlc3VsdCA9IHRoaXMubWF4KCk7XHJcblx0XHRpZiAoIW1pblJlc3VsdC5zdWNjZXNzIHx8ICFtYXhSZXN1bHQuc3VjY2VzcykgcmV0dXJuIG51bGw7XHJcblx0XHRyZXR1cm4gbmV3IENvbnRpZ3VvdXNSYW5nZShtaW5SZXN1bHQudmFsdWUsIG1heFJlc3VsdC52YWx1ZSk7XHJcblx0fVxyXG5cclxuXHQvKiogUmV0dXJucyBzaW5nbGUgZnJlcXVlbmNpZXMgZnJvbSBmcmVxU2luZ2xlcyBvbmx5IChub3QgbWVyZ2VkIHBvaW50IHJhbmdlcyBpbiBmcmVxUmFuZ2VzKS4gKi9cclxuXHRwdWJsaWMgZ2V0U2luZ2xlRnJlcXVlbmNpZXMoKTogbnVtYmVyW10ge1xyXG5cdFx0cmV0dXJuIFsuLi50aGlzLmZyZXFTaW5nbGVzXTtcclxuXHR9XHJcblxyXG5cdC8qKiBSZXR1cm5zIHBvaW50IHJhbmdlcyAobWluID09PSBtYXgpIHRoYXQgYXJlIHN0b3JlZCBpbiBmcmVxUmFuZ2VzIChlLmcuIGFmdGVyIG1lcmdlKS4gKi9cclxuXHRwdWJsaWMgZ2V0UG9pbnRSYW5nZXMoKTogQ29udGlndW91c1JhbmdlW10ge1xyXG5cdFx0cmV0dXJuIHRoaXMuZnJlcVJhbmdlcy5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCkuZmlsdGVyKHIgPT4gci5taW4oKSA9PT0gci5tYXgoKSk7XHJcblx0fVxyXG5cclxuXHQvKiogUmV0dXJucyBhbGwgbm9uLXBvaW50IHJhbmdlcyBmcm9tIGZyZXFSYW5nZXMuICovXHJcblx0cHVibGljIGdldEZyZXF1ZW5jeVJhbmdlcygpOiBDb250aWd1b3VzUmFuZ2VbXSB7XHJcblx0XHRyZXR1cm4gdGhpcy5mcmVxUmFuZ2VzLmdldFN1YkNvbnRpZ3VvdXNSYW5nZXMoKS5maWx0ZXIociA9PiByLm1pbigpICE9PSByLm1heCgpKTtcclxuXHR9XHJcblxyXG5cdC8qKiBSZXR1cm5zIHRoZSBjb3VudCBvZiBzaW5nbGUgZnJlcXVlbmNpZXMgKGZyZXFTaW5nbGVzICsgcG9pbnQgcmFuZ2VzIGluIGZyZXFSYW5nZXMpLiAqL1xyXG5cdHB1YmxpYyBnZXRTaW5nbGVGcmVxdWVuY3lDb3VudCgpOiBudW1iZXIge1xyXG5cdFx0cmV0dXJuIHRoaXMuZ2V0U2luZ2xlRnJlcXVlbmNpZXMoKS5sZW5ndGg7XHJcblx0fVxyXG5cclxuXHQvKiogUmV0dXJucyB0aGUgY291bnQgb2Ygbm9uLXBvaW50IHJhbmdlcyBpbiBmcmVxUmFuZ2VzLiAqL1xyXG5cdHB1YmxpYyBnZXRGcmVxdWVuY3lSYW5nZUNvdW50KCk6IG51bWJlciB7XHJcblx0XHRyZXR1cm4gdGhpcy5nZXRGcmVxdWVuY3lSYW5nZXMoKS5sZW5ndGg7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgaXNFbXB0eSgpOiBib29sZWFuIHtcclxuXHRcdHJldHVybiB0aGlzLmZyZXFSYW5nZXMuaXNFbXB0eSgpICYmIHRoaXMuZnJlcVNpbmdsZXMubGVuZ3RoID09PSAwO1xyXG5cdH1cclxuXHJcblx0cHVibGljIGNsZWFyKCk6IHZvaWQge1xyXG5cdFx0dGhpcy5mcmVxUmFuZ2VzID0gbmV3IENvbnRpZ3VvdXNSYW5nZVNldCgpO1xyXG5cdFx0dGhpcy5mcmVxU2luZ2xlcyA9IFtdO1xyXG5cdH1cclxuXHJcblx0cHVibGljIG1pbigpOiB7IHZhbHVlOiBudW1iZXI7IHN1Y2Nlc3M6IGJvb2xlYW4gfSB7XHJcblx0XHRjb25zdCByYW5nZU1pbiA9IHRoaXMuZnJlcVJhbmdlcy5taW4oKTtcclxuXHRcdGlmICh0aGlzLmZyZXFTaW5nbGVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIHJhbmdlTWluO1xyXG5cdFx0Y29uc3Qgc2luZ2xlc01pbiA9IE1hdGgubWluKC4uLnRoaXMuZnJlcVNpbmdsZXMpO1xyXG5cdFx0aWYgKCFyYW5nZU1pbi5zdWNjZXNzKSByZXR1cm4geyB2YWx1ZTogc2luZ2xlc01pbiwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdFx0cmV0dXJuIHsgdmFsdWU6IE1hdGgubWluKHJhbmdlTWluLnZhbHVlLCBzaW5nbGVzTWluKSwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdH1cclxuXHJcblx0cHVibGljIG1heCgpOiB7IHZhbHVlOiBudW1iZXI7IHN1Y2Nlc3M6IGJvb2xlYW4gfSB7XHJcblx0XHRjb25zdCByYW5nZU1heCA9IHRoaXMuZnJlcVJhbmdlcy5tYXgoKTtcclxuXHRcdGlmICh0aGlzLmZyZXFTaW5nbGVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIHJhbmdlTWF4O1xyXG5cdFx0Y29uc3Qgc2luZ2xlc01heCA9IE1hdGgubWF4KC4uLnRoaXMuZnJlcVNpbmdsZXMpO1xyXG5cdFx0aWYgKCFyYW5nZU1heC5zdWNjZXNzKSByZXR1cm4geyB2YWx1ZTogc2luZ2xlc01heCwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdFx0cmV0dXJuIHsgdmFsdWU6IE1hdGgubWF4KHJhbmdlTWF4LnZhbHVlLCBzaW5nbGVzTWF4KSwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdH1cclxuXHJcblx0LyoqIFJldHVybnMgdGhlIHNwYW4gKG1heCAtIG1pbikgb2YgdGhlIGdyb3VwLCBvciBmYWlsdXJlIGlmIGVtcHR5LiAqL1xyXG5cdHB1YmxpYyBnZXRTcGFuKCk6IHsgdmFsdWU6IG51bWJlcjsgc3VjY2VzczogYm9vbGVhbiB9IHtcclxuXHRcdGNvbnN0IG1pblJlc3VsdCA9IHRoaXMubWluKCk7XHJcblx0XHRjb25zdCBtYXhSZXN1bHQgPSB0aGlzLm1heCgpO1xyXG5cdFx0aWYgKCFtaW5SZXN1bHQuc3VjY2VzcyB8fCAhbWF4UmVzdWx0LnN1Y2Nlc3MpIHJldHVybiB7IHZhbHVlOiAwLCBzdWNjZXNzOiBmYWxzZSB9O1xyXG5cdFx0cmV0dXJuIHsgdmFsdWU6IG1heFJlc3VsdC52YWx1ZSAtIG1pblJlc3VsdC52YWx1ZSwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdH1cclxuXHJcblx0LyoqIFJldHVybnMgdGhlIHRvdGFsIGNvdW50IG9mIGFsbCBzdWItcmFuZ2VzIGFuZCBzaW5nbGVzLiAqL1xyXG5cdHB1YmxpYyBnZXRCb3VuZGFyeUNvdW50KCk6IG51bWJlciB7XHJcblx0XHRyZXR1cm4gdGhpcy5nZXRCb3VuZGFyaWVzKCkubGVuZ3RoO1xyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogRXF1YWxpdHkgaXMgYmFzZWQgb24gbWVyZ2VkIHN0YXRlOiB0d28gZ3JvdXBzIGFyZSBlcXVhbCBpZiB0aGVpciBmdWxseVxyXG5cdCAqIG1lcmdlZCBDb250aWd1b3VzUmFuZ2VTZXRzIGFyZSBlcXVhbC5cclxuXHQgKi9cclxuXHRwdWJsaWMgZXF1YWxzKG90aGVyOiBGcmVxdWVuY3lHcm91cCk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuIEZyZXF1ZW5jeUdyb3VwLnRvTWVyZ2VkU2V0KHRoaXMpLmVxdWFscyhGcmVxdWVuY3lHcm91cC50b01lcmdlZFNldChvdGhlcikpO1xyXG5cdH1cclxuXHJcblx0LyoqIFR3byBncm91cHMgb3ZlcmxhcCBpZiB0aGVpciBtZXJnZWQgc2V0cyBvdmVybGFwLiAqL1xyXG5cdHB1YmxpYyBpc092ZXJsYXBwaW5nKG90aGVyOiBGcmVxdWVuY3lHcm91cCk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuIEZyZXF1ZW5jeUdyb3VwLnRvTWVyZ2VkU2V0KHRoaXMpLmlzT3ZlcmxhcHBpbmcoRnJlcXVlbmN5R3JvdXAudG9NZXJnZWRTZXQob3RoZXIpKTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyB0b1N0cmluZygpOiBzdHJpbmcge1xyXG5cdFx0Y29uc3QgcmFuZ2VzID0gdGhpcy5nZXRGcmVxdWVuY3lSYW5nZXMoKS5tYXAociA9PiByLnRvU3RyaW5nKCkpO1xyXG5cdFx0Y29uc3QgcG9pbnRSYW5nZXMgPSB0aGlzLmdldFBvaW50UmFuZ2VzKCkubWFwKHIgPT4gYHske3IubWluKCl9fWApO1xyXG5cdFx0Y29uc3Qgc2luZ2xlcyA9IHRoaXMuZ2V0U2luZ2xlRnJlcXVlbmNpZXMoKS5tYXAoZiA9PiBgJHtmfWApO1xyXG5cdFx0Y29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XHJcblx0XHRpZiAocmFuZ2VzLmxlbmd0aCA+IDApIHBhcnRzLnB1c2goYFJhbmdlczogJHtyYW5nZXMuam9pbignLCAnKX1gKTtcclxuXHRcdGlmIChwb2ludFJhbmdlcy5sZW5ndGggPiAwKSBwYXJ0cy5wdXNoKGBQb2ludHM6ICR7cG9pbnRSYW5nZXMuam9pbignLCAnKX1gKTtcclxuXHRcdGlmIChzaW5nbGVzLmxlbmd0aCA+IDApIHBhcnRzLnB1c2goYFNpbmdsZXM6ICR7c2luZ2xlcy5qb2luKCcsICcpfWApO1xyXG5cdFx0cmV0dXJuIHBhcnRzLmxlbmd0aCA+IDAgPyBwYXJ0cy5qb2luKCc7ICcpIDogJ2VtcHR5JztcclxuXHR9XHJcbn1cclxuIiwiLyoqXHJcbiAqIFJlcHJlc2VudHMgYSByYW5nZSB3aXRoIHN0YXJ0LCBzdG9wLCBhbmQgc3RlcCB2YWx1ZXNcclxuICovXHJcbmV4cG9ydCBjbGFzcyBEaXNjcmV0ZVJhbmdlIHtcclxuXHRwcml2YXRlIHJlYWRvbmx5IHN0YXJ0OiBudW1iZXI7XHJcblx0cHJpdmF0ZSByZWFkb25seSBzdG9wOiBudW1iZXI7XHJcblx0cHJpdmF0ZSByZWFkb25seSBzdGVwOiBudW1iZXI7XHJcblxyXG5cdGNvbnN0cnVjdG9yKCk7XHJcblx0Y29uc3RydWN0b3Ioc3RhcnQ6IG51bWJlciwgc3RvcDogbnVtYmVyLCBzdGVwOiBudW1iZXIpO1xyXG5cdGNvbnN0cnVjdG9yKG90aGVyOiBEaXNjcmV0ZVJhbmdlKTtcclxuXHRjb25zdHJ1Y3RvcihhcmcxPzogbnVtYmVyIHwgRGlzY3JldGVSYW5nZSwgYXJnMj86IG51bWJlciwgYXJnMz86IG51bWJlcikge1xyXG5cdFx0aWYgKGFyZzEgPT09IHVuZGVmaW5lZCkge1xyXG5cdFx0XHR0aGlzLnN0YXJ0ID0gMDtcclxuXHRcdFx0dGhpcy5zdG9wID0gMDtcclxuXHRcdFx0dGhpcy5zdGVwID0gMDtcclxuXHRcdH0gZWxzZSBpZiAoYXJnMSBpbnN0YW5jZW9mIERpc2NyZXRlUmFuZ2UpIHtcclxuXHRcdFx0dGhpcy5zdGFydCA9IGFyZzEuc3RhcnQ7XHJcblx0XHRcdHRoaXMuc3RvcCA9IGFyZzEuc3RvcDtcclxuXHRcdFx0dGhpcy5zdGVwID0gYXJnMS5zdGVwO1xyXG5cdFx0fSBlbHNlIGlmIChhcmcyICE9PSB1bmRlZmluZWQgJiYgYXJnMyAhPT0gdW5kZWZpbmVkKSB7XHJcblx0XHRcdGxldCBzdGFydCA9IGFyZzE7XHJcblx0XHRcdGxldCBzdG9wID0gYXJnMjtcclxuXHRcdFx0bGV0IHN0ZXAgPSBhcmczO1xyXG5cclxuXHRcdFx0aWYgKHN0YXJ0ID4gc3RvcCkge1xyXG5cdFx0XHRcdFtzdGFydCwgc3RvcF0gPSBbc3RvcCwgc3RhcnRdO1xyXG5cdFx0XHR9XHJcblxyXG5cdFx0XHQvLyBDb3JyZWN0IHN0ZXAgaWYgbmVlZGVkXHJcblx0XHRcdGlmIChzdGVwIDw9IDAgJiYgc3RvcCA+IHN0YXJ0KSB7XHJcblx0XHRcdFx0c3RlcCA9IHN0b3AgLSBzdGFydDtcclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0Ly8gVmVyaWZ5IHN0ZXBcclxuXHRcdFx0aWYgKHN0ZXAgPiAwICYmIHN0YXJ0IDwgc3RvcCkge1xyXG5cdFx0XHRcdGlmICgoc3RvcCAtIHN0YXJ0KSAlIHN0ZXAgIT09IDApIHtcclxuXHRcdFx0XHRcdHRocm93IG5ldyBFcnJvcignUmFuZ2U6IHN0b3AgbXVzdCBiZSByZWFjaGFibGUgZnJvbSBzdGFydCB2aWEgc3RlcCBpbmNyZW1lbnRzJyk7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9XHJcblxyXG5cdFx0XHR0aGlzLnN0YXJ0ID0gc3RhcnQ7XHJcblx0XHRcdHRoaXMuc3RvcCA9IHN0b3A7XHJcblx0XHRcdHRoaXMuc3RlcCA9IHN0ZXA7XHJcblx0XHR9IGVsc2Uge1xyXG5cdFx0XHR0aHJvdyBuZXcgRXJyb3IoJ0ludmFsaWQgY29uc3RydWN0b3IgYXJndW1lbnRzJyk7XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgZmlyc3QoKTogbnVtYmVyIHtcclxuXHRcdHJldHVybiB0aGlzLnN0YXJ0O1xyXG5cdH1cclxuXHJcblx0cHVibGljIGxhc3QoKTogbnVtYmVyIHtcclxuXHRcdHJldHVybiB0aGlzLnN0b3A7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgZ2V0U3RlcCgpOiBudW1iZXIge1xyXG5cdFx0cmV0dXJuIHRoaXMuc3RlcDtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBlcXVhbHMob3RoZXI6IERpc2NyZXRlUmFuZ2UpOiBib29sZWFuIHtcclxuXHRcdHJldHVybiB0aGlzLnN0YXJ0ID09PSBvdGhlci5zdGFydCAmJiB0aGlzLnN0ZXAgPT09IG90aGVyLnN0ZXAgJiYgdGhpcy5zdG9wID09PSBvdGhlci5zdG9wO1xyXG5cdH1cclxuXHJcblx0cHVibGljIG5vdEVxdWFscyhvdGhlcjogRGlzY3JldGVSYW5nZSk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuICF0aGlzLmVxdWFscyhvdGhlcik7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgbGVzc1RoYW4ob3RoZXI6IERpc2NyZXRlUmFuZ2UpOiBib29sZWFuIHtcclxuXHRcdHJldHVybiB0aGlzLnN0YXJ0IDwgb3RoZXIuc3RhcnQ7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXQoaW5kZXg6IG51bWJlcik6IG51bWJlciB7XHJcblx0XHRjb25zdCB2YWwgPSB0aGlzLnN0YXJ0ICsgaW5kZXggKiB0aGlzLnN0ZXA7XHJcblx0XHRpZiAodmFsID4gdGhpcy5zdG9wKSB7XHJcblx0XHRcdHRocm93IG5ldyBFcnJvcignSW52YWxpZCBpbmRleCcpO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIHZhbDtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIENoZWNrcyB0aGF0IHZhbHVlIHQgaXMgd2l0aGluIHRoZSBib3VuZGFyaWVzIGFuZCBpcyByZWFjaGFibGUgdmlhIHN0ZXAgdmFsdWVcclxuXHQgKiBFeDogezEwMCwgMjAwLCAxMH0gY29udGFpbnMgMTIwIGJ1dCBub3QgMTI1XHJcblx0ICovXHJcblx0cHVibGljIGNvbnRhaW5zKHQ6IG51bWJlcik6IGJvb2xlYW4ge1xyXG5cdFx0aWYgKHRoaXMuc3RlcCA9PT0gMCkge1xyXG5cdFx0XHRyZXR1cm4gZmFsc2U7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gdCA+PSB0aGlzLnN0YXJ0ICYmIHQgPD0gdGhpcy5zdG9wICYmICh0IC0gdGhpcy5zdGFydCkgJSB0aGlzLnN0ZXAgPT09IDA7XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBDaGVja3MgdGhhdCB2YWx1ZSB0IGlzIGluIHRoZSByYW5nZSwgYnV0IGRvZXMgbm90IGd1YXJhbnRlZSBpdCBpcyByZWFjaGFibGUgdmlhIHN0ZXAgdmFsdWVcclxuXHQgKiBFeDogezEwMCwgMjAwLCAxMH0gY29udGFpbnMgMTIwIGFuZCAxMjVcclxuXHQgKi9cclxuXHRwdWJsaWMgaXNXaXRoaW4odDogbnVtYmVyKTogYm9vbGVhbiB7XHJcblx0XHRyZXR1cm4gdCA+PSB0aGlzLnN0YXJ0ICYmIHQgPD0gdGhpcy5zdG9wO1xyXG5cdH1cclxuXHJcblx0cHVibGljIGlzVmFsaWQoKTogYm9vbGVhbiB7XHJcblx0XHRpZiAodGhpcy5zdGVwID09PSAwKSB7XHJcblx0XHRcdHJldHVybiBmYWxzZTtcclxuXHRcdH1cclxuXHRcdHJldHVybiB0aGlzLnN0b3AgPj0gdGhpcy5zdGFydCAmJiAodGhpcy5zdG9wIC0gdGhpcy5zdGFydCkgJSB0aGlzLnN0ZXAgPT09IDA7XHJcblx0fVxyXG5cclxuICAgIHB1YmxpYyBpc0VtcHR5KCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLnN0YXJ0ID09PSAwICYmIHRoaXMuc3RvcCA9PT0gMCAmJiB0aGlzLnN0ZXAgPT09IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcHVibGljIGludGVyc2VjdGlvbihvdGhlcjogRGlzY3JldGVSYW5nZSk6IERpc2NyZXRlUmFuZ2Uge1xyXG4gICAgICAgIGlmICh0aGlzLnN0ZXAgIT09IG90aGVyLnN0ZXAgfHwgIXRoaXMuaXNPdmVybGFwcGluZyhvdGhlcikpIHtcclxuICAgICAgICAgICAgcmV0dXJuIG5ldyBEaXNjcmV0ZVJhbmdlKCk7IC8vIFJldHVybiBlbXB0eSByYW5nZSBpZiBubyBvdmVybGFwIG9yIGRpZmZlcmVudCBzdGVwc1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgbmV3U3RhcnQgPSBNYXRoLm1heCh0aGlzLnN0YXJ0LCBvdGhlci5zdGFydCk7XHJcbiAgICAgICAgY29uc3QgbmV3U3RvcCA9IE1hdGgubWluKHRoaXMuc3RvcCwgb3RoZXIuc3RvcCk7XHJcblxyXG4gICAgICAgIC8vIEFkanVzdCBzdGFydCB0byBiZSBhIHZhbGlkIHN0ZXAgbXVsdGlwbGUgZnJvbSBhbiBvcmlnaW5hbCBzdGFydCBwb2ludFxyXG4gICAgICAgIGNvbnN0IGFsaWduVG8gPSAodmFsOiBudW1iZXIsIG9yaWdpbjogbnVtYmVyLCBzdGVwOiBudW1iZXIpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgZGlmZiA9IHZhbCAtIG9yaWdpbjtcclxuICAgICAgICAgICAgY29uc3QgcmVtYWluZGVyID0gZGlmZiAlIHN0ZXA7XHJcbiAgICAgICAgICAgIGlmIChyZW1haW5kZXIgPT09IDApIHJldHVybiB2YWw7XHJcbiAgICAgICAgICAgIHJldHVybiB2YWwgKyAoc3RlcCAtIHJlbWFpbmRlcik7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgY29uc3QgYWxpZ25lZFN0YXJ0ID0gYWxpZ25UbyhuZXdTdGFydCwgdGhpcy5zdGFydCwgdGhpcy5zdGVwKTtcclxuXHJcbiAgICAgICAgaWYgKGFsaWduZWRTdGFydCA+IG5ld1N0b3ApIHtcclxuICAgICAgICAgICAgcmV0dXJuIG5ldyBEaXNjcmV0ZVJhbmdlKCk7IC8vIE5vIHZhbGlkIGludGVyc2VjdGlvbiBwb2ludHNcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIEFkanVzdCBzdG9wIHRvIGJlIGEgdmFsaWQgc3RlcCBtdWx0aXBsZVxyXG4gICAgICAgIGNvbnN0IGRpZmZGcm9tQWxpZ25lZFN0YXJ0ID0gbmV3U3RvcCAtIGFsaWduZWRTdGFydDtcclxuICAgICAgICBjb25zdCB2YWxpZFN0b3AgPSBhbGlnbmVkU3RhcnQgKyBNYXRoLmZsb29yKGRpZmZGcm9tQWxpZ25lZFN0YXJ0IC8gdGhpcy5zdGVwKSAqIHRoaXMuc3RlcDtcclxuXHJcblxyXG4gICAgICAgIGlmIChhbGlnbmVkU3RhcnQgPiB2YWxpZFN0b3ApIHtcclxuICAgICAgICAgICAgIHJldHVybiBuZXcgRGlzY3JldGVSYW5nZSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuIG5ldyBEaXNjcmV0ZVJhbmdlKGFsaWduZWRTdGFydCwgdmFsaWRTdG9wLCB0aGlzLnN0ZXApO1xyXG4gICAgfVxyXG5cclxuXHRwdWJsaWMgY291bnQoKTogbnVtYmVyIHtcclxuXHRcdGlmICghdGhpcy5pc1ZhbGlkKCkpIHtcclxuXHRcdFx0cmV0dXJuIDA7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gTWF0aC5mbG9vcigodGhpcy5zdG9wIC0gdGhpcy5zdGFydCkgLyB0aGlzLnN0ZXApICsgMTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyB1bndyYXAoKTogbnVtYmVyW10ge1xyXG5cdFx0Y29uc3QgbGlzdDogbnVtYmVyW10gPSBbXTtcclxuXHRcdGlmICh0aGlzLmlzVmFsaWQoKSkge1xyXG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuY291bnQoKTsgaSsrKSB7XHJcblx0XHRcdFx0bGlzdC5wdXNoKHRoaXMuc3RhcnQgKyB0aGlzLnN0ZXAgKiBpKTtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIGxpc3Q7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgaXNPdmVybGFwcGluZyhyYW5nZTogRGlzY3JldGVSYW5nZSk6IGJvb2xlYW47XHJcblx0cHVibGljIGlzT3ZlcmxhcHBpbmcoc3RhcnQ6IG51bWJlciwgc3RvcDogbnVtYmVyKTogYm9vbGVhbjtcclxuXHRwdWJsaWMgaXNPdmVybGFwcGluZyhhcmcxOiBEaXNjcmV0ZVJhbmdlIHwgbnVtYmVyLCBhcmcyPzogbnVtYmVyKTogYm9vbGVhbiB7XHJcblx0XHRpZiAoYXJnMSBpbnN0YW5jZW9mIERpc2NyZXRlUmFuZ2UpIHtcclxuXHRcdFx0cmV0dXJuIHRoaXMuaXNPdmVybGFwcGluZ0ltcGwoYXJnMS5zdGFydCwgYXJnMS5zdG9wKTtcclxuXHRcdH0gZWxzZSBpZiAoYXJnMiAhPT0gdW5kZWZpbmVkKSB7XHJcblx0XHRcdHJldHVybiB0aGlzLmlzT3ZlcmxhcHBpbmdJbXBsKGFyZzEsIGFyZzIpO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIGZhbHNlO1xyXG5cdH1cclxuXHJcblx0Ly8gSXRlcmF0b3IgcHJvdG9jb2wgaW1wbGVtZW50YXRpb25cclxuXHRwdWJsaWMgKltTeW1ib2wuaXRlcmF0b3JdKCk6IEl0ZXJhdG9yPG51bWJlcj4ge1xyXG5cdFx0aWYgKHRoaXMuaXNWYWxpZCgpKSB7XHJcblx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5jb3VudCgpOyBpKyspIHtcclxuXHRcdFx0XHR5aWVsZCB0aGlzLnN0YXJ0ICsgdGhpcy5zdGVwICogaTtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHVibGljIHRvU3RyaW5nKCk6IHN0cmluZyB7XHJcblx0XHRpZiAoIXRoaXMuaXNWYWxpZCgpKSB7XHJcblx0XHRcdHJldHVybiAnW2VtcHR5XSc7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gYFske3RoaXMuc3RhcnR9LCAke3RoaXMuc3RvcH0sIHN0ZXA6ICR7dGhpcy5zdGVwfV1gO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBpc092ZXJsYXBwaW5nSW1wbChzdGFydDogbnVtYmVyLCBzdG9wOiBudW1iZXIpOiBib29sZWFuIHtcclxuXHRcdC8vIFRoZSBjb25kaXRpb24gaXMgZGVmaW5lZCBhcyBuZWdhdGlvbiBvZiB3aGF0IGlzIGNvbnNpZGVyZWQgZGlzam9pbnRlZCByYW5nZXNcclxuXHRcdHJldHVybiAhKHRoaXMuc3RvcCA8IHN0YXJ0IHx8IHN0b3AgPCB0aGlzLnN0YXJ0KTtcclxuXHR9XHJcbn1cclxuIiwiaW1wb3J0IHsgQ29udGlndW91c1JhbmdlIH0gZnJvbSAnLi9ib3VuZGFyeSc7XHJcblxyXG4vKipcclxuICogVGhpcyBjbGFzcyBpcyBkZXNpZ25lZCB0byB3b3JrIHdpdGggbm9uLWNvbnRpZ3VvdXMgY29udGlndW91c1Jhbmdlcy5cclxuICogVGhlIGRpc3RpbmN0IGNoYXJhY3RlcmlzdGljIG9mIHRoZSBTcGFyc2VCb3VuZGFyeSBpcyB0aGF0IGl0IGlzIG1hZGUgdXBcclxuICogb2YgMSBvciBtb3JlIE5PTi1PVkVSTEFQUElORyBzdWItY29udGlndW91c1Jhbmdlcy4gQWxsIHN1Yi1jb250aWd1b3VzUmFuZ2VzIGFyZSBrZXB0IHNvcnRlZC5cclxuICovXHJcbmV4cG9ydCBjbGFzcyBDb250aWd1b3VzUmFuZ2VTZXQge1xyXG5cdHByaXZhdGUgY29udGlndW91c1JhbmdlTGlzdDogQ29udGlndW91c1JhbmdlW10gPSBbXTtcclxuXHJcblx0Y29uc3RydWN0b3IoKTtcclxuXHRjb25zdHJ1Y3Rvcihjb250aWd1b3VzUmFuZ2VTZXQ6IENvbnRpZ3VvdXNSYW5nZVNldCk7XHJcblx0Y29uc3RydWN0b3IoY29udGlndW91c1JhbmdlOiBDb250aWd1b3VzUmFuZ2UpO1xyXG5cdGNvbnN0cnVjdG9yKGNvbnRpZ3VvdXNSYW5nZXM6IENvbnRpZ3VvdXNSYW5nZVtdKTtcclxuXHRjb25zdHJ1Y3Rvcihhcmc/OiBDb250aWd1b3VzUmFuZ2VTZXQgfCBDb250aWd1b3VzUmFuZ2UgfCBDb250aWd1b3VzUmFuZ2VbXSkge1xyXG5cdFx0aWYgKGFyZyA9PT0gdW5kZWZpbmVkKSB7XHJcblx0XHRcdC8vIGRlZmF1bHQgY29uc3RydWN0b3JcclxuXHRcdH0gZWxzZSBpZiAoYXJnIGluc3RhbmNlb2YgQ29udGlndW91c1JhbmdlU2V0KSB7XHJcblx0XHRcdC8vIENvcHkgY29uc3RydWN0b3I6IHByZXNlcnZlIG1lcmdpbmcgYmVoYXZpb3JcclxuXHRcdFx0dGhpcy5hZGRDb250aWd1b3VzUmFuZ2UoYXJnLCB0cnVlKTtcclxuXHRcdH0gZWxzZSBpZiAoYXJnIGluc3RhbmNlb2YgQ29udGlndW91c1JhbmdlKSB7XHJcblx0XHRcdHRoaXMuYWRkQ29udGlndW91c1JhbmdlKGFyZywgdHJ1ZSk7XHJcblx0XHR9IGVsc2UgaWYgKEFycmF5LmlzQXJyYXkoYXJnKSkge1xyXG5cdFx0XHRmb3IgKGNvbnN0IGIgb2YgYXJnKSB7XHJcblx0XHRcdFx0dGhpcy5hZGRDb250aWd1b3VzUmFuZ2UoYiwgdHJ1ZSk7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIENyZWF0ZXMgYSB1bmlvbiBvZiB0d28gU3BhcnNlQm91bmRhcnkgYnkgbWVyZ2luZyB0aGVtXHJcblx0ICovXHJcblx0cHVibGljIHN0YXRpYyB1bmlvbihiMTogQ29udGlndW91c1JhbmdlU2V0LCBiMjogQ29udGlndW91c1JhbmdlU2V0KTogQ29udGlndW91c1JhbmdlU2V0IHtcclxuXHRcdGNvbnN0IHVuaW9uQ29udGlndW91c1JhbmdlU2V0ID0gbmV3IENvbnRpZ3VvdXNSYW5nZVNldChiMSk7XHJcblx0XHR1bmlvbkNvbnRpZ3VvdXNSYW5nZVNldC5hZGRDb250aWd1b3VzUmFuZ2UoYjIsIHRydWUpO1xyXG5cdFx0cmV0dXJuIHVuaW9uQ29udGlndW91c1JhbmdlU2V0O1xyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogQ3JlYXRlcyBhbiBpbnRlcnNlY3Rpb24gb2YgdHdvIHJhbmdlc1xyXG5cdCAqL1xyXG5cdHB1YmxpYyBzdGF0aWMgaW50ZXJzZWN0aW9uKGIxOiBDb250aWd1b3VzUmFuZ2VTZXQsIGIyOiBDb250aWd1b3VzUmFuZ2VTZXQpOiBDb250aWd1b3VzUmFuZ2VTZXQge1xyXG5cdFx0Y29uc3QgaW50ZXJzZWN0aW9uID0gbmV3IENvbnRpZ3VvdXNSYW5nZVNldCgpO1xyXG5cdFx0Zm9yIChjb25zdCBzdWJCMSBvZiBiMS5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCkpIHtcclxuXHRcdFx0Zm9yIChjb25zdCBzdWJCMiBvZiBiMi5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCkpIHtcclxuXHRcdFx0XHRjb25zdCBzdWJJbnRlcnNlY3QgPSBDb250aWd1b3VzUmFuZ2UuaW50ZXJzZWN0aW9uKHN1YkIxLCBzdWJCMik7XHJcblx0XHRcdFx0aWYgKHN1YkludGVyc2VjdCAhPT0gbnVsbCkge1xyXG5cdFx0XHRcdFx0aW50ZXJzZWN0aW9uLmFkZENvbnRpZ3VvdXNSYW5nZShzdWJJbnRlcnNlY3QsIHRydWUpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIGludGVyc2VjdGlvbjtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBlcXVhbHMob3RoZXI6IENvbnRpZ3VvdXNSYW5nZVNldCk6IGJvb2xlYW4ge1xyXG5cdFx0aWYgKHRoaXMuZ2V0U3ViQ29udGlndW91c1JhbmdlQ291bnQoKSAhPT0gb3RoZXIuZ2V0U3ViQ29udGlndW91c1JhbmdlQ291bnQoKSkge1xyXG5cdFx0XHRyZXR1cm4gZmFsc2U7XHJcblx0XHR9XHJcblxyXG5cdFx0Ly8gYWxsIHN1Yi1jb250aWd1b3VzUmFuZ2VzIG11c3QgYmUgdGhlIHNhbWVcclxuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5nZXRTdWJDb250aWd1b3VzUmFuZ2VDb3VudCgpOyBpKyspIHtcclxuXHRcdFx0aWYgKCF0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3RbaV0uZXF1YWxzKG90aGVyLmdldFN1YkNvbnRpZ3VvdXNSYW5nZXMoKVtpXSkpIHtcclxuXHRcdFx0XHRyZXR1cm4gZmFsc2U7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHJcblx0XHRyZXR1cm4gdHJ1ZTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBub3RFcXVhbHMob3RoZXI6IENvbnRpZ3VvdXNSYW5nZVNldCk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuICF0aGlzLmVxdWFscyhvdGhlcik7XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBXaGlsZSB0aGlzIG9wZXJhdG9yIGlzIHByb3ZpZGVkLCBzb3J0aW5nIHNwYXJzZSBjb250aWd1b3VzUmFuZ2VzIGlzIG5vdCBzdHJhaWdodGZvcndhcmRcclxuXHQgKiBUaGlzIGxvb2tzIGF0IHRoZSBvdmVyYWxsIE1pbiB2YWx1ZSB0byBwZXJmb3JtIGNvbXBhcmlzb25cclxuXHQgKi9cclxuXHRwdWJsaWMgbGVzc1RoYW4ob3RoZXI6IENvbnRpZ3VvdXNSYW5nZVNldCk6IGJvb2xlYW4ge1xyXG5cdFx0Y29uc3QgdGhpc01pbiA9IHRoaXMubWluKCk7XHJcblx0XHRjb25zdCBvdGhlck1pbiA9IG90aGVyLm1pbigpO1xyXG5cdFx0aWYgKHRoaXNNaW4uc3VjY2VzcyAmJiBvdGhlck1pbi5zdWNjZXNzKSB7XHJcblx0XHRcdHJldHVybiB0aGlzTWluLnZhbHVlIDwgb3RoZXJNaW4udmFsdWU7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gZmFsc2U7XHJcblx0fVxyXG5cclxuXHQvKipcclxuXHQgKiBPYnRhaW5zIG1pbmltdW0gdmFsdWUgb2YgdGhlIGVudGlyZSBjb250aWd1b3VzUmFuZ2VcclxuXHQgKi9cclxuXHRwdWJsaWMgbWluKCk6IHsgdmFsdWU6IG51bWJlcjsgc3VjY2VzczogYm9vbGVhbiB9IHtcclxuXHRcdGlmICh0aGlzLmlzRW1wdHkoKSkge1xyXG5cdFx0XHRyZXR1cm4geyB2YWx1ZTogMCwgc3VjY2VzczogZmFsc2UgfTtcclxuXHRcdH1cclxuXHRcdHJldHVybiB7IHZhbHVlOiB0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3RbMF0ubWluKCksIHN1Y2Nlc3M6IHRydWUgfTtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIE9idGFpbnMgbWF4aW11bSB2YWx1ZSBvZiB0aGUgZW50aXJlIGNvbnRpZ3VvdXNSYW5nZVxyXG5cdCAqL1xyXG5cdHB1YmxpYyBtYXgoKTogeyB2YWx1ZTogbnVtYmVyOyBzdWNjZXNzOiBib29sZWFuIH0ge1xyXG5cdFx0aWYgKHRoaXMuaXNFbXB0eSgpKSB7XHJcblx0XHRcdHJldHVybiB7IHZhbHVlOiAwLCBzdWNjZXNzOiBmYWxzZSB9O1xyXG5cdFx0fVxyXG5cdFx0aWYgKHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5sZW5ndGggPT09IDEpIHtcclxuXHRcdFx0cmV0dXJuIHsgdmFsdWU6IHRoaXMuY29udGlndW91c1JhbmdlTGlzdFswXS5tYXgoKSwgc3VjY2VzczogdHJ1ZSB9O1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIHsgdmFsdWU6IHRoaXMuY29udGlndW91c1JhbmdlTGlzdFt0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3QubGVuZ3RoIC0gMV0ubWF4KCksIHN1Y2Nlc3M6IHRydWUgfTtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIENoZWNrcyBpZiB0aGUgc3BhcnNlIHJhbmdlIGlzIGVtcHR5XHJcblx0ICovXHJcblx0cHVibGljIGlzRW1wdHkoKTogYm9vbGVhbiB7XHJcblx0XHRyZXR1cm4gdGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0Lmxlbmd0aCA9PT0gMDtcclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIE9idGFpbnMgbnVtYmVyIG9mIHN1Yi1jb250aWd1b3VzUmFuZ2VzXHJcblx0ICovXHJcblx0cHVibGljIGdldFN1YkNvbnRpZ3VvdXNSYW5nZUNvdW50KCk6IG51bWJlciB7XHJcblx0XHRyZXR1cm4gdGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0Lmxlbmd0aDtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBnZXRTdWJDb250aWd1b3VzUmFuZ2VzKCk6IENvbnRpZ3VvdXNSYW5nZVtdIHtcclxuXHRcdHJldHVybiBbLi4udGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0XTsgLy8gcmV0dXJuIGNvcHlcclxuXHR9XHJcblxyXG4gICAgcHVibGljIGludGVyc2VjdFdpdGgob3RoZXI6IENvbnRpZ3VvdXNSYW5nZSk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IG5ld0NvbnRpZ3VvdXNSYW5nZXM6IENvbnRpZ3VvdXNSYW5nZVtdID0gW107XHJcbiAgICAgICAgZm9yIChjb25zdCBiIG9mIHRoaXMuY29udGlndW91c1JhbmdlTGlzdCkge1xyXG4gICAgICAgICAgICBjb25zdCBpbnRlcnNlY3Rpb24gPSBDb250aWd1b3VzUmFuZ2UuaW50ZXJzZWN0aW9uKGIsIG90aGVyKTtcclxuICAgICAgICAgICAgaWYgKGludGVyc2VjdGlvbikge1xyXG4gICAgICAgICAgICAgICAgbmV3Q29udGlndW91c1Jhbmdlcy5wdXNoKGludGVyc2VjdGlvbik7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0ID0gbmV3Q29udGlndW91c1JhbmdlcztcclxuICAgIH1cclxuXHJcblx0LyoqXHJcblx0ICogQWRkcyBzaW1wbGUgY29udGlndW91c1JhbmdlIHRvIGV4aXN0aW5nIGNvbnRpZ3VvdXNSYW5nZS5cclxuXHQgKiBAcGFyYW0gY29udGlndW91c1JhbmdlIC0gVGhlIGNvbnRpZ3VvdXNSYW5nZSB0byBhZGRcclxuXHQgKiBAcGFyYW0gYXV0b01lcmdlIC0gSWYgdHJ1ZSwgbWVyZ2VzIG5ld2x5IGFkZGVkIGNvbnRpZ3VvdXNSYW5nZSB3aXRoIGV4aXN0aW5nIG92ZXJsYXBwaW5nIHN1Yi1jb250aWd1b3VzUmFuZ2VzLlxyXG5cdCAqICAgICAgICAgICAgICAgICAgICBJZiBmYWxzZSAoZGVmYXVsdCksIGFkZHMgd2l0aG91dCBtZXJnaW5nOyBzaWxlbnRseSBza2lwcyBleGFjdCBkdXBsaWNhdGVzLlxyXG5cdCAqL1xyXG5cdHB1YmxpYyBhZGRDb250aWd1b3VzUmFuZ2UoY29udGlndW91c1JhbmdlOiBDb250aWd1b3VzUmFuZ2UsIGF1dG9NZXJnZT86IGJvb2xlYW4pOiB2b2lkO1xyXG5cdHB1YmxpYyBhZGRDb250aWd1b3VzUmFuZ2UoY29udGlndW91c1JhbmdlU2V0OiBDb250aWd1b3VzUmFuZ2VTZXQsIGF1dG9NZXJnZT86IGJvb2xlYW4pOiB2b2lkO1xyXG5cdHB1YmxpYyBhZGRDb250aWd1b3VzUmFuZ2UoYXJnOiBDb250aWd1b3VzUmFuZ2UgfCBDb250aWd1b3VzUmFuZ2VTZXQsIGF1dG9NZXJnZSA9IGZhbHNlKTogdm9pZCB7XHJcblx0XHRpZiAoYXJnIGluc3RhbmNlb2YgQ29udGlndW91c1JhbmdlU2V0KSB7XHJcblx0XHRcdGZvciAoY29uc3QgYiBvZiBhcmcuZ2V0U3ViQ29udGlndW91c1JhbmdlcygpKSB7XHJcblx0XHRcdFx0dGhpcy5hZGRDb250aWd1b3VzUmFuZ2UoYiwgYXV0b01lcmdlKTtcclxuXHRcdFx0fVxyXG5cdFx0XHRyZXR1cm47XHJcblx0XHR9XHJcblxyXG5cdFx0Y29uc3QgY29udGlndW91c1JhbmdlID0gPENvbnRpZ3VvdXNSYW5nZT5hcmc7XHJcblxyXG5cdFx0aWYgKGF1dG9NZXJnZSkge1xyXG5cdFx0XHQvLyBBdXRvLW1lcmdlIG1vZGU6IG1lcmdlIG5ld2x5IGFkZGVkIGNvbnRpZ3VvdXNSYW5nZSB3aXRoIGV4aXN0aW5nIG92ZXJsYXBwaW5nIGNvbnRpZ3VvdXNSYW5nZXNcclxuXHRcdFx0aWYgKCF0aGlzLmlzT3ZlcmxhcHBpbmcoY29udGlndW91c1JhbmdlKSkge1xyXG5cdFx0XHRcdC8vIGluc2VydCBpbiB0aGUgcHJvcGVyIHBvc2l0aW9uLCBidXQgYXNzdXJlIGl0IGlzIG5vdCBvdmVybGFwcGluZ1xyXG5cdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5wdXNoKGNvbnRpZ3VvdXNSYW5nZSk7XHJcblx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0LnNvcnQoKGEsIGIpID0+IGEubWluKCkgLSBiLm1pbigpKTtcclxuXHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHQvLyBzdGlsbCBpbnNlcnQsIGJ1dCB0aGlzIHRpbWUgd2Uga25vdyB0aGF0IHRoZXJlIGFyZSBvdmVybGFwc1xyXG5cdFx0XHRcdC8vIHNvcnQgYW5kIG1lcmdlIG92ZXJsYXBwZWQgY29udGlndW91c1JhbmdlcyBmcm9tIGxlZnQgdG8gcmlnaHQ7IGlucGxhY2VcclxuXHRcdFx0XHR0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3QucHVzaChjb250aWd1b3VzUmFuZ2UpO1xyXG5cdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5zb3J0KChhLCBiKSA9PiBhLm1pbigpIC0gYi5taW4oKSk7XHJcblxyXG5cdFx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0Lmxlbmd0aCAtIDE7ICkge1xyXG5cdFx0XHRcdFx0Y29uc3QgY3VycmVudCA9IHRoaXMuY29udGlndW91c1JhbmdlTGlzdFtpXTtcclxuXHRcdFx0XHRcdGNvbnN0IG5leHQgPSB0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3RbaSArIDFdO1xyXG5cclxuXHRcdFx0XHRcdGlmIChjdXJyZW50LmlzT3ZlcmxhcHBpbmcobmV4dCkpIHtcclxuXHRcdFx0XHRcdFx0Ly8gaWYgbGVmdCBvdmVybGFwcyB3aXRoIHJpZ2h0LCBtZXJnZSByaWdodCBpbnRvIGxlZnQsIHRoZW4gcmVtb3ZlIHJpZ2h0XHJcblx0XHRcdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdFtpXSA9IGN1cnJlbnQuam9pbihuZXh0KTtcclxuXHRcdFx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0LnNwbGljZShpICsgMSwgMSk7XHJcblx0XHRcdFx0XHRcdC8vIGRvIG5vdCBhZHZhbmNlIGk7IG9uIHRoZSBuZXh0IGl0ZXJhdGlvbiB0aGUganVzdCBtZXJnZWQgY29udGlndW91c1JhbmdlIHdpbGwgYmUgYW5hbHl6ZWRcclxuXHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdGkrKztcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHR9XHJcblx0XHRcdH1cclxuXHRcdH0gZWxzZSB7XHJcblx0XHRcdC8vIE5vbi1tZXJnZSBtb2RlOiBhZGQgd2l0aG91dCBtZXJnaW5nLCBza2lwIGV4YWN0IGR1cGxpY2F0ZXNcclxuXHRcdFx0Ly8gQ2hlY2sgaWYgZXhhY3QgZHVwbGljYXRlIGV4aXN0c1xyXG5cdFx0XHRjb25zdCBpc0R1cGxpY2F0ZSA9IHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5zb21lKChiKSA9PiBiLmVxdWFscyhjb250aWd1b3VzUmFuZ2UpKTtcclxuXHRcdFx0aWYgKCFpc0R1cGxpY2F0ZSkge1xyXG5cdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5wdXNoKGNvbnRpZ3VvdXNSYW5nZSk7XHJcblx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0LnNvcnQoKGEsIGIpID0+IGEubWluKCkgLSBiLm1pbigpKTtcclxuXHRcdFx0fVxyXG5cdFx0XHQvLyBTaWxlbnRseSBza2lwIGlmIGV4YWN0IGR1cGxpY2F0ZVxyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0LyoqXHJcblx0ICogU3VidHJhY3RzIGNvbnRpZ3VvdXNSYW5nZSBmcm9tIHRoaXMgc3BhcnNlIGNvbnRpZ3VvdXNSYW5nZVxyXG5cdCAqL1xyXG5cdHB1YmxpYyBzdWJ0cmFjdENvbnRpZ3VvdXNSYW5nZShjb250aWd1b3VzUmFuZ2U6IENvbnRpZ3VvdXNSYW5nZSk6IHZvaWQ7XHJcblx0cHVibGljIHN1YnRyYWN0Q29udGlndW91c1JhbmdlKGNvbnRpZ3VvdXNSYW5nZVNldDogQ29udGlndW91c1JhbmdlU2V0KTogdm9pZDtcclxuXHRwdWJsaWMgc3VidHJhY3RDb250aWd1b3VzUmFuZ2UoYXJnOiBDb250aWd1b3VzUmFuZ2UgfCBDb250aWd1b3VzUmFuZ2VTZXQpOiB2b2lkIHtcclxuXHRcdGlmIChhcmcgaW5zdGFuY2VvZiBDb250aWd1b3VzUmFuZ2VTZXQpIHtcclxuXHRcdFx0Zm9yIChjb25zdCBiIG9mIGFyZy5nZXRTdWJDb250aWd1b3VzUmFuZ2VzKCkpIHtcclxuXHRcdFx0XHR0aGlzLnN1YnRyYWN0Q29udGlndW91c1JhbmdlKGIpO1xyXG5cdFx0XHR9XHJcblx0XHRcdHJldHVybjtcclxuXHRcdH1cclxuXHJcblx0XHRjb25zdCBjb250aWd1b3VzUmFuZ2UgPSA8Q29udGlndW91c1JhbmdlPmFyZztcclxuXHRcdGNvbnN0IGlzUG9pbnRDb250aWd1b3VzUmFuZ2UgPSBjb250aWd1b3VzUmFuZ2UubWluKCkgPT09IGNvbnRpZ3VvdXNSYW5nZS5tYXgoKTtcclxuXHJcblx0XHRsZXQgaSA9IDA7XHJcblx0XHR3aGlsZSAoaSA8IHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5sZW5ndGgpIHtcclxuXHRcdFx0Y29uc3QgaXRlciA9IHRoaXMuY29udGlndW91c1JhbmdlTGlzdFtpXTtcclxuXHJcblx0XHRcdGlmIChjb250aWd1b3VzUmFuZ2UuY29udGFpbnMoaXRlcikpIHtcclxuXHRcdFx0XHQvLyAgIGNvbnRpZ3VvdXNSYW5nZSAgfC0tLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdFx0Ly8gICBpdGVyICAgICAgICAgfC0tLS0tLS0tLXxcclxuXHRcdFx0XHR0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3Quc3BsaWNlKGksIDEpO1xyXG5cdFx0XHRcdGkgPSAwOyAvLyByZXN0YXJ0IGZyb20gYmVnaW5uaW5nIGFzIGNvbnRpZ3VvdXNSYW5nZSBtYXkgYWZmZWN0IG1vcmUgdGhhbiBvbmUgc3ViLWNvbnRpZ3VvdXNSYW5nZVxyXG5cdFx0XHRcdGNvbnRpbnVlO1xyXG5cdFx0XHR9IGVsc2UgaWYgKGl0ZXIuY29udGFpbnMoY29udGlndW91c1JhbmdlKSkge1xyXG5cdFx0XHRcdC8vICAgY29udGlndW91c1JhbmdlICAgICB8LS0tLS0tLS18XHJcblx0XHRcdFx0Ly8gICBpdGVyICAgICAgfC0tLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdFx0Ly8gYnJlYWsgdXAgdGhlIGN1cnJlbnQgY29udGlndW91c1JhbmdlIGluIDJcclxuXHRcdFx0XHQvL1xyXG5cdFx0XHRcdC8vIEZSRVFVRU5DWSBET01BSU46IEZvciBpbnRlZ2VyIHBvaW50IGNvbnRpZ3VvdXNSYW5nZXMgKHNpbmdsZSBmcmVxdWVuY3kgcmVtb3ZhbCksXHJcblx0XHRcdFx0Ly8gdXNlIMKxMSBvZmZzZXQgdG8gY29tcGxldGVseSBleGNsdWRlIHRoZSBwb2ludC5cclxuXHRcdFx0XHQvLyBFeGFtcGxlOiBSZW1vdmluZyAxNTAgZnJvbSBbMTAwLCAyMDBdIGNyZWF0ZXMgWzEwMCwgMTQ5XSBhbmQgWzE1MSwgMjAwXVxyXG5cdFx0XHRcdGlmIChpc1BvaW50Q29udGlndW91c1JhbmdlKSB7XHJcblx0XHRcdFx0XHRjb25zdCBwb2ludCA9IGNvbnRpZ3VvdXNSYW5nZS5taW4oKTtcclxuXHRcdFx0XHRcdGNvbnN0IGxlZnRNYXggPSBwb2ludCAtIDE7IC8vIEludGVnZXIgZnJlcXVlbmN5OiBvbmUgc3RlcCBiZWxvd1xyXG5cdFx0XHRcdFx0Y29uc3QgcmlnaHRNaW4gPSBwb2ludCArIDE7IC8vIEludGVnZXIgZnJlcXVlbmN5OiBvbmUgc3RlcCBhYm92ZVxyXG5cclxuXHRcdFx0XHRcdC8vIE9ubHkgY3JlYXRlIGNvbnRpZ3VvdXNSYW5nZXMgaWYgdGhleSB3b3VsZCBiZSB2YWxpZFxyXG5cdFx0XHRcdFx0aWYgKGxlZnRNYXggPj0gaXRlci5taW4oKSAmJiByaWdodE1pbiA8PSBpdGVyLm1heCgpKSB7XHJcblx0XHRcdFx0XHRcdC8vIFBvaW50IGlzIGluIHRoZSBtaWRkbGUgLSBjcmVhdGUgYm90aCBjb250aWd1b3VzUmFuZ2VzXHJcblx0XHRcdFx0XHRcdGNvbnN0IGIxID0gbmV3IENvbnRpZ3VvdXNSYW5nZShpdGVyLm1pbigpLCBsZWZ0TWF4KTtcclxuXHRcdFx0XHRcdFx0Y29uc3QgYjIgPSBuZXcgQ29udGlndW91c1JhbmdlKHJpZ2h0TWluLCBpdGVyLm1heCgpKTtcclxuXHRcdFx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0LnNwbGljZShpLCAxLCBiMSwgYjIpO1xyXG5cdFx0XHRcdFx0fSBlbHNlIGlmIChsZWZ0TWF4ID49IGl0ZXIubWluKCkpIHtcclxuXHRcdFx0XHRcdFx0Ly8gUG9pbnQgaXMgYXQgb3IgbmVhciB0aGUgcmlnaHQgZWRnZSAtIGtlZXAgb25seSBsZWZ0IGNvbnRpZ3VvdXNSYW5nZVxyXG5cdFx0XHRcdFx0XHRjb25zdCBiMSA9IG5ldyBDb250aWd1b3VzUmFuZ2UoaXRlci5taW4oKSwgbGVmdE1heCk7XHJcblx0XHRcdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5zcGxpY2UoaSwgMSwgYjEpO1xyXG5cdFx0XHRcdFx0fSBlbHNlIGlmIChyaWdodE1pbiA8PSBpdGVyLm1heCgpKSB7XHJcblx0XHRcdFx0XHRcdC8vIFBvaW50IGlzIGF0IG9yIG5lYXIgdGhlIGxlZnQgZWRnZSAtIGtlZXAgb25seSByaWdodCBjb250aWd1b3VzUmFuZ2VcclxuXHRcdFx0XHRcdFx0Y29uc3QgYjIgPSBuZXcgQ29udGlndW91c1JhbmdlKHJpZ2h0TWluLCBpdGVyLm1heCgpKTtcclxuXHRcdFx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0LnNwbGljZShpLCAxLCBiMik7XHJcblx0XHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0XHQvLyBQb2ludCB0YWtlcyB1cCB0aGUgZW50aXJlIGNvbnRpZ3VvdXNSYW5nZSAtIHJlbW92ZSBpdFxyXG5cdFx0XHRcdFx0XHR0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3Quc3BsaWNlKGksIDEpO1xyXG5cdFx0XHRcdFx0XHRpID0gMDtcclxuXHRcdFx0XHRcdFx0Y29udGludWU7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRcdC8vIE5vbi1wb2ludCBjb250aWd1b3VzUmFuZ2UgLSB1c2UgaW5jbHVzaXZlIGNvbnRpZ3VvdXNSYW5nZXMgZm9yIHJhbmdlIHN1YnRyYWN0aW9uXHJcblx0XHRcdFx0XHRjb25zdCBiMSA9IG5ldyBDb250aWd1b3VzUmFuZ2UoaXRlci5taW4oKSwgY29udGlndW91c1JhbmdlLm1pbigpKTtcclxuXHRcdFx0XHRcdGNvbnN0IGIyID0gbmV3IENvbnRpZ3VvdXNSYW5nZShjb250aWd1b3VzUmFuZ2UubWF4KCksIGl0ZXIubWF4KCkpO1xyXG5cdFx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0LnNwbGljZShpLCAxLCBiMSwgYjIpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRicmVhazsgLy8gdGhlIGNvbnRpZ3VvdXNSYW5nZSB3YXMgc3Vic3VtZWQgY29tcGxldGVseSBieSB0aGUgY3VycmVudCBzdWItY29udGlndW91c1JhbmdlOyBkb25lXHJcblx0XHRcdH0gZWxzZSBpZiAoY29udGlndW91c1JhbmdlLm1pbigpID49IGl0ZXIubWluKCkgJiYgY29udGlndW91c1JhbmdlLm1pbigpIDw9IGl0ZXIubWF4KCkgJiYgY29udGlndW91c1JhbmdlLm1heCgpID49IGl0ZXIubWF4KCkpIHtcclxuXHRcdFx0XHQvLyAgIGNvbnRpZ3VvdXNSYW5nZSAgICAgICAgfC0tLS0tLS0tLS0tLS0tLS0tLS0tfFxyXG5cdFx0XHRcdC8vICAgaXRlciAgICAgICB8LS0tLS0tLS0tLS0tLS0tfFxyXG5cdFx0XHRcdC8vIEZSRVFVRU5DWSBET01BSU46IEZvciBwb2ludCBjb250aWd1b3VzUmFuZ2VzIGF0IGVkZ2VzLCBleGNsdWRlIHRoZSBleGFjdCBpbnRlZ2VyXHJcblx0XHRcdFx0aWYgKGlzUG9pbnRDb250aWd1b3VzUmFuZ2UpIHtcclxuXHRcdFx0XHRcdGNvbnN0IHBvaW50ID0gY29udGlndW91c1JhbmdlLm1pbigpO1xyXG5cdFx0XHRcdFx0Y29uc3QgbmV3TWF4ID0gcG9pbnQgLSAxOyAvLyBJbnRlZ2VyOiBvbmUgc3RlcCBiZWxvdyB0aGUgcG9pbnRcclxuXHRcdFx0XHRcdGlmIChuZXdNYXggPj0gaXRlci5taW4oKSkge1xyXG5cdFx0XHRcdFx0XHR0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3RbaV0gPSBuZXcgQ29udGlndW91c1JhbmdlKGl0ZXIubWluKCksIG5ld01heCk7XHJcblx0XHRcdFx0XHRcdGkrKztcclxuXHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdC8vIFRoZSBjb250aWd1b3VzUmFuZ2Ugd291bGQgYmUgaW52YWxpZCwgcmVtb3ZlIGl0XHJcblx0XHRcdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdC5zcGxpY2UoaSwgMSk7XHJcblx0XHRcdFx0XHRcdGkgPSAwO1xyXG5cdFx0XHRcdFx0XHRjb250aW51ZTtcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0W2ldID0gbmV3IENvbnRpZ3VvdXNSYW5nZShpdGVyLm1pbigpLCBjb250aWd1b3VzUmFuZ2UubWluKCkpO1xyXG5cdFx0XHRcdFx0aSsrOyAvLyBjb250aWd1b3VzUmFuZ2UgbWF5IGFmZmVjdCBtb3JlIHRoYW4gb25lIHN1Yi1jb250aWd1b3VzUmFuZ2VcclxuXHRcdFx0XHR9XHJcblx0XHRcdH0gZWxzZSBpZiAoY29udGlndW91c1JhbmdlLm1pbigpIDw9IGl0ZXIubWluKCkgJiYgY29udGlndW91c1JhbmdlLm1heCgpID49IGl0ZXIubWluKCkgJiYgaXRlci5tYXgoKSA+PSBjb250aWd1b3VzUmFuZ2UubWF4KCkpIHtcclxuXHRcdFx0XHQvLyAgIGNvbnRpZ3VvdXNSYW5nZSAgfC0tLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdFx0Ly8gICBpdGVyICAgICAgICAgICAgICAgfC0tLS0tLS0tLS0tLS0tLXxcclxuXHRcdFx0XHQvLyBGUkVRVUVOQ1kgRE9NQUlOOiBGb3IgcG9pbnQgY29udGlndW91c1JhbmdlcyBhdCBlZGdlcywgZXhjbHVkZSB0aGUgZXhhY3QgaW50ZWdlclxyXG5cdFx0XHRcdGlmIChpc1BvaW50Q29udGlndW91c1JhbmdlKSB7XHJcblx0XHRcdFx0XHRjb25zdCBwb2ludCA9IGNvbnRpZ3VvdXNSYW5nZS5tYXgoKTtcclxuXHRcdFx0XHRcdGNvbnN0IG5ld01pbiA9IHBvaW50ICsgMTsgLy8gSW50ZWdlcjogb25lIHN0ZXAgYWJvdmUgdGhlIHBvaW50XHJcblx0XHRcdFx0XHRpZiAobmV3TWluIDw9IGl0ZXIubWF4KCkpIHtcclxuXHRcdFx0XHRcdFx0dGhpcy5jb250aWd1b3VzUmFuZ2VMaXN0W2ldID0gbmV3IENvbnRpZ3VvdXNSYW5nZShuZXdNaW4sIGl0ZXIubWF4KCkpO1xyXG5cdFx0XHRcdFx0XHRpKys7XHJcblx0XHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0XHQvLyBUaGUgY29udGlndW91c1JhbmdlIHdvdWxkIGJlIGludmFsaWQsIHJlbW92ZSBpdFxyXG5cdFx0XHRcdFx0XHR0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3Quc3BsaWNlKGksIDEpO1xyXG5cdFx0XHRcdFx0XHRpID0gMDtcclxuXHRcdFx0XHRcdFx0Y29udGludWU7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRcdHRoaXMuY29udGlndW91c1JhbmdlTGlzdFtpXSA9IG5ldyBDb250aWd1b3VzUmFuZ2UoY29udGlndW91c1JhbmdlLm1heCgpLCBpdGVyLm1heCgpKTtcclxuXHRcdFx0XHRcdGkrKzsgLy8gY29udGlndW91c1JhbmdlIG1heSBhZmZlY3QgbW9yZSB0aGFuIG9uZSBzdWItY29udGlndW91c1JhbmdlXHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdC8vICAgY29udGlndW91c1JhbmdlICB8LS0tLS0tLS0tLS0tLS0tLXxcclxuXHRcdFx0XHQvLyAgIGl0ZXIgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHwtLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdFx0Ly8gb3JcclxuXHRcdFx0XHQvLyAgIGNvbnRpZ3VvdXNSYW5nZSAgICAgICAgICAgICAgICAgICAgICAgfC0tLS0tLS0tLS0tLS0tLS18XHJcblx0XHRcdFx0Ly8gICBpdGVyICAgICB8LS0tLS0tLS0tLS0tLS0tfFxyXG5cdFx0XHRcdC8vIG5vIG92ZXJsYXA7IG5vdGhpbmcgdG8gc3VidHJhY3RcclxuXHRcdFx0XHRpKys7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHR9XHJcblxyXG5cdC8qKlxyXG5cdCAqIENoZWNrcyBpZiB0aGlzIG9iamVjdCdzIGFueSBzdWItY29udGlndW91c1JhbmdlcyBvdmVybGFwcyB3aXRoIGNvbnRpZ3VvdXNSYW5nZVxyXG5cdCAqL1xyXG5cdHB1YmxpYyBpc092ZXJsYXBwaW5nKGNvbnRpZ3VvdXNSYW5nZTogQ29udGlndW91c1JhbmdlKTogYm9vbGVhbjtcclxuXHRwdWJsaWMgaXNPdmVybGFwcGluZyhjb250aWd1b3VzUmFuZ2VTZXQ6IENvbnRpZ3VvdXNSYW5nZVNldCk6IGJvb2xlYW47XHJcblx0cHVibGljIGlzT3ZlcmxhcHBpbmcoYXJnOiBDb250aWd1b3VzUmFuZ2UgfCBDb250aWd1b3VzUmFuZ2VTZXQpOiBib29sZWFuIHtcclxuXHRcdGlmIChhcmcgaW5zdGFuY2VvZiBDb250aWd1b3VzUmFuZ2VTZXQpIHtcclxuXHRcdFx0Zm9yIChjb25zdCBjdXJyQ29udGlndW91c1JhbmdlIG9mIHRoaXMuY29udGlndW91c1JhbmdlTGlzdCkge1xyXG5cdFx0XHRcdGZvciAoY29uc3Qgb3RoZXJDb250aWd1b3VzUmFuZ2Ugb2YgYXJnLmdldFN1YkNvbnRpZ3VvdXNSYW5nZXMoKSkge1xyXG5cdFx0XHRcdFx0aWYgKGN1cnJDb250aWd1b3VzUmFuZ2UuaXNPdmVybGFwcGluZyhvdGhlckNvbnRpZ3VvdXNSYW5nZSkpIHtcclxuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9XHJcblx0XHRcdHJldHVybiBmYWxzZTtcclxuXHRcdH1cclxuXHJcblx0XHRjb25zdCBjb250aWd1b3VzUmFuZ2UgPSA8Q29udGlndW91c1JhbmdlPmFyZztcclxuXHRcdGZvciAoY29uc3QgY3VyckNvbnRpZ3VvdXNSYW5nZSBvZiB0aGlzLmNvbnRpZ3VvdXNSYW5nZUxpc3QpIHtcclxuXHRcdFx0aWYgKGN1cnJDb250aWd1b3VzUmFuZ2UuaXNPdmVybGFwcGluZyhjb250aWd1b3VzUmFuZ2UpKSB7XHJcblx0XHRcdFx0cmV0dXJuIHRydWU7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHRcdHJldHVybiBmYWxzZTtcclxuXHR9XHJcbn1cclxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHRpZDogbW9kdWxlSWQsXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRpZiAoIShtb2R1bGVJZCBpbiBfX3dlYnBhY2tfbW9kdWxlc19fKSkge1xuXHRcdGRlbGV0ZSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbl9fd2VicGFja19yZXF1aXJlX18ubiA9IChtb2R1bGUpID0+IHtcblx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG5cdFx0KCkgPT4gKG1vZHVsZVsnZGVmYXVsdCddKSA6XG5cdFx0KCkgPT4gKG1vZHVsZSk7XG5cdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsIHsgYTogZ2V0dGVyIH0pO1xuXHRyZXR1cm4gZ2V0dGVyO1xufTsiLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5uYyA9IHVuZGVmaW5lZDsiLCJpbXBvcnQgJy4vc3R5bGVzLmNzcyc7XHJcbmltcG9ydCB7IENvbnRpZ3VvdXNSYW5nZSB9IGZyb20gJy4uL2JvdW5kYXJ5JztcclxuaW1wb3J0IHsgRGlzY3JldGVSYW5nZSB9IGZyb20gJy4uL3JhbmdlJztcclxuaW1wb3J0IHsgRnJlcXVlbmN5R3JvdXAgfSBmcm9tICcuLi9mcmVxdWVuY3ktZ3JvdXAnO1xyXG5pbXBvcnQgeyBEaXNqb2ludGVkRGlzY3JldGVSYW5nZSB9IGZyb20gJy4uL2Rpc2pvaW50ZWQtY29tcGxleC1yYW5nZSc7XHJcblxyXG5jbGFzcyBBcHBNYW5hZ2VyIHtcclxuICAgIHByaXZhdGUgY3VycmVudE1vZGU6ICdib3VuZGFyeScgfCAncmFuZ2UnIHwgJ2ZyZXFncm91cCcgPSAnYm91bmRhcnknO1xyXG5cclxuICAgIHByaXZhdGUgYm91bmRhcnlJbnB1dHM6IENvbnRpZ3VvdXNSYW5nZVtdID0gW107XHJcbiAgICBwcml2YXRlIGJvdW5kYXJ5UmVzdWx0OiBGcmVxdWVuY3lHcm91cCB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIHByaXZhdGUgcmFuZ2VJbnB1dHM6IERpc2NyZXRlUmFuZ2VbXSA9IFtdO1xyXG4gICAgcHJpdmF0ZSByYW5nZVJlc3VsdDogRGlzam9pbnRlZERpc2NyZXRlUmFuZ2UgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIGZyZXFHcm91cE1hbmFnZXI6IEZyZXFHcm91cE1hbmFnZXI7XHJcblxyXG4gICAgLy8gRmxvYXRpbmcgdmFsdWUgbGFiZWwgKHNoYXJlZCBieSBib3VuZGFyeSBhbmQgcmFuZ2UgY2FsY3VsYXRvcnMpXHJcbiAgICBwcml2YXRlIHZhbHVlRmxvYXQ6IEhUTUxEaXZFbGVtZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgLy8gVUkgU3RhdGVcclxuICAgIHByaXZhdGUgc2VsZWN0ZWRCb3VuZGFyeUluZGV4OiBudW1iZXIgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgc2VsZWN0ZWRSYW5nZUluZGV4OiBudW1iZXIgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBkcmFnZ2VkSW5kZXg6IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBkcmFnZ2VkSGFuZGxlOiAnbWluJyB8ICdtYXgnIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGNhbnZhc09mZnNldCA9IHsgbGVmdDogMCwgdG9wOiAwIH07XHJcblxyXG4gICAgLy8gQ3RybCtkcmFnIGRyYXctY3JlYXRlIHN0YXRlXHJcbiAgICBwcml2YXRlIGlzRHJhd2luZyA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBkcmF3U3RhcnRWYWx1ZTogbnVtYmVyIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGJvdW5kYXJ5R2hvc3Q6IHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgcmFuZ2VHaG9zdDogeyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIC8vIERvY3VtZW50LWxldmVsIGhhbmRsZXJzIHN0b3JlZCBzbyB0aGV5IGNhbiBiZSByZW1vdmVkIChkcmF3IG1vZGUgdHJhY2tzIGJleW9uZCBjYW52YXMgZWRnZSlcclxuICAgIHByaXZhdGUgX2JvdW5kYXJ5RHJhd01vdmU6ICgoZTogTW91c2VFdmVudCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgX2JvdW5kYXJ5RHJhd1VwOiAoKGU6IE1vdXNlRXZlbnQpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIF9yYW5nZURyYXdNb3ZlOiAoKGU6IE1vdXNlRXZlbnQpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIF9yYW5nZURyYXdVcDogKChlOiBNb3VzZUV2ZW50KSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIC8vIFBlcnNpc3RlbnQgdmlldyB3aW5kb3dzIHNvIHNjYWxlIG5ldmVyIGp1bXBzIGR1cmluZyBkcmFnXHJcbiAgICBwcml2YXRlIGJvdW5kYXJ5VmlldyA9IHsgbWluOiAwLCBtYXg6IDEwMCB9O1xyXG4gICAgcHJpdmF0ZSByYW5nZVZpZXcgPSB7IG1pbjogMCwgbWF4OiAxMDAgfTtcclxuXHJcbiAgICAvLyDilIDilIAgTWVyZ2UgYW5pbWF0aW9uIHN0YXRlIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxyXG4gICAgLyoqIERlc2NyaWJlcyBvbmUgXCJvdmVybGFwIGZsYXNoXCIgcmVnaW9uOiB0aGUgaW50ZXJzZWN0aW9uIG9mIHR3byBtZXJnaW5nIHNlZ21lbnRzLiAqL1xyXG4gICAgcHJpdmF0ZSBtZXJnZUFuaW06IHtcclxuICAgICAgICAvKiogc2VnbWVudHMgYXMgdGhleSBleGlzdGVkIEJFRk9SRSB0aGUgbWVyZ2UgKGFscmVhZHkgbWVyZ2VkIHJlc3VsdCBpcyBpbiBib3VuZGFyeUlucHV0cy9yYW5nZUlucHV0cykgKi9cclxuICAgICAgICBwcmVTZWdtZW50czogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT47XHJcbiAgICAgICAgLyoqIHNlZ21lbnRzIEFGVEVSIHRoZSBtZXJnZSAqL1xyXG4gICAgICAgIHBvc3RTZWdtZW50czogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT47XHJcbiAgICAgICAgLyoqIG92ZXJsYXAgem9uZXMgdGhhdCB3aWxsIGJlIGhpZ2hsaWdodGVkICovXHJcbiAgICAgICAgb3ZlcmxhcHM6IEFycmF5PHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0+O1xyXG4gICAgICAgIHN0YXJ0VGltZTogbnVtYmVyO1xyXG4gICAgICAgIGR1cmF0aW9uOiBudW1iZXI7IC8vIG1zXHJcbiAgICAgICAgbW9kZTogJ2JvdW5kYXJ5JyB8ICdyYW5nZSc7XHJcbiAgICAgICAgcmFmSGFuZGxlOiBudW1iZXI7XHJcbiAgICB9IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgY29uc3RydWN0b3IoKSB7XHJcbiAgICAgICAgdGhpcy5mcmVxR3JvdXBNYW5hZ2VyID0gbmV3IEZyZXFHcm91cE1hbmFnZXIoKTtcclxuICAgICAgICAvLyBDcmVhdGUgZmxvYXRpbmcgdmFsdWUgbGFiZWwgKHNoYXJlZCBieSBib3VuZGFyeSBhbmQgcmFuZ2UgY2FudmFzZXMpXHJcbiAgICAgICAgdGhpcy52YWx1ZUZsb2F0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgICAgdGhpcy52YWx1ZUZsb2F0LmNsYXNzTmFtZSA9ICdmZy12YWx1ZS1mbG9hdCc7XHJcbiAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLnBvc2l0aW9uID0gJ2ZpeGVkJztcclxuICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUucG9pbnRlckV2ZW50cyA9ICdub25lJztcclxuICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuekluZGV4ID0gJzEwMDAnO1xyXG4gICAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQodGhpcy52YWx1ZUZsb2F0KTtcclxuICAgICAgICB0aGlzLnNldHVwTW9kZVN3aXRjaGVyKCk7XHJcbiAgICAgICAgdGhpcy5zZXR1cEJvdW5kYXJ5Q2FsY3VsYXRvcigpO1xyXG4gICAgICAgIHRoaXMuc2V0dXBSYW5nZUNhbGN1bGF0b3IoKTtcclxuICAgICAgICB0aGlzLnVwZGF0ZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHNldHVwTW9kZVN3aXRjaGVyKCkge1xyXG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ2lucHV0W25hbWU9XCJjYWxjdWxhdG9yLW1vZGVcIl0nKS5mb3JFYWNoKHJhZGlvID0+IHtcclxuICAgICAgICAgICAgcmFkaW8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKGUpID0+IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHRhcmdldCA9IGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQ7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRNb2RlID0gdGFyZ2V0LnZhbHVlIGFzICdib3VuZGFyeScgfCAncmFuZ2UnIHwgJ2ZyZXFncm91cCc7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZVZpZXcoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB1cGRhdGVWaWV3KCkge1xyXG4gICAgICAgIGNvbnN0IGJvdW5kYXJ5VmlldyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3VuZGFyeS1jYWxjdWxhdG9yJykgYXMgSFRNTERpdkVsZW1lbnQ7XHJcbiAgICAgICAgY29uc3QgcmFuZ2VWaWV3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JhbmdlLWNhbGN1bGF0b3InKSBhcyBIVE1MRGl2RWxlbWVudDtcclxuICAgICAgICBjb25zdCBmcmVxR3JvdXBWaWV3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZyZXFncm91cC1jYWxjdWxhdG9yJykgYXMgSFRNTERpdkVsZW1lbnQ7XHJcblxyXG4gICAgICAgIGJvdW5kYXJ5Vmlldy5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xyXG4gICAgICAgIHJhbmdlVmlldy5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xyXG4gICAgICAgIGZyZXFHcm91cFZpZXcuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudE1vZGUgPT09ICdib3VuZGFyeScpIHtcclxuICAgICAgICAgICAgYm91bmRhcnlWaWV3LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5jdXJyZW50TW9kZSA9PT0gJ3JhbmdlJykge1xyXG4gICAgICAgICAgICByYW5nZVZpZXcuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyUmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgZnJlcUdyb3VwVmlldy5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgdGhpcy5mcmVxR3JvdXBNYW5hZ2VyLnJlbmRlcigpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLz09PT09PT09PT09PT09PT09PT09PT09PT0gQk9VTkRBUlkgQ0FMQ1VMQVRPUiA9PT09PT09PT09PT09PT09PT09PT09PT09Ly9cclxuICAgIHByaXZhdGUgc2V0dXBCb3VuZGFyeUNhbGN1bGF0b3IoKSB7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FkZC1ib3VuZGFyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMuYWRkQm91bmRhcnkuYmluZCh0aGlzKSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FkZC1zaW5nbGUtZnJlcScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMuYWRkU2luZ2xlRnJlcXVlbmN5LmJpbmQodGhpcykpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbGVhci1ib3VuZGFyaWVzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdGhpcy5jbGVhckJvdW5kYXJpZXMuYmluZCh0aGlzKSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbGV0ZS1zZWxlY3RlZC1ib3VuZGFyeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMuZGVsZXRlU2VsZWN0ZWRCb3VuZGFyeS5iaW5kKHRoaXMpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm91bmRhcnktdW5pb24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLnBlcmZvcm1Cb3VuZGFyeVVuaW9uLmJpbmQodGhpcykpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3VuZGFyeS1pbnRlcnNlY3Rpb24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLnBlcmZvcm1Cb3VuZGFyeUludGVyc2VjdGlvbi5iaW5kKHRoaXMpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzdWx0LXRvLWlucHV0LWJvdW5kYXJ5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdGhpcy5ib3VuZGFyeVJlc3VsdFRvSW5wdXQuYmluZCh0aGlzKSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdW5kYXJ5LXpvb20taW4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnpvb21Cb3VuZGFyeSgwLjgpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm91bmRhcnktem9vbS1vdXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnpvb21Cb3VuZGFyeSgxLjI1KSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdW5kYXJ5LXpvb20tZml0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4geyB0aGlzLmF1dG9GaXRCb3VuZGFyeVZpZXcoKTsgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTsgfSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2F1dG8tbWVyZ2UtYm91bmRhcnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKGUpID0+IHtcclxuICAgICAgICAgICAgaWYgKChlLnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS5jaGVja2VkKSB0aGlzLnRyaWdnZXJCb3VuZGFyeU1lcmdlKCk7XHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgdGhpcy5zZXR1cEJvdW5kYXJ5Q2FudmFzRXZlbnRzKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBzZXR1cEJvdW5kYXJ5Q2FudmFzRXZlbnRzKCkge1xyXG4gICAgICAgIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3VuZGFyeS1pbnB1dHMtY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XHJcbiAgICAgICAgaWYgKCFjYW52YXMpIHJldHVybjtcclxuXHJcbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZG93bicsIHRoaXMub25Cb3VuZGFyeU1vdXNlRG93bi5iaW5kKHRoaXMpKTtcclxuICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignbW91c2Vtb3ZlJywgdGhpcy5vbkJvdW5kYXJ5TW91c2VNb3ZlLmJpbmQodGhpcykpO1xyXG4gICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgdGhpcy5vbkJvdW5kYXJ5TW91c2VVcC5iaW5kKHRoaXMpKTtcclxuICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignbW91c2VsZWF2ZScsIHRoaXMub25Cb3VuZGFyeU1vdXNlTGVhdmUuYmluZCh0aGlzKSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBvbkJvdW5kYXJ5TW91c2VEb3duKGU6IE1vdXNlRXZlbnQpIHtcclxuICAgICAgICBjb25zdCBjYW52YXMgPSBlLnRhcmdldCBhcyBIVE1MQ2FudmFzRWxlbWVudDtcclxuICAgICAgICBjb25zdCByZWN0ID0gY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xyXG4gICAgICAgIC8vIFNjYWxlIGZyb20gQ1NTIHBpeGVsIHNwYWNlIOKGkiBjYW52YXMgYnVmZmVyIHBpeGVsIHNwYWNlXHJcbiAgICAgICAgY29uc3Qgc2NhbGVYID0gY2FudmFzLndpZHRoIC8gcmVjdC53aWR0aDtcclxuICAgICAgICBjb25zdCBzY2FsZVkgPSBjYW52YXMuaGVpZ2h0IC8gcmVjdC5oZWlnaHQ7XHJcbiAgICAgICAgY29uc3QgbW91c2VYID0gKGUuY2xpZW50WCAtIHJlY3QubGVmdCkgKiBzY2FsZVg7XHJcbiAgICAgICAgY29uc3QgbW91c2VZID0gKGUuY2xpZW50WSAtIHJlY3QudG9wKSAqIHNjYWxlWTtcclxuXHJcbiAgICAgICAgY29uc3QgeyBzY2FsZSwgdmlld01pbiwgcGFkZGluZywgcm93SGVpZ2h0IH0gPSB0aGlzLmdldENhbnZhc01ldHJpY3MoKTtcclxuXHJcbiAgICAgICAgLy8g4pSA4pSAIEN0cmwrU2hpZnQrQ2xpY2s6IGNyZWF0ZSBzaW5nbGUgZnJlcXVlbmN5IOKUgOKUgFxyXG4gICAgICAgIGlmIChlLmN0cmxLZXkgJiYgZS5zaGlmdEtleSkge1xyXG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgICAgIGNvbnN0IHZhbCA9IE1hdGgucm91bmQodmlld01pbiArIChtb3VzZVggLSBwYWRkaW5nKSAvIHNjYWxlKTtcclxuICAgICAgICAgICAgY29uc3QgYXV0b01lcmdlID0gKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhdXRvLW1lcmdlLWJvdW5kYXJ5JykgYXMgSFRNTElucHV0RWxlbWVudCkuY2hlY2tlZDtcclxuICAgICAgICAgICAgY29uc3QgbmV3Qm91bmRhcnkgPSBuZXcgQ29udGlndW91c1JhbmdlKHZhbCwgdmFsKTtcclxuICAgICAgICAgICAgaWYgKGF1dG9NZXJnZSAmJiB0aGlzLmJvdW5kYXJ5SW5wdXRzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHByZVNlZ3MgPSB0aGlzLmJvdW5kYXJ5SW5wdXRzLm1hcChiID0+ICh7IG1pbjogYi5taW4oKSwgbWF4OiBiLm1heCgpIH0pKTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IG92ZXJsYXBzID0gdGhpcy5jb21wdXRlT3ZlcmxhcHMocHJlU2VncywgdmFsLCB2YWwpO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgdGVtcEdyb3VwID0gbmV3IEZyZXF1ZW5jeUdyb3VwKCk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzLmZvckVhY2goYiA9PiB0ZW1wR3JvdXAuYWRkRnJlcXVlbmN5UmFuZ2UoYikpO1xyXG4gICAgICAgICAgICAgICAgdGVtcEdyb3VwLmFkZEZyZXF1ZW5jeVJhbmdlKG5ld0JvdW5kYXJ5LCB0cnVlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHMgPSB0ZW1wR3JvdXAuZ2V0Qm91bmRhcmllcygpO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcG9zdFNlZ3MgPSB0aGlzLmJvdW5kYXJ5SW5wdXRzLm1hcChiID0+ICh7IG1pbjogYi5taW4oKSwgbWF4OiBiLm1heCgpIH0pKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuYXV0b0ZpdEJvdW5kYXJ5VmlldygpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTtcclxuICAgICAgICAgICAgICAgIGlmIChvdmVybGFwcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zdGFydE1lcmdlQW5pbWF0aW9uKCdib3VuZGFyeScsIHByZVNlZ3MsIHBvc3RTZWdzLCBvdmVybGFwcyk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzLnB1c2gobmV3Qm91bmRhcnkpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5hdXRvRml0Qm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIOKUgOKUgCBDdHJsK0RyYWc6IHN0YXJ0IGRyYXdpbmcgYSBuZXcgcmFuZ2Ug4pSA4pSAXHJcbiAgICAgICAgaWYgKGUuY3RybEtleSkge1xyXG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgICAgIGNvbnN0IHZhbCA9IE1hdGgucm91bmQodmlld01pbiArIChtb3VzZVggLSBwYWRkaW5nKSAvIHNjYWxlKTtcclxuICAgICAgICAgICAgdGhpcy5pc0RyYXdpbmcgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmRyYXdTdGFydFZhbHVlID0gdmFsO1xyXG4gICAgICAgICAgICB0aGlzLmJvdW5kYXJ5R2hvc3QgPSB7IG1pbjogdmFsLCBtYXg6IHZhbCB9O1xyXG4gICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2Nyb3NzaGFpcic7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLnZhbHVlRmxvYXQpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHZhbC50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUudG9wID0gYCR7ZS5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvLyDilIDilIAgRG9jdW1lbnQtbGV2ZWwgdHJhY2tpbmc6IGNvbnRpbnVlcyBwYXN0IGNhbnZhcyBlZGdlIOKUgOKUgFxyXG4gICAgICAgICAgICBjb25zdCBiYyA9IGNhbnZhcztcclxuICAgICAgICAgICAgdGhpcy5fYm91bmRhcnlEcmF3TW92ZSA9IChldjogTW91c2VFdmVudCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLmlzRHJhd2luZyB8fCB0aGlzLmRyYXdTdGFydFZhbHVlID09PSBudWxsKSByZXR1cm47XHJcbiAgICAgICAgICAgICAgICBjb25zdCByID0gYmMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBzeCA9IGJjLndpZHRoIC8gci53aWR0aDtcclxuICAgICAgICAgICAgICAgIGNvbnN0IG14ID0gKGV2LmNsaWVudFggLSByLmxlZnQpICogc3g7IC8vIGFsbG93ZWQgdG8gYmUgPCAwIG9yID4gYmMud2lkdGhcclxuICAgICAgICAgICAgICAgIGNvbnN0IHsgc2NhbGU6IHNjLCB2aWV3TWluOiB2bSwgcGFkZGluZzogcGQgfSA9IHRoaXMuZ2V0Q2FudmFzTWV0cmljcygpO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmF3ID0gdm0gKyAobXggLSBwZCkgLyBzYztcclxuICAgICAgICAgICAgICAgIGNvbnN0IHNuYXBwZWQgPSBNYXRoLnJvdW5kKHJhdyk7XHJcbiAgICAgICAgICAgICAgICAvLyBTYW1lIHZpZXctZXhwYW5zaW9uIGxvZ2ljIGFzIGhhbmRsZSBkcmFnZ2luZ1xyXG4gICAgICAgICAgICAgICAgaWYgKHNuYXBwZWQgPCB0aGlzLmJvdW5kYXJ5Vmlldy5taW4gfHwgc25hcHBlZCA+IHRoaXMuYm91bmRhcnlWaWV3Lm1heCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG1hcmdpbiA9IE1hdGgubWF4KCh0aGlzLmJvdW5kYXJ5Vmlldy5tYXggLSB0aGlzLmJvdW5kYXJ5Vmlldy5taW4pICogMC4xLCA1KTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmJvdW5kYXJ5VmlldyA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbWluOiBNYXRoLm1pbih0aGlzLmJvdW5kYXJ5Vmlldy5taW4sIHNuYXBwZWQgLSBtYXJnaW4pLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBtYXg6IE1hdGgubWF4KHRoaXMuYm91bmRhcnlWaWV3Lm1heCwgc25hcHBlZCArIG1hcmdpbiksXHJcbiAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGNvbnN0IGxvID0gTWF0aC5taW4odGhpcy5kcmF3U3RhcnRWYWx1ZSwgc25hcHBlZCk7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBoaSA9IE1hdGgubWF4KHRoaXMuZHJhd1N0YXJ0VmFsdWUsIHNuYXBwZWQpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3VuZGFyeUdob3N0ID0geyBtaW46IGxvLCBtYXg6IGhpIH07XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMudmFsdWVGbG9hdCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHNuYXBwZWQudG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUubGVmdCA9IGAke2V2LmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLnRvcCA9IGAke2V2LmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB0aGlzLl9ib3VuZGFyeURyYXdVcCA9ICgpID0+IHtcclxuICAgICAgICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNlbW92ZScsIHRoaXMuX2JvdW5kYXJ5RHJhd01vdmUhKTtcclxuICAgICAgICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCB0aGlzLl9ib3VuZGFyeURyYXdVcCEpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fYm91bmRhcnlEcmF3TW92ZSA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9ib3VuZGFyeURyYXdVcCA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy52YWx1ZUZsb2F0KSB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmlzRHJhd2luZyAmJiB0aGlzLmJvdW5kYXJ5R2hvc3QgIT09IG51bGwpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCB7IG1pbiwgbWF4IH0gPSB0aGlzLmJvdW5kYXJ5R2hvc3Q7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgYXV0b01lcmdlID0gKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhdXRvLW1lcmdlLWJvdW5kYXJ5JykgYXMgSFRNTElucHV0RWxlbWVudCkuY2hlY2tlZDtcclxuICAgICAgICAgICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBuZXdCb3VuZGFyeSA9IG5ldyBDb250aWd1b3VzUmFuZ2UobWluLCBtYXgpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoYXV0b01lcmdlICYmIHRoaXMuYm91bmRhcnlJbnB1dHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IHRoaXMuYm91bmRhcnlJbnB1dHMubWFwKGIgPT4gKHsgbWluOiBiLm1pbigpLCBtYXg6IGIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSB0aGlzLmNvbXB1dGVPdmVybGFwcyhwcmVTZWdzLCBtaW4sIG1heCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCB0ZW1wR3JvdXAgPSBuZXcgRnJlcXVlbmN5R3JvdXAoKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHMuZm9yRWFjaChiID0+IHRlbXBHcm91cC5hZGRGcmVxdWVuY3lSYW5nZShiKSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0ZW1wR3JvdXAuYWRkRnJlcXVlbmN5UmFuZ2UobmV3Qm91bmRhcnksIHRydWUpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5ib3VuZGFyeUlucHV0cyA9IHRlbXBHcm91cC5nZXRCb3VuZGFyaWVzKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwb3N0U2VncyA9IHRoaXMuYm91bmRhcnlJbnB1dHMubWFwKGIgPT4gKHsgbWluOiBiLm1pbigpLCBtYXg6IGIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG92ZXJsYXBzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0TWVyZ2VBbmltYXRpb24oJ2JvdW5kYXJ5JywgcHJlU2VncywgcG9zdFNlZ3MsIG92ZXJsYXBzKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHMucHVzaChuZXdCb3VuZGFyeSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICB9IGNhdGNoIHsgLyogaWdub3JlIGRlZ2VuZXJhdGUgKi8gfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgdGhpcy5pc0RyYXdpbmcgPSBmYWxzZTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZHJhd1N0YXJ0VmFsdWUgPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3VuZGFyeUdob3N0ID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIGJjLnN0eWxlLmN1cnNvciA9ICdkZWZhdWx0JztcclxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlbW92ZScsIHRoaXMuX2JvdW5kYXJ5RHJhd01vdmUpO1xyXG4gICAgICAgICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgdGhpcy5fYm91bmRhcnlEcmF3VXApO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuYm91bmRhcnlJbnB1dHMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgY29uc3QgYm91bmRhcnkgPSB0aGlzLmJvdW5kYXJ5SW5wdXRzW2ldO1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIGkgKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0YXJ0WCA9IHBhZGRpbmcgKyAoYm91bmRhcnkubWluKCkgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjb25zdCBlbmRYID0gcGFkZGluZyArIChib3VuZGFyeS5tYXgoKSAtIHZpZXdNaW4pICogc2NhbGU7XHJcblxyXG4gICAgICAgICAgICAvLyBDaGVjayBpZiBtb3VzZSBpcyBuZWFyIGEgaGFuZGxlXHJcbiAgICAgICAgICAgIGlmIChNYXRoLmFicyhtb3VzZVkgLSB5KSA8IDE1KSB7IC8vIDE1cHggdmVydGljYWwgdG9sZXJhbmNlXHJcbiAgICAgICAgICAgICAgICBjb25zdCBoYW5kbGVIaXQgPSBNYXRoLmFicyhtb3VzZVggLSBzdGFydFgpIDwgMTAgfHwgTWF0aC5hYnMobW91c2VYIC0gZW5kWCkgPCAxMDtcclxuICAgICAgICAgICAgICAgIGlmIChoYW5kbGVIaXQpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ2dlZEluZGV4ID0gaTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmRyYWdnZWRIYW5kbGUgPSBNYXRoLmFicyhtb3VzZVggLSBzdGFydFgpIDw9IE1hdGguYWJzKG1vdXNlWCAtIGVuZFgpID8gJ21pbicgOiAnbWF4JzsgLy8gcGljayBjbG9zZXN0IGhhbmRsZVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2VsZWN0ZWRCb3VuZGFyeUluZGV4ID0gaTsgLy8gU2VsZWN0IG9uIGRyYWdcclxuICAgICAgICAgICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2V3LXJlc2l6ZSc7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMudmFsdWVGbG9hdCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQudGV4dENvbnRlbnQgPSAodGhpcy5kcmFnZ2VkSGFuZGxlID09PSAnbWluJyA/IGJvdW5kYXJ5Lm1pbigpIDogYm91bmRhcnkubWF4KCkpLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC5zdHlsZS5sZWZ0ID0gYCR7ZS5jbGllbnRYICsgMTZ9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUudG9wID0gYCR7ZS5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgLy8gQ2hlY2sgZm9yIHNlbGVjdGlvbiBjbGljayBvbiB0aGUgbGluZSBpdHNlbGZcclxuICAgICAgICAgICAgICAgIGlmIChtb3VzZVggPj0gc3RhcnRYICYmIG1vdXNlWCA8PSBlbmRYKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zZWxlY3RlZEJvdW5kYXJ5SW5kZXggPSBpO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIElmIG5vIGhhbmRsZSBvciBsaW5lIHdhcyBjbGlja2VkLCBkZXNlbGVjdFxyXG4gICAgICAgIHRoaXMuc2VsZWN0ZWRCb3VuZGFyeUluZGV4ID0gbnVsbDtcclxuICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25Cb3VuZGFyeU1vdXNlTW92ZShlOiBNb3VzZUV2ZW50KSB7XHJcbiAgICAgICAgY29uc3QgY2FudmFzID0gZS50YXJnZXQgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XHJcbiAgICAgICAgY29uc3QgcmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcclxuICAgICAgICBjb25zdCBzY2FsZVggPSBjYW52YXMud2lkdGggLyByZWN0LndpZHRoO1xyXG4gICAgICAgIGNvbnN0IHNjYWxlWSA9IGNhbnZhcy5oZWlnaHQgLyByZWN0LmhlaWdodDtcclxuICAgICAgICBjb25zdCBtb3VzZVggPSAoZS5jbGllbnRYIC0gcmVjdC5sZWZ0KSAqIHNjYWxlWDtcclxuICAgICAgICBjb25zdCBtb3VzZVkgPSAoZS5jbGllbnRZIC0gcmVjdC50b3ApICogc2NhbGVZO1xyXG5cclxuICAgICAgICAvLyDilIDilIAgRHJhdyBtb2RlOiBkb2N1bWVudCBoYW5kbGVyIHRyYWNrczsganVzdCBrZWVwIGN1cnNvciBjb3JyZWN0IOKUgOKUgFxyXG4gICAgICAgIGlmICh0aGlzLmlzRHJhd2luZykge1xyXG4gICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2Nyb3NzaGFpcic7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHsgc2NhbGUsIHZpZXdNaW4sIHBhZGRpbmcsIHJvd0hlaWdodCB9ID0gdGhpcy5nZXRDYW52YXNNZXRyaWNzKCk7XHJcblxyXG4gICAgICAgICAgICAvLyBTaG93IGNyb3NzaGFpciBoaW50IHdoZW4gQ3RybCBpcyBoZWxkXHJcbiAgICAgICAgICAgIGlmIChlLmN0cmxLZXkpIHtcclxuICAgICAgICAgICAgICAgIGNhbnZhcy5zdHlsZS5jdXJzb3IgPSAnY3Jvc3NoYWlyJztcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgbGV0IGhhbmRsZUhvdmVyID0gZmFsc2U7XHJcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5ib3VuZGFyeUlucHV0cy5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgYm91bmRhcnkgPSB0aGlzLmJvdW5kYXJ5SW5wdXRzW2ldO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyBpICogcm93SGVpZ2h0O1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc3RhcnRYID0gcGFkZGluZyArIChib3VuZGFyeS5taW4oKSAtIHZpZXdNaW4pICogc2NhbGU7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBlbmRYID0gcGFkZGluZyArIChib3VuZGFyeS5tYXgoKSAtIHZpZXdNaW4pICogc2NhbGU7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKE1hdGguYWJzKG1vdXNlWSAtIHkpIDwgMTUpIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoTWF0aC5hYnMobW91c2VYIC0gc3RhcnRYKSA8IDEwIHx8IE1hdGguYWJzKG1vdXNlWCAtIGVuZFgpIDwgMTApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgaGFuZGxlSG92ZXIgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgY2FudmFzLnN0eWxlLmN1cnNvciA9IGhhbmRsZUhvdmVyID8gJ3BvaW50ZXInIDogJ2RlZmF1bHQnO1xyXG4gICAgICAgICAgICByZXR1cm47IC8vIERvbid0IGRvIGFueXRoaW5nIGVsc2UgaWYgbm90IGRyYWdnaW5nXHJcbiAgICAgICAgfVxyXG5cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZHJhZ2dlZEluZGV4ID09PSBudWxsIHx8IHRoaXMuZHJhZ2dlZEhhbmRsZSA9PT0gbnVsbCkgcmV0dXJuO1xyXG5cclxuICAgICAgICBjb25zdCB7IHNjYWxlLCB2aWV3TWluLCB2aWV3TWF4LCBwYWRkaW5nIH0gPSB0aGlzLmdldENhbnZhc01ldHJpY3MoKTtcclxuICAgICAgICBjb25zdCBib3VuZGFyeSA9IHRoaXMuYm91bmRhcnlJbnB1dHNbdGhpcy5kcmFnZ2VkSW5kZXhdO1xyXG5cclxuICAgICAgICAvLyBTbmFwIHRvIG5lYXJlc3QgaW50ZWdlcjsgZXhwYW5kIHZpZXcgaWYgZHJhZ2dlZCBiZXlvbmQgY3VycmVudCBzY2FsZVxyXG4gICAgICAgIGNvbnN0IHJhd1ZhbHVlID0gdmlld01pbiArIChtb3VzZVggLSBwYWRkaW5nKSAvIHNjYWxlO1xyXG4gICAgICAgIGNvbnN0IHNuYXBwZWRWYWx1ZSA9IE1hdGgucm91bmQocmF3VmFsdWUpO1xyXG5cclxuICAgICAgICBpZiAoc25hcHBlZFZhbHVlIDwgdGhpcy5ib3VuZGFyeVZpZXcubWluIHx8IHNuYXBwZWRWYWx1ZSA+IHRoaXMuYm91bmRhcnlWaWV3Lm1heCkge1xyXG4gICAgICAgICAgICBjb25zdCBtYXJnaW4gPSBNYXRoLm1heCgodGhpcy5ib3VuZGFyeVZpZXcubWF4IC0gdGhpcy5ib3VuZGFyeVZpZXcubWluKSAqIDAuMSwgNSk7XHJcbiAgICAgICAgICAgIHRoaXMuYm91bmRhcnlWaWV3ID0ge1xyXG4gICAgICAgICAgICAgICAgbWluOiBNYXRoLm1pbih0aGlzLmJvdW5kYXJ5Vmlldy5taW4sIHNuYXBwZWRWYWx1ZSAtIG1hcmdpbiksXHJcbiAgICAgICAgICAgICAgICBtYXg6IE1hdGgubWF4KHRoaXMuYm91bmRhcnlWaWV3Lm1heCwgc25hcHBlZFZhbHVlICsgbWFyZ2luKSxcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGxldCB7IHN0YXJ0LCBzdG9wIH0gPSB7IHN0YXJ0OiBib3VuZGFyeS5taW4oKSwgc3RvcDogYm91bmRhcnkubWF4KCkgfTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuZHJhZ2dlZEhhbmRsZSA9PT0gJ21pbicpIHtcclxuICAgICAgICAgICAgc3RhcnQgPSBNYXRoLm1pbihzbmFwcGVkVmFsdWUsIHN0b3ApO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHN0b3AgPSBNYXRoLm1heChzbmFwcGVkVmFsdWUsIHN0YXJ0KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHNbdGhpcy5kcmFnZ2VkSW5kZXhdID0gbmV3IENvbnRpZ3VvdXNSYW5nZShzdGFydCwgc3RvcCk7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLnZhbHVlRmxvYXQpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHNuYXBwZWRWYWx1ZS50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUudG9wID0gYCR7ZS5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgICAgICAgLy8gU2lsZW50bHkgZmFpbCBpZiBib3VuZGFyeSBpcyBpbnZhbGlkIGR1cmluZyBkcmFnXHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25Cb3VuZGFyeU1vdXNlVXAoZTogTW91c2VFdmVudCkge1xyXG4gICAgICAgIC8vIERyYXcgZmluYWxpemF0aW9uIGlzIG93bmVkIGJ5IHRoZSBkb2N1bWVudCBtb3VzZXVwIGhhbmRsZXIgcmVnaXN0ZXJlZCBhdCBkcmF3IHN0YXJ0LlxyXG4gICAgICAgIC8vIE9ubHkgaGFuZGxlIGhhbmRsZS1kcmFnIGNsZWFudXAgaGVyZS5cclxuICAgICAgICBpZiAodGhpcy5pc0RyYWdnaW5nKSB7XHJcbiAgICAgICAgICAgIChlLnRhcmdldCBhcyBIVE1MQ2FudmFzRWxlbWVudCkuc3R5bGUuY3Vyc29yID0gJ2RlZmF1bHQnO1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmRyYWdnZWRJbmRleCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5kcmFnZ2VkSGFuZGxlID0gbnVsbDtcclxuICAgICAgICBpZiAodGhpcy52YWx1ZUZsb2F0KSB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuICAgICAgICBpZiAoIXRoaXMuaXNEcmF3aW5nKSB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25Cb3VuZGFyeU1vdXNlTGVhdmUoZTogTW91c2VFdmVudCkge1xyXG4gICAgICAgIC8vIERvIE5PVCBjYW5jZWwgZHJhd2luZyDigJQgZG9jdW1lbnQgaGFuZGxlciBjb250aW51ZXMgdHJhY2tpbmcgb3V0c2lkZSB0aGUgY2FudmFzLlxyXG4gICAgICAgIGlmICh0aGlzLmlzRHJhd2luZykgcmV0dXJuO1xyXG4gICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xyXG4gICAgICAgIHRoaXMuZHJhZ2dlZEluZGV4ID0gbnVsbDtcclxuICAgICAgICB0aGlzLmRyYWdnZWRIYW5kbGUgPSBudWxsO1xyXG4gICAgICAgIGlmICh0aGlzLnZhbHVlRmxvYXQpIHRoaXMudmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xyXG4gICAgICAgIChlLnRhcmdldCBhcyBIVE1MQ2FudmFzRWxlbWVudCkuc3R5bGUuY3Vyc29yID0gJ2RlZmF1bHQnO1xyXG4gICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICB9XHJcblxyXG5cclxuICAgIHByaXZhdGUgdHJpZ2dlckJvdW5kYXJ5TWVyZ2UoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuYm91bmRhcnlJbnB1dHMubGVuZ3RoIDwgMikgcmV0dXJuO1xyXG4gICAgICAgIGNvbnN0IHByZVNlZ3MgPSB0aGlzLmJvdW5kYXJ5SW5wdXRzLm1hcChiID0+ICh7IG1pbjogYi5taW4oKSwgbWF4OiBiLm1heCgpIH0pKTtcclxuICAgICAgICBjb25zdCB0ZW1wR3JvdXAgPSBuZXcgRnJlcXVlbmN5R3JvdXAoKTtcclxuICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzLmZvckVhY2goYiA9PiB0ZW1wR3JvdXAuYWRkRnJlcXVlbmN5UmFuZ2UoYiwgdHJ1ZSkpO1xyXG4gICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHMgPSB0ZW1wR3JvdXAuZ2V0Qm91bmRhcmllcygpO1xyXG4gICAgICAgIGNvbnN0IHBvc3RTZWdzID0gdGhpcy5ib3VuZGFyeUlucHV0cy5tYXAoYiA9PiAoeyBtaW46IGIubWluKCksIG1heDogYi5tYXgoKSB9KSk7XHJcbiAgICAgICAgdGhpcy5hdXRvRml0Qm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTtcclxuICAgICAgICBpZiAocHJlU2Vncy5sZW5ndGggPiBwb3N0U2Vncy5sZW5ndGgpIHtcclxuICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSB0aGlzLmNvbXB1dGVPdmVybGFwcyhwcmVTZWdzLCBwcmVTZWdzWzBdLm1pbiwgcHJlU2Vnc1twcmVTZWdzLmxlbmd0aCAtIDFdLm1heCk7XHJcbiAgICAgICAgICAgIGlmIChvdmVybGFwcy5sZW5ndGggPiAwKSB0aGlzLnN0YXJ0TWVyZ2VBbmltYXRpb24oJ2JvdW5kYXJ5JywgcHJlU2VncywgcG9zdFNlZ3MsIG92ZXJsYXBzKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBhZGRCb3VuZGFyeSgpIHtcclxuICAgICAgICBjb25zdCBtaW5JbnB1dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3VuZGFyeS1taW4nKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xyXG4gICAgICAgIGNvbnN0IG1heElucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdW5kYXJ5LW1heCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XHJcbiAgICAgICAgY29uc3QgYXV0b01lcmdlQ2hlY2tib3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXV0by1tZXJnZS1ib3VuZGFyeScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XHJcbiAgICAgICAgY29uc3QgbWluID0gcGFyc2VJbnQobWluSW5wdXQudmFsdWUsIDEwKTtcclxuICAgICAgICBjb25zdCBtYXggPSBwYXJzZUludChtYXhJbnB1dC52YWx1ZSwgMTApO1xyXG4gICAgICAgIGNvbnN0IGF1dG9NZXJnZSA9IGF1dG9NZXJnZUNoZWNrYm94LmNoZWNrZWQ7XHJcblxyXG4gICAgICAgIGlmICghaXNOYU4obWluKSAmJiAhaXNOYU4obWF4KSkge1xyXG4gICAgICAgICAgICBjb25zdCBuZXdCb3VuZGFyeSA9IG5ldyBDb250aWd1b3VzUmFuZ2UobWluLCBtYXgpO1xyXG4gICAgICAgICAgICBpZiAoYXV0b01lcmdlICYmIHRoaXMuYm91bmRhcnlJbnB1dHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IHRoaXMuYm91bmRhcnlJbnB1dHMubWFwKGIgPT4gKHsgbWluOiBiLm1pbigpLCBtYXg6IGIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSB0aGlzLmNvbXB1dGVPdmVybGFwcyhwcmVTZWdzLCBtaW4sIG1heCk7XHJcbiAgICAgICAgICAgICAgICBjb25zdCB0ZW1wR3JvdXAgPSBuZXcgRnJlcXVlbmN5R3JvdXAoKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHMuZm9yRWFjaChiID0+IHRlbXBHcm91cC5hZGRGcmVxdWVuY3lSYW5nZShiKSk7XHJcbiAgICAgICAgICAgICAgICB0ZW1wR3JvdXAuYWRkRnJlcXVlbmN5UmFuZ2UobmV3Qm91bmRhcnksIHRydWUpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3VuZGFyeUlucHV0cyA9IHRlbXBHcm91cC5nZXRCb3VuZGFyaWVzKCk7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBwb3N0U2VncyA9IHRoaXMuYm91bmRhcnlJbnB1dHMubWFwKGIgPT4gKHsgbWluOiBiLm1pbigpLCBtYXg6IGIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5hdXRvRml0Qm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgICAgICAgICAgICAgaWYgKG92ZXJsYXBzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0TWVyZ2VBbmltYXRpb24oJ2JvdW5kYXJ5JywgcHJlU2VncywgcG9zdFNlZ3MsIG92ZXJsYXBzKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuYm91bmRhcnlJbnB1dHMucHVzaChuZXdCb3VuZGFyeSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXRCb3VuZGFyeVZpZXcoKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBkZWxldGVTZWxlY3RlZEJvdW5kYXJ5KCkge1xyXG4gICAgICAgIGlmICh0aGlzLnNlbGVjdGVkQm91bmRhcnlJbmRleCAhPT0gbnVsbCkge1xyXG4gICAgICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzLnNwbGljZSh0aGlzLnNlbGVjdGVkQm91bmRhcnlJbmRleCwgMSk7XHJcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0ZWRCb3VuZGFyeUluZGV4ID0gbnVsbDtcclxuICAgICAgICAgICAgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBhZGRTaW5nbGVGcmVxdWVuY3koKSB7XHJcbiAgICAgICAgY29uc3QgZnJlcUlucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NpbmdsZS1mcmVxJykgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICBjb25zdCBhdXRvTWVyZ2VDaGVja2JveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhdXRvLW1lcmdlLWJvdW5kYXJ5JykgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICBjb25zdCBmcmVxID0gcGFyc2VJbnQoZnJlcUlucHV0LnZhbHVlLCAxMCk7XHJcbiAgICAgICAgY29uc3QgYXV0b01lcmdlID0gYXV0b01lcmdlQ2hlY2tib3guY2hlY2tlZDtcclxuXHJcbiAgICAgICAgaWYgKCFpc05hTihmcmVxKSkge1xyXG4gICAgICAgICAgICBjb25zdCBuZXdCb3VuZGFyeSA9IG5ldyBDb250aWd1b3VzUmFuZ2UoZnJlcSwgZnJlcSk7XHJcbiAgICAgICAgICAgICBpZiAoYXV0b01lcmdlICYmIHRoaXMuYm91bmRhcnlJbnB1dHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IHRoaXMuYm91bmRhcnlJbnB1dHMubWFwKGIgPT4gKHsgbWluOiBiLm1pbigpLCBtYXg6IGIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSB0aGlzLmNvbXB1dGVPdmVybGFwcyhwcmVTZWdzLCBmcmVxLCBmcmVxKTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHRlbXBHcm91cCA9IG5ldyBGcmVxdWVuY3lHcm91cCgpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3VuZGFyeUlucHV0cy5mb3JFYWNoKGIgPT4gdGVtcEdyb3VwLmFkZEZyZXF1ZW5jeVJhbmdlKGIpKTtcclxuICAgICAgICAgICAgICAgIHRlbXBHcm91cC5hZGRGcmVxdWVuY3lSYW5nZShuZXdCb3VuZGFyeSwgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzID0gdGVtcEdyb3VwLmdldEJvdW5kYXJpZXMoKTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHBvc3RTZWdzID0gdGhpcy5ib3VuZGFyeUlucHV0cy5tYXAoYiA9PiAoeyBtaW46IGIubWluKCksIG1heDogYi5tYXgoKSB9KSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXRCb3VuZGFyeVZpZXcoKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgICAgICBpZiAob3ZlcmxhcHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc3RhcnRNZXJnZUFuaW1hdGlvbignYm91bmRhcnknLCBwcmVTZWdzLCBwb3N0U2Vncywgb3ZlcmxhcHMpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3VuZGFyeUlucHV0cy5wdXNoKG5ld0JvdW5kYXJ5KTtcclxuICAgICAgICAgICAgICAgIHRoaXMuYXV0b0ZpdEJvdW5kYXJ5VmlldygpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGNsZWFyQm91bmRhcmllcygpIHtcclxuICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzID0gW107XHJcbiAgICAgICAgdGhpcy5ib3VuZGFyeVJlc3VsdCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5hdXRvRml0Qm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHBlcmZvcm1Cb3VuZGFyeVVuaW9uKCkge1xyXG4gICAgICAgIGNvbnN0IGdyb3VwID0gbmV3IEZyZXF1ZW5jeUdyb3VwKCk7XHJcbiAgICAgICAgdGhpcy5ib3VuZGFyeUlucHV0cy5mb3JFYWNoKGIgPT4gZ3JvdXAuYWRkRnJlcXVlbmN5UmFuZ2UoYiwgdHJ1ZSkpO1xyXG4gICAgICAgIHRoaXMuYm91bmRhcnlSZXN1bHQgPSBncm91cDtcclxuICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcGVyZm9ybUJvdW5kYXJ5SW50ZXJzZWN0aW9uKCkge1xyXG4gICAgICAgIGlmICh0aGlzLmJvdW5kYXJ5SW5wdXRzLmxlbmd0aCA8IDIpIHtcclxuICAgICAgICAgICAgYWxlcnQoXCJJbnRlcnNlY3Rpb24gcmVxdWlyZXMgYXQgbGVhc3QgdHdvIGlucHV0IGJvdW5kYXJpZXMuXCIpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGxldCByZXN1bHQgPSBuZXcgRnJlcXVlbmN5R3JvdXAoKTtcclxuICAgICAgICByZXN1bHQuYWRkRnJlcXVlbmN5UmFuZ2UodGhpcy5ib3VuZGFyeUlucHV0c1swXSwgdHJ1ZSk7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCB0aGlzLmJvdW5kYXJ5SW5wdXRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGdpID0gbmV3IEZyZXF1ZW5jeUdyb3VwKCk7XHJcbiAgICAgICAgICAgIGdpLmFkZEZyZXF1ZW5jeVJhbmdlKHRoaXMuYm91bmRhcnlJbnB1dHNbaV0sIHRydWUpO1xyXG4gICAgICAgICAgICByZXN1bHQgPSBGcmVxdWVuY3lHcm91cC5pbnRlcnNlY3Rpb24ocmVzdWx0LCBnaSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuYm91bmRhcnlSZXN1bHQgPSByZXN1bHQ7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJCb3VuZGFyeVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGJvdW5kYXJ5UmVzdWx0VG9JbnB1dCgpIHtcclxuICAgICAgICBpZiAodGhpcy5ib3VuZGFyeVJlc3VsdCkge1xyXG4gICAgICAgICAgICB0aGlzLmJvdW5kYXJ5SW5wdXRzLnB1c2goLi4udGhpcy5ib3VuZGFyeVJlc3VsdC5nZXRCb3VuZGFyaWVzKCkpO1xyXG4gICAgICAgICAgICB0aGlzLmJvdW5kYXJ5UmVzdWx0ID0gbnVsbDtcclxuICAgICAgICAgICAgdGhpcy5hdXRvRml0Qm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcmVuZGVyQm91bmRhcnlWaWV3KGFuaW1UPzogbnVtYmVyKSB7XHJcbiAgICAgICAgY29uc3QgaW5wdXRzQ2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdW5kYXJ5LWlucHV0cy1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcclxuICAgICAgICBjb25zdCByZXN1bHRDYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm91bmRhcnktcmVzdWx0LWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xyXG4gICAgICAgIGNvbnN0IG51bWVyaWNSZXN1bHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm91bmRhcnktbnVtZXJpYy1yZXN1bHQnKTtcclxuXHJcbiAgICAgICAgY29uc3QgaW5wdXRzQ3R4ID0gaW5wdXRzQ2FudmFzLmdldENvbnRleHQoJzJkJyk7XHJcbiAgICAgICAgY29uc3QgcmVzdWx0Q3R4ID0gcmVzdWx0Q2FudmFzLmdldENvbnRleHQoJzJkJyk7XHJcblxyXG4gICAgICAgIGlmICghaW5wdXRzQ3R4IHx8ICFyZXN1bHRDdHggfHwgIW51bWVyaWNSZXN1bHQpIHJldHVybjtcclxuXHJcbiAgICAgICAgLy8gRHluYW1pY2FsbHkgYWRqdXN0IGNhbnZhcyBoZWlnaHRzXHJcbiAgICAgICAgY29uc3Qgcm93SGVpZ2h0ID0gNDA7XHJcbiAgICAgICAgY29uc3QgcGFkZGluZyA9IDUwO1xyXG4gICAgICAgIGNvbnN0IGdob3N0Um93ID0gdGhpcy5ib3VuZGFyeUdob3N0ICE9PSBudWxsID8gMSA6IDA7XHJcbiAgICAgICAgY29uc3QgcmVxdWlyZWRJbnB1dHNIZWlnaHQgPSBwYWRkaW5nICogMiArIE1hdGgubWF4KDEsIHRoaXMuYm91bmRhcnlJbnB1dHMubGVuZ3RoICsgZ2hvc3RSb3cpICogcm93SGVpZ2h0O1xyXG4gICAgICAgIGlmIChpbnB1dHNDYW52YXMuaGVpZ2h0ICE9PSByZXF1aXJlZElucHV0c0hlaWdodCkge1xyXG4gICAgICAgICAgICBpbnB1dHNDYW52YXMuaGVpZ2h0ID0gcmVxdWlyZWRJbnB1dHNIZWlnaHQ7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGNvbnN0IHJlc3VsdEJvdW5kYXJpZXMgPSB0aGlzLmJvdW5kYXJ5UmVzdWx0ID8gdGhpcy5ib3VuZGFyeVJlc3VsdC5nZXRCb3VuZGFyaWVzKCkgOiBbXTtcclxuICAgICAgICBjb25zdCByZXF1aXJlZFJlc3VsdEhlaWdodCA9IHBhZGRpbmcgKiAyICsgTWF0aC5tYXgoMSwgcmVzdWx0Qm91bmRhcmllcy5sZW5ndGgpICogcm93SGVpZ2h0O1xyXG4gICAgICAgIGlmIChyZXN1bHRDYW52YXMuaGVpZ2h0ICE9PSByZXF1aXJlZFJlc3VsdEhlaWdodCkge1xyXG4gICAgICAgICAgICByZXN1bHRDYW52YXMuaGVpZ2h0ID0gcmVxdWlyZWRSZXN1bHRIZWlnaHQ7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpbnB1dHNDdHguY2xlYXJSZWN0KDAsIDAsIGlucHV0c0NhbnZhcy53aWR0aCwgaW5wdXRzQ2FudmFzLmhlaWdodCk7XHJcbiAgICAgICAgcmVzdWx0Q3R4LmNsZWFyUmVjdCgwLCAwLCByZXN1bHRDYW52YXMud2lkdGgsIHJlc3VsdENhbnZhcy5oZWlnaHQpO1xyXG5cclxuICAgICAgICBjb25zdCBhbGxCb3VuZGFyaWVzID0gWy4uLnRoaXMuYm91bmRhcnlJbnB1dHMsIC4uLnJlc3VsdEJvdW5kYXJpZXNdO1xyXG4gICAgICAgIGlmIChhbGxCb3VuZGFyaWVzLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICAgICAgICBudW1lcmljUmVzdWx0LnRleHRDb250ZW50ID0gJ0lucHV0czogTm9uZSc7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHZpZXdNaW4gPSB0aGlzLmJvdW5kYXJ5Vmlldy5taW47XHJcbiAgICAgICAgY29uc3Qgdmlld01heCA9IHRoaXMuYm91bmRhcnlWaWV3Lm1heDtcclxuXHJcbiAgICAgICAgLy8gRHJhdyBpbnB1dHNcclxuICAgICAgICB0aGlzLmRyYXdHcmlkKGlucHV0c0N0eCwgdmlld01pbiwgdmlld01heCk7XHJcbiAgICAgICAgdGhpcy5kcmF3Qm91bmRhcmllcyhpbnB1dHNDdHgsIHRoaXMuYm91bmRhcnlJbnB1dHMsIHZpZXdNaW4sIHZpZXdNYXgsICcjNGE5MGUyJywgdGhpcy5ib3VuZGFyeUdob3N0ID8/IHVuZGVmaW5lZCk7XHJcbiAgICAgICAgaWYgKGFuaW1UICE9PSB1bmRlZmluZWQpIHRoaXMuZHJhd01lcmdlT3ZlcmxheShpbnB1dHNDdHgsIHZpZXdNaW4sIHZpZXdNYXgsIGFuaW1UKTtcclxuXHJcbiAgICAgICAgLy8gRHJhdyByZXN1bHQgKHNhbWUgc2NhbGUgYXMgaW5wdXRzKVxyXG4gICAgICAgIGlmICh0aGlzLmJvdW5kYXJ5UmVzdWx0KSB7XHJcbiAgICAgICAgICAgIHRoaXMuZHJhd0dyaWQocmVzdWx0Q3R4LCB2aWV3TWluLCB2aWV3TWF4KTtcclxuICAgICAgICAgICAgdGhpcy5kcmF3Qm91bmRhcmllcyhyZXN1bHRDdHgsIHJlc3VsdEJvdW5kYXJpZXMsIHZpZXdNaW4sIHZpZXdNYXgsICcjMmVjYzcxJyk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBSZW5kZXIgTnVtZXJpYyBSZXN1bHRcclxuICAgICAgICBsZXQgY29udGVudCA9IGBJbnB1dHM6XFxuJHt0aGlzLmJvdW5kYXJ5SW5wdXRzLm1hcChiID0+IGIudG9TdHJpbmcoKSkuam9pbignXFxuJyl9YDtcclxuICAgICAgICBpZiAodGhpcy5ib3VuZGFyeVJlc3VsdCkge1xyXG4gICAgICAgICAgICBjb250ZW50ICs9IGBcXG5cXG5SZXN1bHQ6ICR7dGhpcy5ib3VuZGFyeVJlc3VsdC50b1N0cmluZygpfWA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIG51bWVyaWNSZXN1bHQuaW5uZXJUZXh0ID0gY29udGVudDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGRyYXdHcmlkKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCB2aWV3TWluOiBudW1iZXIsIHZpZXdNYXg6IG51bWJlcikge1xyXG4gICAgICAgIGNvbnN0IHBhZGRpbmcgPSA1MDtcclxuICAgICAgICBjb25zdCBjYW52YXNXaWR0aCA9IGN0eC5jYW52YXMud2lkdGggLSAyICogcGFkZGluZztcclxuICAgICAgICBjb25zdCBzcGFuID0gdmlld01heCAtIHZpZXdNaW47XHJcbiAgICAgICAgaWYgKHNwYW4gPD0gMCkgcmV0dXJuO1xyXG5cclxuICAgICAgICBjb25zdCBzY2FsZSA9IGNhbnZhc1dpZHRoIC8gc3BhbjtcclxuXHJcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xyXG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMzMzJzsgLy8gR3JpZCBsaW5lIGNvbG9yXHJcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDAuNTtcclxuXHJcbiAgICAgICAgLy8gRGV0ZXJtaW5lIGEgcmVhc29uYWJsZSBudW1iZXIgb2YgZ3JpZCBsaW5lc1xyXG4gICAgICAgIGNvbnN0IGdyaWRDb3VudCA9IDEwO1xyXG4gICAgICAgIGNvbnN0IGludGVydmFsID0gTWF0aC5jZWlsKHNwYW4gLyBncmlkQ291bnQpO1xyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSBncmlkQ291bnQ7IGkrKykge1xyXG4gICAgICAgICAgICBjb25zdCB2YWwgPSB2aWV3TWluICsgKGkgKiBpbnRlcnZhbCk7XHJcbiAgICAgICAgICAgIGNvbnN0IHggPSBwYWRkaW5nICsgKHZhbCAtIHZpZXdNaW4pICogc2NhbGU7XHJcblxyXG4gICAgICAgICAgICAvLyBWZXJ0aWNhbCBsaW5lc1xyXG4gICAgICAgICAgICBjdHgubW92ZVRvKHgsIDApO1xyXG4gICAgICAgICAgICBjdHgubGluZVRvKHgsIGN0eC5jYW52YXMuaGVpZ2h0KTtcclxuXHJcbiAgICAgICAgICAgIC8vIEdyaWQgbGFiZWxzXHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzg4OCc7XHJcbiAgICAgICAgICAgIGN0eC5maWxsVGV4dCh2YWwudG9GaXhlZCgwKSwgeCAtIDEwLCAxNSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjdHguc3Ryb2tlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBkcmF3Qm91bmRhcmllcyhjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgYm91bmRhcmllczogQ29udGlndW91c1JhbmdlW10sIHZpZXdNaW46IG51bWJlciwgdmlld01heDogbnVtYmVyLCBjb2xvcjogc3RyaW5nLCBnaG9zdD86IHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0pIHtcclxuICAgICAgICBjb25zdCBwYWRkaW5nID0gNTA7XHJcbiAgICAgICAgY29uc3Qgcm93SGVpZ2h0ID0gNDA7XHJcbiAgICAgICAgY29uc3QgY2FudmFzV2lkdGggPSBjdHguY2FudmFzLndpZHRoIC0gMiAqIHBhZGRpbmc7XHJcbiAgICAgICAgY29uc3Qgc3BhbiA9IHZpZXdNYXggLSB2aWV3TWluO1xyXG4gICAgICAgIGNvbnN0IHNjYWxlID0gc3BhbiA+IDAgPyBjYW52YXNXaWR0aCAvIHNwYW4gOiAxO1xyXG5cclxuICAgICAgICBjb25zdCB0b3RhbFJvd3MgPSBib3VuZGFyaWVzLmxlbmd0aCArIChnaG9zdCAhPT0gdW5kZWZpbmVkID8gMSA6IDApO1xyXG5cclxuICAgICAgICAvLyBEcmF3IHRoaW4gc2VwYXJhdG9yIGxpbmVzIGJldHdlZW4gcm93c1xyXG4gICAgICAgIGlmICh0b3RhbFJvd3MgPiAxKSB7XHJcbiAgICAgICAgICAgIGN0eC5zYXZlKCk7XHJcbiAgICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE2MCwgMTYwLCAxNjAsIDAuMyknO1xyXG4gICAgICAgICAgICBjdHgubGluZVdpZHRoID0gMC41O1xyXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRvdGFsUm93cyAtIDE7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc2VwWSA9IHBhZGRpbmcgKyAoaSArIDAuNSkgKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XHJcbiAgICAgICAgICAgICAgICBjdHgubW92ZVRvKDAsIHNlcFkpO1xyXG4gICAgICAgICAgICAgICAgY3R4LmxpbmVUbyhjdHguY2FudmFzLndpZHRoLCBzZXBZKTtcclxuICAgICAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY3R4LmZvbnQgPSAnMTJweCBzYW5zLXNlcmlmJztcclxuICAgICAgICBjdHgubGluZVdpZHRoID0gMjtcclxuXHJcbiAgICAgICAgYm91bmRhcmllcy5mb3JFYWNoKChib3VuZGFyeSwgaW5kZXgpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyBpbmRleCAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgY29uc3Qgc3RhcnRYID0gcGFkZGluZyArIChib3VuZGFyeS5taW4oKSAtIHZpZXdNaW4pICogc2NhbGU7XHJcbiAgICAgICAgICAgIGNvbnN0IGVuZFggPSBwYWRkaW5nICsgKGJvdW5kYXJ5Lm1heCgpIC0gdmlld01pbikgKiBzY2FsZTtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBpbmRleCA9PT0gdGhpcy5zZWxlY3RlZEJvdW5kYXJ5SW5kZXg7XHJcbiAgICAgICAgICAgIGNvbnN0IGhhbmRsZUNvbG9yID0gaXNTZWxlY3RlZCA/ICcjZmY0NzU3JyA6ICcjZjM5YzEyJztcclxuICAgICAgICAgICAgY29uc3QgbGluZUNvbG9yID0gaXNTZWxlY3RlZCA/ICcjZmY2YjgxJyA6IGNvbG9yO1xyXG5cclxuICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gbGluZUNvbG9yO1xyXG5cclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xyXG4gICAgICAgICAgICBjdHgubW92ZVRvKHN0YXJ0WCwgeSk7XHJcbiAgICAgICAgICAgIGN0eC5saW5lVG8oZW5kWCwgeSk7XHJcbiAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcclxuXHJcbiAgICAgICAgICAgIC8vIERyYXcgaGFuZGxlcyBzZXBhcmF0ZWx5IHNvIHRoZXkgcmVuZGVyIGNvcnJlY3RseVxyXG4gICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gaGFuZGxlQ29sb3I7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcclxuICAgICAgICAgICAgY3R4LmFyYyhzdGFydFgsIHksIDgsIDAsIDIgKiBNYXRoLlBJKTtcclxuICAgICAgICAgICAgY3R4LmZpbGwoKTtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xyXG4gICAgICAgICAgICBjdHguYXJjKGVuZFgsIHksIDgsIDAsIDIgKiBNYXRoLlBJKTtcclxuICAgICAgICAgICAgY3R4LmZpbGwoKTtcclxuXHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2U4ZThlOCc7XHJcbiAgICAgICAgICAgIGN0eC5maWxsVGV4dChgWyR7Ym91bmRhcnkubWluKCl9LCAke2JvdW5kYXJ5Lm1heCgpfV1gLCBzdGFydFgsIHkgLSAxMik7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIC8vIERyYXcgZ2hvc3QgKGRyYWctY3JlYXRlIHByZXZpZXcpIG9uIHRoZSBuZXh0IGVtcHR5IHJvd1xyXG4gICAgICAgIGlmIChnaG9zdCAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHkgPSBwYWRkaW5nICsgYm91bmRhcmllcy5sZW5ndGggKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0YXJ0WCA9IHBhZGRpbmcgKyAoZ2hvc3QubWluIC0gdmlld01pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgY29uc3QgZW5kWCA9IHBhZGRpbmcgKyAoZ2hvc3QubWF4IC0gdmlld01pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgY3R4LnNhdmUoKTtcclxuICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNhMGQ4ZmYnO1xyXG4gICAgICAgICAgICBjdHgubGluZVdpZHRoID0gMjtcclxuICAgICAgICAgICAgY3R4LnNldExpbmVEYXNoKFs2LCAzXSk7XHJcbiAgICAgICAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IDAuNzU7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcclxuICAgICAgICAgICAgY3R4Lm1vdmVUbyhzdGFydFgsIHkpO1xyXG4gICAgICAgICAgICBjdHgubGluZVRvKGVuZFgsIHkpO1xyXG4gICAgICAgICAgICBjdHguc3Ryb2tlKCk7XHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2EwZDhmZic7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTsgY3R4LmFyYyhzdGFydFgsIHksIDcsIDAsIDIgKiBNYXRoLlBJKTsgY3R4LmZpbGwoKTtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHguYXJjKGVuZFgsIHksIDcsIDAsIDIgKiBNYXRoLlBJKTsgY3R4LmZpbGwoKTtcclxuICAgICAgICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYTBkOGZmJztcclxuICAgICAgICAgICAgY3R4LmZvbnQgPSAnMTJweCBzYW5zLXNlcmlmJztcclxuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KGBbJHtnaG9zdC5taW59LCAke2dob3N0Lm1heH1dYCwgc3RhcnRYLCB5IC0gMTIpO1xyXG4gICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLz09PT09PT09PT09PT09PT09PT09PT09PT0gUkFOR0UgQ0FMQ1VMQVRPUiA9PT09PT09PT09PT09PT09PT09PT09PT09Ly9cclxuICAgIHByaXZhdGUgc2V0dXBSYW5nZUNhbGN1bGF0b3IoKSB7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FkZC1yYW5nZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMuYWRkUmFuZ2UuYmluZCh0aGlzKSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NsZWFyLXJhbmdlcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMuY2xlYXJSYW5nZXMuYmluZCh0aGlzKSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlbGV0ZS1zZWxlY3RlZC1yYW5nZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRoaXMuZGVsZXRlU2VsZWN0ZWRSYW5nZS5iaW5kKHRoaXMpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2UtdW5pb24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLnBlcmZvcm1SYW5nZVVuaW9uLmJpbmQodGhpcykpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYW5nZS1pbnRlcnNlY3Rpb24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLnBlcmZvcm1SYW5nZUludGVyc2VjdGlvbi5iaW5kKHRoaXMpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2Utc3VidHJhY3QnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLnBlcmZvcm1SYW5nZVN1YnRyYWN0aW9uLmJpbmQodGhpcykpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXN1bHQtdG8taW5wdXQtcmFuZ2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLnJhbmdlUmVzdWx0VG9JbnB1dC5iaW5kKHRoaXMpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2Utem9vbS1pbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuem9vbVJhbmdlKDAuOCkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYW5nZS16b29tLW91dCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuem9vbVJhbmdlKDEuMjUpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2Utem9vbS1maXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7IHRoaXMuYXV0b0ZpdFJhbmdlVmlldygpOyB0aGlzLnJlbmRlclJhbmdlVmlldygpOyB9KTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXV0by1tZXJnZS1yYW5nZScpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoZSkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQpIHRoaXMudHJpZ2dlclJhbmdlTWVyZ2UoKTtcclxuICAgICAgICB9KTtcclxuICAgICAgICB0aGlzLnNldHVwUmFuZ2VDYW52YXNFdmVudHMoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHNldHVwUmFuZ2VDYW52YXNFdmVudHMoKSB7XHJcbiAgICAgICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JhbmdlLWlucHV0cy1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcclxuICAgICAgICBpZiAoIWNhbnZhcykgcmV0dXJuO1xyXG5cclxuICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignbW91c2Vkb3duJywgdGhpcy5vblJhbmdlTW91c2VEb3duLmJpbmQodGhpcykpO1xyXG4gICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdtb3VzZW1vdmUnLCB0aGlzLm9uUmFuZ2VNb3VzZU1vdmUuYmluZCh0aGlzKSk7XHJcbiAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCB0aGlzLm9uUmFuZ2VNb3VzZVVwLmJpbmQodGhpcykpO1xyXG4gICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWxlYXZlJywgdGhpcy5vblJhbmdlTW91c2VMZWF2ZS5iaW5kKHRoaXMpKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uUmFuZ2VNb3VzZURvd24oZTogTW91c2VFdmVudCkge1xyXG4gICAgICAgIGNvbnN0IGNhbnZhcyA9IGUudGFyZ2V0IGFzIEhUTUxDYW52YXNFbGVtZW50O1xyXG4gICAgICAgIGNvbnN0IHJlY3QgPSBjYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XHJcbiAgICAgICAgY29uc3Qgc2NhbGVYID0gY2FudmFzLndpZHRoIC8gcmVjdC53aWR0aDtcclxuICAgICAgICBjb25zdCBzY2FsZVkgPSBjYW52YXMuaGVpZ2h0IC8gcmVjdC5oZWlnaHQ7XHJcbiAgICAgICAgY29uc3QgbW91c2VYID0gKGUuY2xpZW50WCAtIHJlY3QubGVmdCkgKiBzY2FsZVg7XHJcbiAgICAgICAgY29uc3QgbW91c2VZID0gKGUuY2xpZW50WSAtIHJlY3QudG9wKSAqIHNjYWxlWTtcclxuXHJcbiAgICAgICAgY29uc3QgeyBzY2FsZSwgdmlld01pbiwgcGFkZGluZywgcm93SGVpZ2h0IH0gPSB0aGlzLmdldENhbnZhc01ldHJpY3MoKTtcclxuXHJcbiAgICAgICAgY29uc3QgZ2V0U3RlcCA9ICgpOiBudW1iZXIgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBzID0gcGFyc2VJbnQoKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYW5nZS1zdGVwJykgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUsIDEwKTtcclxuICAgICAgICAgICAgcmV0dXJuICghaXNOYU4ocykgJiYgcyA+IDApID8gcyA6IDE7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgLy8g4pSA4pSAIEN0cmwrU2hpZnQrQ2xpY2s6IGNyZWF0ZSBhIHNpbmdsZS1wb2ludCByYW5nZSDilIDilIBcclxuICAgICAgICBpZiAoZS5jdHJsS2V5ICYmIGUuc2hpZnRLZXkpIHtcclxuICAgICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICAgICAgICBjb25zdCBzdGVwID0gZ2V0U3RlcCgpO1xyXG4gICAgICAgICAgICBjb25zdCByYXdWYWwgPSB2aWV3TWluICsgKG1vdXNlWCAtIHBhZGRpbmcpIC8gc2NhbGU7XHJcbiAgICAgICAgICAgIGNvbnN0IHZhbCA9IE1hdGgucm91bmQocmF3VmFsIC8gc3RlcCkgKiBzdGVwO1xyXG4gICAgICAgICAgICBjb25zdCBhdXRvTWVyZ2UgPSAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2F1dG8tbWVyZ2UtcmFuZ2UnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5jaGVja2VkO1xyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmFuZ2UgPSBuZXcgRGlzY3JldGVSYW5nZSh2YWwsIHZhbCwgc3RlcCk7XHJcbiAgICAgICAgICAgICAgICBpZiAoYXV0b01lcmdlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IHRoaXMucmFuZ2VJbnB1dHMubWFwKHIgPT4gKHsgbWluOiByLmZpcnN0KCksIG1heDogci5sYXN0KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG92ZXJsYXBzID0gdGhpcy5jb21wdXRlT3ZlcmxhcHMocHJlU2VncywgdmFsLCB2YWwpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGRpc2pvaW50ID0gbmV3IERpc2pvaW50ZWREaXNjcmV0ZVJhbmdlKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgZm9yIChjb25zdCByIG9mIHRoaXMucmFuZ2VJbnB1dHMpIGRpc2pvaW50LmFkZFN1YlJhbmdlKHIpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG1lcmdlZCA9IGRpc2pvaW50LmFkZFN1YlJhbmdlKHJhbmdlLCB0cnVlKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoIW1lcmdlZCkgeyBhbGVydCgnSW5jb21wYXRpYmxlIHN0ZXAuIENhbm5vdCBhdXRvLW1lcmdlLicpOyByZXR1cm47IH1cclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJhbmdlSW5wdXRzID0gZGlzam9pbnQuZ2V0U3ViUmFuZ2VMaXN0KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcG9zdFNlZ3MgPSB0aGlzLnJhbmdlSW5wdXRzLm1hcChyID0+ICh7IG1pbjogci5maXJzdCgpLCBtYXg6IHIubGFzdCgpIH0pKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXRSYW5nZVZpZXcoKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChvdmVybGFwcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc3RhcnRNZXJnZUFuaW1hdGlvbigncmFuZ2UnLCBwcmVTZWdzLCBwb3N0U2Vncywgb3ZlcmxhcHMpO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yYW5nZUlucHV0cy5wdXNoKHJhbmdlKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXRSYW5nZVZpZXcoKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9IGNhdGNoIHsgLyogaWdub3JlICovIH1cclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8g4pSA4pSAIEN0cmwrRHJhZzogc3RhcnQgZHJhd2luZyBhIG5ldyByYW5nZSDilIDilIBcclxuICAgICAgICBpZiAoZS5jdHJsS2V5KSB7XHJcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgICAgICAgY29uc3Qgc3RlcCA9IGdldFN0ZXAoKTtcclxuICAgICAgICAgICAgY29uc3QgcmF3VmFsID0gdmlld01pbiArIChtb3VzZVggLSBwYWRkaW5nKSAvIHNjYWxlO1xyXG4gICAgICAgICAgICBjb25zdCB2YWwgPSBNYXRoLnJvdW5kKHJhd1ZhbCAvIHN0ZXApICogc3RlcDtcclxuICAgICAgICAgICAgdGhpcy5pc0RyYXdpbmcgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmRyYXdTdGFydFZhbHVlID0gdmFsO1xyXG4gICAgICAgICAgICB0aGlzLnJhbmdlR2hvc3QgPSB7IG1pbjogdmFsLCBtYXg6IHZhbCB9O1xyXG4gICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2Nyb3NzaGFpcic7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyUmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLnZhbHVlRmxvYXQpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHZhbC50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUudG9wID0gYCR7ZS5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvLyDilIDilIAgRG9jdW1lbnQtbGV2ZWwgdHJhY2tpbmc6IGNvbnRpbnVlcyBwYXN0IGNhbnZhcyBlZGdlIOKUgOKUgFxyXG4gICAgICAgICAgICBjb25zdCByYyA9IGNhbnZhcztcclxuICAgICAgICAgICAgdGhpcy5fcmFuZ2VEcmF3TW92ZSA9IChldjogTW91c2VFdmVudCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLmlzRHJhd2luZyB8fCB0aGlzLmRyYXdTdGFydFZhbHVlID09PSBudWxsKSByZXR1cm47XHJcbiAgICAgICAgICAgICAgICBjb25zdCByID0gcmMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBzeCA9IHJjLndpZHRoIC8gci53aWR0aDtcclxuICAgICAgICAgICAgICAgIGNvbnN0IG14ID0gKGV2LmNsaWVudFggLSByLmxlZnQpICogc3g7IC8vIGFsbG93ZWQgdG8gYmUgPCAwIG9yID4gcmMud2lkdGhcclxuICAgICAgICAgICAgICAgIGNvbnN0IHsgc2NhbGU6IHNjLCB2aWV3TWluOiB2bSwgcGFkZGluZzogcGQgfSA9IHRoaXMuZ2V0Q2FudmFzTWV0cmljcygpO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmF3ID0gdm0gKyAobXggLSBwZCkgLyBzYztcclxuICAgICAgICAgICAgICAgIGNvbnN0IHN0ID0gZ2V0U3RlcCgpO1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc25hcHBlZCA9IE1hdGgucm91bmQocmF3IC8gc3QpICogc3Q7XHJcbiAgICAgICAgICAgICAgICAvLyBTYW1lIHZpZXctZXhwYW5zaW9uIGxvZ2ljIGFzIGhhbmRsZSBkcmFnZ2luZ1xyXG4gICAgICAgICAgICAgICAgaWYgKHNuYXBwZWQgPCB0aGlzLnJhbmdlVmlldy5taW4gfHwgc25hcHBlZCA+IHRoaXMucmFuZ2VWaWV3Lm1heCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG1hcmdpbiA9IE1hdGgubWF4KCh0aGlzLnJhbmdlVmlldy5tYXggLSB0aGlzLnJhbmdlVmlldy5taW4pICogMC4xLCBzdCk7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yYW5nZVZpZXcgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG1pbjogTWF0aC5taW4odGhpcy5yYW5nZVZpZXcubWluLCBzbmFwcGVkIC0gbWFyZ2luKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgbWF4OiBNYXRoLm1heCh0aGlzLnJhbmdlVmlldy5tYXgsIHNuYXBwZWQgKyBtYXJnaW4pLFxyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBjb25zdCBsbyA9IE1hdGgubWluKHRoaXMuZHJhd1N0YXJ0VmFsdWUsIHNuYXBwZWQpO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgaGkgPSBNYXRoLm1heCh0aGlzLmRyYXdTdGFydFZhbHVlLCBzbmFwcGVkKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucmFuZ2VHaG9zdCA9IHsgbWluOiBsbywgbWF4OiBoaSB9O1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLnZhbHVlRmxvYXQpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQudGV4dENvbnRlbnQgPSBzbmFwcGVkLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtldi5jbGllbnRYICsgMTZ9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtldi5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgdGhpcy5fcmFuZ2VEcmF3VXAgPSAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZW1vdmUnLCB0aGlzLl9yYW5nZURyYXdNb3ZlISk7XHJcbiAgICAgICAgICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgdGhpcy5fcmFuZ2VEcmF3VXAhKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuX3JhbmdlRHJhd01vdmUgPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fcmFuZ2VEcmF3VXAgPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMudmFsdWVGbG9hdCkgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5pc0RyYXdpbmcgJiYgdGhpcy5yYW5nZUdob3N0ICE9PSBudWxsKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeyBtaW4sIG1heCB9ID0gdGhpcy5yYW5nZUdob3N0O1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHN0ID0gZ2V0U3RlcCgpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGF1dG9NZXJnZSA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXV0by1tZXJnZS1yYW5nZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQ7XHJcbiAgICAgICAgICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmFuZ2UgPSBuZXcgRGlzY3JldGVSYW5nZShtaW4sIG1heCwgc3QpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoYXV0b01lcmdlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwcmVTZWdzID0gdGhpcy5yYW5nZUlucHV0cy5tYXAociA9PiAoeyBtaW46IHIuZmlyc3QoKSwgbWF4OiByLmxhc3QoKSB9KSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBvdmVybGFwcyA9IHRoaXMuY29tcHV0ZU92ZXJsYXBzKHByZVNlZ3MsIG1pbiwgbWF4KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGRpc2pvaW50ID0gbmV3IERpc2pvaW50ZWREaXNjcmV0ZVJhbmdlKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yYW5nZUlucHV0cykgZGlzam9pbnQuYWRkU3ViUmFuZ2Uocik7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBtZXJnZWQgPSBkaXNqb2ludC5hZGRTdWJSYW5nZShyYW5nZSwgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIW1lcmdlZCkgeyBhbGVydCgnSW5jb21wYXRpYmxlIHN0ZXAuIENhbm5vdCBhdXRvLW1lcmdlLicpOyB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJhbmdlSW5wdXRzID0gZGlzam9pbnQuZ2V0U3ViUmFuZ2VMaXN0KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcG9zdFNlZ3MgPSB0aGlzLnJhbmdlSW5wdXRzLm1hcChyID0+ICh7IG1pbjogci5maXJzdCgpLCBtYXg6IHIubGFzdCgpIH0pKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob3ZlcmxhcHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0TWVyZ2VBbmltYXRpb24oJ3JhbmdlJywgcHJlU2VncywgcG9zdFNlZ3MsIG92ZXJsYXBzKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJhbmdlSW5wdXRzLnB1c2gocmFuZ2UpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgfSBjYXRjaCB7IC8qIGlnbm9yZSBkZWdlbmVyYXRlICovIH1cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHRoaXMuaXNEcmF3aW5nID0gZmFsc2U7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRyYXdTdGFydFZhbHVlID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIHRoaXMucmFuZ2VHaG9zdCA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICByYy5zdHlsZS5jdXJzb3IgPSAnZGVmYXVsdCc7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZW1vdmUnLCB0aGlzLl9yYW5nZURyYXdNb3ZlKTtcclxuICAgICAgICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIHRoaXMuX3JhbmdlRHJhd1VwKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnJhbmdlSW5wdXRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHJhbmdlID0gdGhpcy5yYW5nZUlucHV0c1tpXTtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyBpICogcm93SGVpZ2h0O1xyXG4gICAgICAgICAgICBjb25zdCBzdGFydFggPSBwYWRkaW5nICsgKHJhbmdlLmZpcnN0KCkgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjb25zdCBlbmRYID0gcGFkZGluZyArIChyYW5nZS5sYXN0KCkgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG5cclxuICAgICAgICAgICAgaWYgKE1hdGguYWJzKG1vdXNlWSAtIHkpIDwgMTUpIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IGhhbmRsZUhpdCA9IE1hdGguYWJzKG1vdXNlWCAtIHN0YXJ0WCkgPCAxMCB8fCBNYXRoLmFicyhtb3VzZVggLSBlbmRYKSA8IDEwO1xyXG4gICAgICAgICAgICAgICAgaWYgKGhhbmRsZUhpdCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5kcmFnZ2VkSW5kZXggPSBpO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ2dlZEhhbmRsZSA9IE1hdGguYWJzKG1vdXNlWCAtIHN0YXJ0WCkgPD0gTWF0aC5hYnMobW91c2VYIC0gZW5kWCkgPyAnbWluJyA6ICdtYXgnOyAvLyBwaWNrIGNsb3Nlc3QgaGFuZGxlXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zZWxlY3RlZFJhbmdlSW5kZXggPSBpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNhbnZhcy5zdHlsZS5jdXJzb3IgPSAnZXctcmVzaXplJztcclxuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy52YWx1ZUZsb2F0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC50ZXh0Q29udGVudCA9ICh0aGlzLmRyYWdnZWRIYW5kbGUgPT09ICdtaW4nID8gcmFuZ2UuZmlyc3QoKSA6IHJhbmdlLmxhc3QoKSkudG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtlLmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAobW91c2VYID49IHN0YXJ0WCAmJiBtb3VzZVggPD0gZW5kWCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2VsZWN0ZWRSYW5nZUluZGV4ID0gaTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLnNlbGVjdGVkUmFuZ2VJbmRleCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uUmFuZ2VNb3VzZU1vdmUoZTogTW91c2VFdmVudCkge1xyXG4gICAgICAgIGNvbnN0IGNhbnZhcyA9IGUudGFyZ2V0IGFzIEhUTUxDYW52YXNFbGVtZW50O1xyXG4gICAgICAgIGNvbnN0IHJlY3QgPSBjYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XHJcbiAgICAgICAgY29uc3Qgc2NhbGVYID0gY2FudmFzLndpZHRoIC8gcmVjdC53aWR0aDtcclxuICAgICAgICBjb25zdCBzY2FsZVkgPSBjYW52YXMuaGVpZ2h0IC8gcmVjdC5oZWlnaHQ7XHJcbiAgICAgICAgY29uc3QgbW91c2VYID0gKGUuY2xpZW50WCAtIHJlY3QubGVmdCkgKiBzY2FsZVg7XHJcbiAgICAgICAgY29uc3QgbW91c2VZID0gKGUuY2xpZW50WSAtIHJlY3QudG9wKSAqIHNjYWxlWTtcclxuXHJcbiAgICAgICAgY29uc3QgZ2V0U3RlcCA9ICgpOiBudW1iZXIgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBzID0gcGFyc2VJbnQoKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYW5nZS1zdGVwJykgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUsIDEwKTtcclxuICAgICAgICAgICAgcmV0dXJuICghaXNOYU4ocykgJiYgcyA+IDApID8gcyA6IDE7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgLy8g4pSA4pSAIERyYXcgbW9kZTogZG9jdW1lbnQgaGFuZGxlciB0cmFja3M7IGp1c3Qga2VlcCBjdXJzb3IgY29ycmVjdCDilIDilIBcclxuICAgICAgICBpZiAodGhpcy5pc0RyYXdpbmcpIHtcclxuICAgICAgICAgICAgY2FudmFzLnN0eWxlLmN1cnNvciA9ICdjcm9zc2hhaXInO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuaXNEcmFnZ2luZykge1xyXG4gICAgICAgICAgICBjb25zdCB7IHNjYWxlLCB2aWV3TWluLCBwYWRkaW5nLCByb3dIZWlnaHQgfSA9IHRoaXMuZ2V0Q2FudmFzTWV0cmljcygpO1xyXG5cclxuICAgICAgICAgICAgaWYgKGUuY3RybEtleSkge1xyXG4gICAgICAgICAgICAgICAgY2FudmFzLnN0eWxlLmN1cnNvciA9ICdjcm9zc2hhaXInO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBsZXQgaGFuZGxlSG92ZXIgPSBmYWxzZTtcclxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnJhbmdlSW5wdXRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCByYW5nZSA9IHRoaXMucmFuZ2VJbnB1dHNbaV07XHJcbiAgICAgICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIGkgKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBzdGFydFggPSBwYWRkaW5nICsgKHJhbmdlLmZpcnN0KCkgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZW5kWCA9IHBhZGRpbmcgKyAocmFuZ2UubGFzdCgpIC0gdmlld01pbikgKiBzY2FsZTtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoTWF0aC5hYnMobW91c2VZIC0geSkgPCAxNSkge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChNYXRoLmFicyhtb3VzZVggLSBzdGFydFgpIDwgMTAgfHwgTWF0aC5hYnMobW91c2VYIC0gZW5kWCkgPCAxMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBoYW5kbGVIb3ZlciA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gaGFuZGxlSG92ZXIgPyAncG9pbnRlcicgOiAnZGVmYXVsdCc7XHJcbiAgICAgICAgICAgIHJldHVybjsgLy8gRG9uJ3QgZG8gYW55dGhpbmcgZWxzZSBpZiBub3QgZHJhZ2dpbmdcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmRyYWdnZWRJbmRleCA9PT0gbnVsbCB8fCB0aGlzLmRyYWdnZWRIYW5kbGUgPT09IG51bGwpIHJldHVybjtcclxuXHJcbiAgICAgICAgY29uc3QgeyBzY2FsZSwgdmlld01pbiwgdmlld01heCwgcGFkZGluZyB9ID0gdGhpcy5nZXRDYW52YXNNZXRyaWNzKCk7XHJcbiAgICAgICAgY29uc3QgcmFuZ2UgPSB0aGlzLnJhbmdlSW5wdXRzW3RoaXMuZHJhZ2dlZEluZGV4XTtcclxuICAgICAgICBjb25zdCBzdGVwID0gcmFuZ2UuZ2V0U3RlcCgpO1xyXG5cclxuICAgICAgICAvLyBTbmFwIHRvIG5lYXJlc3Qgc3RlcCBtdWx0aXBsZTsgZXhwYW5kIHZpZXcgaWYgZHJhZ2dlZCBiZXlvbmQgY3VycmVudCBzY2FsZVxyXG4gICAgICAgIGNvbnN0IHJhd1ZhbHVlID0gdmlld01pbiArIChtb3VzZVggLSBwYWRkaW5nKSAvIHNjYWxlO1xyXG4gICAgICAgIGNvbnN0IHNuYXBwZWRWYWx1ZSA9IE1hdGgucm91bmQocmF3VmFsdWUgLyBzdGVwKSAqIHN0ZXA7XHJcblxyXG4gICAgICAgIGlmIChzbmFwcGVkVmFsdWUgPCB0aGlzLnJhbmdlVmlldy5taW4gfHwgc25hcHBlZFZhbHVlID4gdGhpcy5yYW5nZVZpZXcubWF4KSB7XHJcbiAgICAgICAgICAgIGNvbnN0IG1hcmdpbiA9IE1hdGgubWF4KCh0aGlzLnJhbmdlVmlldy5tYXggLSB0aGlzLnJhbmdlVmlldy5taW4pICogMC4xLCBzdGVwKTtcclxuICAgICAgICAgICAgdGhpcy5yYW5nZVZpZXcgPSB7XHJcbiAgICAgICAgICAgICAgICBtaW46IE1hdGgubWluKHRoaXMucmFuZ2VWaWV3Lm1pbiwgc25hcHBlZFZhbHVlIC0gbWFyZ2luKSxcclxuICAgICAgICAgICAgICAgIG1heDogTWF0aC5tYXgodGhpcy5yYW5nZVZpZXcubWF4LCBzbmFwcGVkVmFsdWUgKyBtYXJnaW4pLFxyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IHsgc3RhcnQsIHN0b3AgfSA9IHsgc3RhcnQ6IHJhbmdlLmZpcnN0KCksIHN0b3A6IHJhbmdlLmxhc3QoKSB9O1xyXG5cclxuICAgICAgICBpZiAodGhpcy5kcmFnZ2VkSGFuZGxlID09PSAnbWluJykge1xyXG4gICAgICAgICAgICBzdGFydCA9IE1hdGgubWluKHNuYXBwZWRWYWx1ZSwgc3RvcCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgc3RvcCA9IE1hdGgubWF4KHNuYXBwZWRWYWx1ZSwgc3RhcnQpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKChzdG9wIC0gc3RhcnQpICUgc3RlcCA9PT0gMCkge1xyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yYW5nZUlucHV0c1t0aGlzLmRyYWdnZWRJbmRleF0gPSBuZXcgRGlzY3JldGVSYW5nZShzdGFydCwgc3RvcCwgc3RlcCk7XHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy52YWx1ZUZsb2F0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnRleHRDb250ZW50ID0gc25hcHBlZFZhbHVlLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLnRvcCA9IGAke2UuY2xpZW50WSAtIDI0fXB4YDtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgICAgICAgICAgLy8gU2lsZW50bHkgZmFpbCBpZiByYW5nZSBpcyBpbnZhbGlkIGR1cmluZyBkcmFnXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBvblJhbmdlTW91c2VVcChlOiBNb3VzZUV2ZW50KSB7XHJcbiAgICAgICAgLy8gRHJhdyBmaW5hbGl6YXRpb24gaXMgb3duZWQgYnkgdGhlIGRvY3VtZW50IG1vdXNldXAgaGFuZGxlciByZWdpc3RlcmVkIGF0IGRyYXcgc3RhcnQuXHJcbiAgICAgICAgaWYgKHRoaXMuaXNEcmFnZ2luZykge1xyXG4gICAgICAgICAgICAoZS50YXJnZXQgYXMgSFRNTENhbnZhc0VsZW1lbnQpLnN0eWxlLmN1cnNvciA9ICdkZWZhdWx0JztcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XHJcbiAgICAgICAgdGhpcy5kcmFnZ2VkSW5kZXggPSBudWxsO1xyXG4gICAgICAgIHRoaXMuZHJhZ2dlZEhhbmRsZSA9IG51bGw7XHJcbiAgICAgICAgaWYgKHRoaXMudmFsdWVGbG9hdCkgdGhpcy52YWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzRHJhd2luZykgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uUmFuZ2VNb3VzZUxlYXZlKGU6IE1vdXNlRXZlbnQpIHtcclxuICAgICAgICAvLyBEbyBOT1QgY2FuY2VsIGRyYXdpbmcg4oCUIGRvY3VtZW50IGhhbmRsZXIgY29udGludWVzIHRyYWNraW5nIG91dHNpZGUgdGhlIGNhbnZhcy5cclxuICAgICAgICBpZiAodGhpcy5pc0RyYXdpbmcpIHJldHVybjtcclxuICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmRyYWdnZWRJbmRleCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5kcmFnZ2VkSGFuZGxlID0gbnVsbDtcclxuICAgICAgICBpZiAodGhpcy52YWx1ZUZsb2F0KSB0aGlzLnZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdub25lJztcclxuICAgICAgICAoZS50YXJnZXQgYXMgSFRNTENhbnZhc0VsZW1lbnQpLnN0eWxlLmN1cnNvciA9ICdkZWZhdWx0JztcclxuICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgZGVsZXRlU2VsZWN0ZWRSYW5nZSgpIHtcclxuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZFJhbmdlSW5kZXggIT09IG51bGwpIHtcclxuICAgICAgICAgICAgdGhpcy5yYW5nZUlucHV0cy5zcGxpY2UodGhpcy5zZWxlY3RlZFJhbmdlSW5kZXgsIDEpO1xyXG4gICAgICAgICAgICB0aGlzLnNlbGVjdGVkUmFuZ2VJbmRleCA9IG51bGw7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyUmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdHJpZ2dlclJhbmdlTWVyZ2UoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMucmFuZ2VJbnB1dHMubGVuZ3RoIDwgMikgcmV0dXJuO1xyXG4gICAgICAgIGNvbnN0IHByZVNlZ3MgPSB0aGlzLnJhbmdlSW5wdXRzLm1hcChyID0+ICh7IG1pbjogci5maXJzdCgpLCBtYXg6IHIubGFzdCgpIH0pKTtcclxuICAgICAgICBjb25zdCBkaXNqb2ludCA9IG5ldyBEaXNqb2ludGVkRGlzY3JldGVSYW5nZSgpO1xyXG4gICAgICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJhbmdlSW5wdXRzKSBkaXNqb2ludC5hZGRTdWJSYW5nZShyKTtcclxuICAgICAgICAvLyBUcnkgbWVyZ2luZyBlYWNoIHJhbmdlIGludG8gdGhlIGNvbGxlY3Rpb247IGluY29tcGF0aWJsZSBzdGVwcyBhcmUgc2tpcHBlZCBzaWxlbnRseVxyXG4gICAgICAgIGNvbnN0IG1lcmdlZCA9IG5ldyBEaXNqb2ludGVkRGlzY3JldGVSYW5nZSgpO1xyXG4gICAgICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJhbmdlSW5wdXRzKSBtZXJnZWQuYWRkU3ViUmFuZ2UociwgdHJ1ZSk7XHJcbiAgICAgICAgaWYgKG1lcmdlZC5nZXRTdWJSYW5nZUxpc3QoKS5sZW5ndGggPj0gdGhpcy5yYW5nZUlucHV0cy5sZW5ndGgpIHJldHVybjsgLy8gbm90aGluZyBtZXJnZWRcclxuICAgICAgICBjb25zdCBwb3N0U2VncyA9IG1lcmdlZC5nZXRTdWJSYW5nZUxpc3QoKS5tYXAociA9PiAoeyBtaW46IHIuZmlyc3QoKSwgbWF4OiByLmxhc3QoKSB9KSk7XHJcbiAgICAgICAgdGhpcy5yYW5nZUlucHV0cyA9IG1lcmdlZC5nZXRTdWJSYW5nZUxpc3QoKTtcclxuICAgICAgICB0aGlzLmF1dG9GaXRSYW5nZVZpZXcoKTtcclxuICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgIGNvbnN0IG92ZXJsYXBzID0gdGhpcy5jb21wdXRlT3ZlcmxhcHMocHJlU2VncywgcHJlU2Vnc1swXS5taW4sIHByZVNlZ3NbcHJlU2Vncy5sZW5ndGggLSAxXS5tYXgpO1xyXG4gICAgICAgIGlmIChvdmVybGFwcy5sZW5ndGggPiAwKSB0aGlzLnN0YXJ0TWVyZ2VBbmltYXRpb24oJ3JhbmdlJywgcHJlU2VncywgcG9zdFNlZ3MsIG92ZXJsYXBzKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGFkZFJhbmdlKCkge1xyXG4gICAgICAgIGNvbnN0IHN0YXJ0SW5wdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2Utc3RhcnQnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xyXG4gICAgICAgIGNvbnN0IHN0b3BJbnB1dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYW5nZS1zdG9wJykgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICBjb25zdCBzdGVwSW5wdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2Utc3RlcCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XHJcbiAgICAgICAgY29uc3QgYXV0b01lcmdlQ2hlY2tib3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXV0by1tZXJnZS1yYW5nZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQ7XHJcblxyXG4gICAgICAgIGNvbnN0IHN0YXJ0ID0gcGFyc2VJbnQoc3RhcnRJbnB1dC52YWx1ZSwgMTApO1xyXG4gICAgICAgIGNvbnN0IHN0b3AgPSBwYXJzZUludChzdG9wSW5wdXQudmFsdWUsIDEwKTtcclxuICAgICAgICBjb25zdCBzdGVwID0gcGFyc2VJbnQoc3RlcElucHV0LnZhbHVlLCAxMCk7XHJcbiAgICAgICAgY29uc3QgYXV0b01lcmdlID0gYXV0b01lcmdlQ2hlY2tib3guY2hlY2tlZDtcclxuXHJcbiAgICAgICAgaWYgKCFpc05hTihzdGFydCkgJiYgIWlzTmFOKHN0b3ApICYmICFpc05hTihzdGVwKSAmJiBzdGVwID4gMCkge1xyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmFuZ2UgPSBuZXcgRGlzY3JldGVSYW5nZShzdGFydCwgc3RvcCwgc3RlcCk7XHJcbiAgICAgICAgICAgICAgICBpZiAoYXV0b01lcmdlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IHRoaXMucmFuZ2VJbnB1dHMubWFwKHIgPT4gKHsgbWluOiByLmZpcnN0KCksIG1heDogci5sYXN0KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG92ZXJsYXBzID0gdGhpcy5jb21wdXRlT3ZlcmxhcHMocHJlU2Vncywgc3RhcnQsIHN0b3ApO1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGRpc2pvaW50ID0gbmV3IERpc2pvaW50ZWREaXNjcmV0ZVJhbmdlKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgZm9yIChjb25zdCByIG9mIHRoaXMucmFuZ2VJbnB1dHMpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZGlzam9pbnQuYWRkU3ViUmFuZ2Uocik7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG1lcmdlZCA9IGRpc2pvaW50LmFkZFN1YlJhbmdlKHJhbmdlLCB0cnVlKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoIW1lcmdlZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBhbGVydCgnUmFuZ2UgaXMgaW5jb21wYXRpYmxlIHdpdGggZXhpc3RpbmcgcmFuZ2VzIChtaXNhbGlnbmVkIHN0ZXApLiBDYW5ub3QgYXV0by1tZXJnZS4nKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJhbmdlSW5wdXRzID0gZGlzam9pbnQuZ2V0U3ViUmFuZ2VMaXN0KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgcG9zdFNlZ3MgPSB0aGlzLnJhbmdlSW5wdXRzLm1hcChyID0+ICh7IG1pbjogci5maXJzdCgpLCBtYXg6IHIubGFzdCgpIH0pKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXRSYW5nZVZpZXcoKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChvdmVybGFwcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc3RhcnRNZXJnZUFuaW1hdGlvbigncmFuZ2UnLCBwcmVTZWdzLCBwb3N0U2Vncywgb3ZlcmxhcHMpO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yYW5nZUlucHV0cy5wdXNoKHJhbmdlKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXRSYW5nZVZpZXcoKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgICAgICBhbGVydCgoZSBhcyBFcnJvcikubWVzc2FnZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBjbGVhclJhbmdlcygpIHtcclxuICAgICAgICB0aGlzLnJhbmdlSW5wdXRzID0gW107XHJcbiAgICAgICAgdGhpcy5yYW5nZVJlc3VsdCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5hdXRvRml0UmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHBlcmZvcm1SYW5nZVVuaW9uKCkge1xyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIHRoaXMucmFuZ2VSZXN1bHQgPSBEaXNqb2ludGVkRGlzY3JldGVSYW5nZS51bmlvbih0aGlzLnJhbmdlSW5wdXRzKTtcclxuICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgIGFsZXJ0KChlIGFzIEVycm9yKS5tZXNzYWdlKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLnJlbmRlclJhbmdlVmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcGVyZm9ybVJhbmdlSW50ZXJzZWN0aW9uKCkge1xyXG4gICAgICAgIGlmICh0aGlzLnJhbmdlSW5wdXRzLmxlbmd0aCA8IDIpIHtcclxuICAgICAgICAgICAgYWxlcnQoXCJJbnRlcnNlY3Rpb24gcmVxdWlyZXMgYXQgbGVhc3QgdHdvIGlucHV0IHJhbmdlcy5cIik7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIFRoaXMgaXMgYSBzaW1wbGlmaWVkIGludGVyc2VjdGlvbi4gQSBmdWxsIGltcGxlbWVudGF0aW9uIGlzIGNvbXBsZXguXHJcbiAgICAgICAgLy8gV2UnbGwgZmluZCB0aGUgaW50ZXJzZWN0aW9uIG9mIGFsbCByYW5nZXMgd2l0aCB0aGUgZmlyc3QuXHJcbiAgICAgICAgbGV0IGludGVyc2VjdGlvbiA9IHRoaXMucmFuZ2VJbnB1dHNbMF07XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCB0aGlzLnJhbmdlSW5wdXRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGludGVyc2VjdGlvbiA9IGludGVyc2VjdGlvbi5pbnRlcnNlY3Rpb24odGhpcy5yYW5nZUlucHV0c1tpXSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCByZXN1bHQgPSBuZXcgRGlzam9pbnRlZERpc2NyZXRlUmFuZ2UoKTtcclxuICAgICAgICBpZiAoIWludGVyc2VjdGlvbi5pc0VtcHR5KCkpIHtcclxuICAgICAgICAgICAgcmVzdWx0LmFkZFN1YlJhbmdlKGludGVyc2VjdGlvbik7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMucmFuZ2VSZXN1bHQgPSByZXN1bHQ7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHBlcmZvcm1SYW5nZVN1YnRyYWN0aW9uKCkge1xyXG4gICAgICAgIGlmICh0aGlzLnJhbmdlSW5wdXRzLmxlbmd0aCA8IDIpIHtcclxuICAgICAgICAgICAgYWxlcnQoXCJTdWJ0cmFjdGlvbiByZXF1aXJlcyBhdCBsZWFzdCB0d28gcmFuZ2VzIChtaW51ZW5kIGFuZCBzdWJ0cmFoZW5kKHMpKS5cIik7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IG1pbnVlbmQgPSBuZXcgRGlzam9pbnRlZERpc2NyZXRlUmFuZ2UodGhpcy5yYW5nZUlucHV0c1swXSk7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCB0aGlzLnJhbmdlSW5wdXRzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIG1pbnVlbmQuc3VidHJhY3RSYW5nZSh0aGlzLnJhbmdlSW5wdXRzW2ldKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMucmFuZ2VSZXN1bHQgPSBtaW51ZW5kO1xyXG4gICAgICAgIHRoaXMucmVuZGVyUmFuZ2VWaWV3KCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSByYW5nZVJlc3VsdFRvSW5wdXQoKSB7XHJcbiAgICAgICAgaWYgKHRoaXMucmFuZ2VSZXN1bHQpIHtcclxuICAgICAgICAgICAgdGhpcy5yYW5nZUlucHV0cy5wdXNoKC4uLnRoaXMucmFuZ2VSZXN1bHQuZ2V0U3ViUmFuZ2VMaXN0KCkpO1xyXG4gICAgICAgICAgICB0aGlzLnJhbmdlUmVzdWx0ID0gbnVsbDtcclxuICAgICAgICAgICAgdGhpcy5hdXRvRml0UmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyUmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcmVuZGVyUmFuZ2VWaWV3KGFuaW1UPzogbnVtYmVyKSB7XHJcbiAgICAgICAgY29uc3QgaW5wdXRzQ2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JhbmdlLWlucHV0cy1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcclxuICAgICAgICBjb25zdCByZXN1bHRDYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2UtcmVzdWx0LWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xyXG4gICAgICAgIGNvbnN0IG51bWVyaWNSZXN1bHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmFuZ2UtbnVtZXJpYy1yZXN1bHQnKTtcclxuXHJcbiAgICAgICAgY29uc3QgaW5wdXRzQ3R4ID0gaW5wdXRzQ2FudmFzLmdldENvbnRleHQoJzJkJyk7XHJcbiAgICAgICAgY29uc3QgcmVzdWx0Q3R4ID0gcmVzdWx0Q2FudmFzLmdldENvbnRleHQoJzJkJyk7XHJcblxyXG4gICAgICAgIGlmICghaW5wdXRzQ3R4IHx8ICFyZXN1bHRDdHggfHwgIW51bWVyaWNSZXN1bHQpIHJldHVybjtcclxuXHJcbiAgICAgICAgLy8gRHluYW1pY2FsbHkgYWRqdXN0IGNhbnZhcyBoZWlnaHRzXHJcbiAgICAgICAgY29uc3Qgcm93SGVpZ2h0ID0gNDA7XHJcbiAgICAgICAgY29uc3QgcGFkZGluZyA9IDUwO1xyXG4gICAgICAgIGNvbnN0IHJhbmdlR2hvc3RSb3cgPSB0aGlzLnJhbmdlR2hvc3QgIT09IG51bGwgPyAxIDogMDtcclxuICAgICAgICBjb25zdCByZXF1aXJlZElucHV0c0hlaWdodCA9IHBhZGRpbmcgKiAyICsgTWF0aC5tYXgoMSwgdGhpcy5yYW5nZUlucHV0cy5sZW5ndGggKyByYW5nZUdob3N0Um93KSAqIHJvd0hlaWdodDtcclxuICAgICAgICBpZiAoaW5wdXRzQ2FudmFzLmhlaWdodCAhPT0gcmVxdWlyZWRJbnB1dHNIZWlnaHQpIHtcclxuICAgICAgICAgICAgaW5wdXRzQ2FudmFzLmhlaWdodCA9IHJlcXVpcmVkSW5wdXRzSGVpZ2h0O1xyXG4gICAgICAgIH1cclxuICAgICAgICBjb25zdCByZXN1bHRSYW5nZXMgPSB0aGlzLnJhbmdlUmVzdWx0ID8gdGhpcy5yYW5nZVJlc3VsdC5nZXRTdWJSYW5nZUxpc3QoKSA6IFtdO1xyXG4gICAgICAgIGNvbnN0IHJlcXVpcmVkUmVzdWx0SGVpZ2h0ID0gcGFkZGluZyAqIDIgKyBNYXRoLm1heCgxLCByZXN1bHRSYW5nZXMubGVuZ3RoKSAqIHJvd0hlaWdodDtcclxuICAgICAgICBpZiAocmVzdWx0Q2FudmFzLmhlaWdodCAhPT0gcmVxdWlyZWRSZXN1bHRIZWlnaHQpIHtcclxuICAgICAgICAgICAgcmVzdWx0Q2FudmFzLmhlaWdodCA9IHJlcXVpcmVkUmVzdWx0SGVpZ2h0O1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaW5wdXRzQ3R4LmNsZWFyUmVjdCgwLCAwLCBpbnB1dHNDYW52YXMud2lkdGgsIGlucHV0c0NhbnZhcy5oZWlnaHQpO1xyXG4gICAgICAgIHJlc3VsdEN0eC5jbGVhclJlY3QoMCwgMCwgcmVzdWx0Q2FudmFzLndpZHRoLCByZXN1bHRDYW52YXMuaGVpZ2h0KTtcclxuXHJcbiAgICAgICAgY29uc3QgYWxsUmFuZ2VzID0gWy4uLnRoaXMucmFuZ2VJbnB1dHMsIC4uLnJlc3VsdFJhbmdlc107XHJcbiAgICAgICAgaWYgKGFsbFJhbmdlcy5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgbnVtZXJpY1Jlc3VsdC50ZXh0Q29udGVudCA9ICdJbnB1dHM6IE5vbmUnO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCB2aWV3TWluID0gdGhpcy5yYW5nZVZpZXcubWluO1xyXG4gICAgICAgIGNvbnN0IHZpZXdNYXggPSB0aGlzLnJhbmdlVmlldy5tYXg7XHJcblxyXG4gICAgICAgIC8vIERyYXcgaW5wdXRzXHJcbiAgICAgICAgdGhpcy5kcmF3R3JpZChpbnB1dHNDdHgsIHZpZXdNaW4sIHZpZXdNYXgpO1xyXG4gICAgICAgIHRoaXMuZHJhd1JhbmdlcyhpbnB1dHNDdHgsIHRoaXMucmFuZ2VJbnB1dHMsIHZpZXdNaW4sIHZpZXdNYXgsICcjNGE5MGUyJywgdGhpcy5yYW5nZUdob3N0ID8/IHVuZGVmaW5lZCk7XHJcbiAgICAgICAgaWYgKGFuaW1UICE9PSB1bmRlZmluZWQpIHRoaXMuZHJhd01lcmdlT3ZlcmxheShpbnB1dHNDdHgsIHZpZXdNaW4sIHZpZXdNYXgsIGFuaW1UKTtcclxuXHJcbiAgICAgICAgLy8gRHJhdyByZXN1bHQgKHNhbWUgc2NhbGUgYXMgaW5wdXRzKVxyXG4gICAgICAgIGlmICh0aGlzLnJhbmdlUmVzdWx0KSB7XHJcbiAgICAgICAgICAgIHRoaXMuZHJhd0dyaWQocmVzdWx0Q3R4LCB2aWV3TWluLCB2aWV3TWF4KTtcclxuICAgICAgICAgICAgdGhpcy5kcmF3UmFuZ2VzKHJlc3VsdEN0eCwgcmVzdWx0UmFuZ2VzLCB2aWV3TWluLCB2aWV3TWF4LCAnIzJlY2M3MScpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gUmVuZGVyIE51bWVyaWMgUmVzdWx0XHJcbiAgICAgICAgbGV0IGNvbnRlbnQgPSBgSW5wdXRzOlxcbiR7dGhpcy5yYW5nZUlucHV0cy5tYXAociA9PiByLnRvU3RyaW5nKCkpLmpvaW4oJ1xcbicpfWA7XHJcbiAgICAgICAgaWYgKHRoaXMucmFuZ2VSZXN1bHQpIHtcclxuICAgICAgICAgICAgY29udGVudCArPSBgXFxuXFxuUmVzdWx0OiAke3RoaXMucmFuZ2VSZXN1bHQuZ2V0U3ViUmFuZ2VMaXN0KCkubWFwKHIgPT4gci50b1N0cmluZygpKS5qb2luKCcsICcpfWA7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIG51bWVyaWNSZXN1bHQuaW5uZXJUZXh0ID0gY29udGVudDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGRyYXdSYW5nZXMoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHJhbmdlczogRGlzY3JldGVSYW5nZVtdLCB2aWV3TWluOiBudW1iZXIsIHZpZXdNYXg6IG51bWJlciwgY29sb3I6IHN0cmluZywgZ2hvc3Q/OiB7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9KSB7XHJcbiAgICAgICAgY29uc3QgcGFkZGluZyA9IDUwO1xyXG4gICAgICAgIGNvbnN0IHJvd0hlaWdodCA9IDQwO1xyXG4gICAgICAgIGNvbnN0IGNhbnZhc1dpZHRoID0gY3R4LmNhbnZhcy53aWR0aCAtIDIgKiBwYWRkaW5nO1xyXG4gICAgICAgIGNvbnN0IHNwYW4gPSB2aWV3TWF4IC0gdmlld01pbjtcclxuICAgICAgICBjb25zdCBzY2FsZSA9IHNwYW4gPiAwID8gY2FudmFzV2lkdGggLyBzcGFuIDogMTtcclxuXHJcbiAgICAgICAgY29uc3QgdG90YWxSb3dzID0gcmFuZ2VzLmxlbmd0aCArIChnaG9zdCAhPT0gdW5kZWZpbmVkID8gMSA6IDApO1xyXG5cclxuICAgICAgICAvLyBEcmF3IHRoaW4gc2VwYXJhdG9yIGxpbmVzIGJldHdlZW4gcm93c1xyXG4gICAgICAgIGlmICh0b3RhbFJvd3MgPiAxKSB7XHJcbiAgICAgICAgICAgIGN0eC5zYXZlKCk7XHJcbiAgICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE2MCwgMTYwLCAxNjAsIDAuMyknO1xyXG4gICAgICAgICAgICBjdHgubGluZVdpZHRoID0gMC41O1xyXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRvdGFsUm93cyAtIDE7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc2VwWSA9IHBhZGRpbmcgKyAoaSArIDAuNSkgKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XHJcbiAgICAgICAgICAgICAgICBjdHgubW92ZVRvKDAsIHNlcFkpO1xyXG4gICAgICAgICAgICAgICAgY3R4LmxpbmVUbyhjdHguY2FudmFzLndpZHRoLCBzZXBZKTtcclxuICAgICAgICAgICAgICAgIGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY3R4LmZvbnQgPSAnMTJweCBzYW5zLXNlcmlmJztcclxuICAgICAgICBjdHgubGluZVdpZHRoID0gMjtcclxuXHJcbiAgICAgICAgcmFuZ2VzLmZvckVhY2goKHJhbmdlLCBpbmRleCkgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIGluZGV4ICogcm93SGVpZ2h0O1xyXG4gICAgICAgICAgICBjb25zdCBzdGFydFggPSBwYWRkaW5nICsgKHJhbmdlLmZpcnN0KCkgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjb25zdCBlbmRYID0gcGFkZGluZyArIChyYW5nZS5sYXN0KCkgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG5cclxuICAgICAgICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGluZGV4ID09PSB0aGlzLnNlbGVjdGVkUmFuZ2VJbmRleDtcclxuICAgICAgICAgICAgY29uc3QgaGFuZGxlQ29sb3IgPSBpc1NlbGVjdGVkID8gJyNmZjQ3NTcnIDogJyNmMzljMTInO1xyXG4gICAgICAgICAgICBjb25zdCBsaW5lQ29sb3IgPSBpc1NlbGVjdGVkID8gJyNmZjZiODEnIDogY29sb3I7XHJcblxyXG4gICAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSBsaW5lQ29sb3I7XHJcblxyXG4gICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XHJcbiAgICAgICAgICAgIGN0eC5tb3ZlVG8oc3RhcnRYLCB5KTtcclxuICAgICAgICAgICAgY3R4LmxpbmVUbyhlbmRYLCB5KTtcclxuICAgICAgICAgICAgY3R4LnN0cm9rZSgpO1xyXG5cclxuICAgICAgICAgICAgLy8gRHJhdyBoYW5kbGVzIHNlcGFyYXRlbHkgc28gdGhleSByZW5kZXIgY29ycmVjdGx5XHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSBoYW5kbGVDb2xvcjtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xyXG4gICAgICAgICAgICBjdHguYXJjKHN0YXJ0WCwgeSwgOCwgMCwgMiAqIE1hdGguUEkpO1xyXG4gICAgICAgICAgICBjdHguZmlsbCgpO1xyXG4gICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7XHJcbiAgICAgICAgICAgIGN0eC5hcmMoZW5kWCwgeSwgOCwgMCwgMiAqIE1hdGguUEkpO1xyXG4gICAgICAgICAgICBjdHguZmlsbCgpO1xyXG5cclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZThlOGU4JztcclxuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KGBbJHtyYW5nZS5maXJzdCgpfSwgJHtyYW5nZS5sYXN0KCl9XSBzdGVwOiAke3JhbmdlLmdldFN0ZXAoKX1gLCBzdGFydFgsIHkgLSAxMik7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIC8vIERyYXcgZ2hvc3QgKGRyYWctY3JlYXRlIHByZXZpZXcpIG9uIHRoZSBuZXh0IGVtcHR5IHJvd1xyXG4gICAgICAgIGlmIChnaG9zdCAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0ZXBFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYW5nZS1zdGVwJykgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICAgICAgY29uc3Qgc3RlcCA9IHBhcnNlSW50KHN0ZXBFbD8udmFsdWUsIDEwKSB8fCAxO1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJhbmdlcy5sZW5ndGggKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0YXJ0WCA9IHBhZGRpbmcgKyAoZ2hvc3QubWluIC0gdmlld01pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgY29uc3QgZW5kWCA9IHBhZGRpbmcgKyAoZ2hvc3QubWF4IC0gdmlld01pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgY3R4LnNhdmUoKTtcclxuICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNhMGQ4ZmYnO1xyXG4gICAgICAgICAgICBjdHgubGluZVdpZHRoID0gMjtcclxuICAgICAgICAgICAgY3R4LnNldExpbmVEYXNoKFs2LCAzXSk7XHJcbiAgICAgICAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IDAuNzU7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTtcclxuICAgICAgICAgICAgY3R4Lm1vdmVUbyhzdGFydFgsIHkpO1xyXG4gICAgICAgICAgICBjdHgubGluZVRvKGVuZFgsIHkpO1xyXG4gICAgICAgICAgICBjdHguc3Ryb2tlKCk7XHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2EwZDhmZic7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTsgY3R4LmFyYyhzdGFydFgsIHksIDcsIDAsIDIgKiBNYXRoLlBJKTsgY3R4LmZpbGwoKTtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHguYXJjKGVuZFgsIHksIDcsIDAsIDIgKiBNYXRoLlBJKTsgY3R4LmZpbGwoKTtcclxuICAgICAgICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYTBkOGZmJztcclxuICAgICAgICAgICAgY3R4LmZvbnQgPSAnMTJweCBzYW5zLXNlcmlmJztcclxuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KGBbJHtnaG9zdC5taW59LCAke2dob3N0Lm1heH1dIHN0ZXA6ICR7c3RlcH1gLCBzdGFydFgsIHkgLSAxMik7XHJcbiAgICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgZ2V0Q2FudmFzTWV0cmljcygpOiB7IHNjYWxlOiBudW1iZXIsIHZpZXdNaW46IG51bWJlciwgdmlld01heDogbnVtYmVyLCBwYWRkaW5nOiBudW1iZXIsIHJvd0hlaWdodDogbnVtYmVyIH0ge1xyXG4gICAgICAgIGNvbnN0IHBhZGRpbmcgPSA1MDtcclxuICAgICAgICBjb25zdCByb3dIZWlnaHQgPSA0MDtcclxuICAgICAgICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCh0aGlzLmN1cnJlbnRNb2RlID09PSAnYm91bmRhcnknID8gJ2JvdW5kYXJ5LWlucHV0cy1jYW52YXMnIDogJ3JhbmdlLWlucHV0cy1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcclxuICAgICAgICBjb25zdCBjYW52YXNXaWR0aCA9IGNhbnZhcy53aWR0aCAtIDIgKiBwYWRkaW5nO1xyXG5cclxuICAgICAgICBjb25zdCB2aWV3ID0gdGhpcy5jdXJyZW50TW9kZSA9PT0gJ2JvdW5kYXJ5JyA/IHRoaXMuYm91bmRhcnlWaWV3IDogdGhpcy5yYW5nZVZpZXc7XHJcbiAgICAgICAgY29uc3Qgc3BhbiA9IHZpZXcubWF4IC0gdmlldy5taW47XHJcbiAgICAgICAgY29uc3Qgc2NhbGUgPSBzcGFuID4gMCA/IGNhbnZhc1dpZHRoIC8gc3BhbiA6IDE7XHJcblxyXG4gICAgICAgIHJldHVybiB7IHNjYWxlLCB2aWV3TWluOiB2aWV3Lm1pbiwgdmlld01heDogdmlldy5tYXgsIHBhZGRpbmcsIHJvd0hlaWdodCB9O1xyXG4gICAgfVxyXG4gICAgcHJpdmF0ZSBhdXRvRml0Qm91bmRhcnlWaWV3KCkge1xyXG4gICAgICAgIGNvbnN0IGFsbCA9IFsuLi50aGlzLmJvdW5kYXJ5SW5wdXRzLCAuLi4odGhpcy5ib3VuZGFyeVJlc3VsdCA/IHRoaXMuYm91bmRhcnlSZXN1bHQuZ2V0Qm91bmRhcmllcygpIDogW10pXTtcclxuICAgICAgICBpZiAoYWxsLmxlbmd0aCA9PT0gMCkgeyB0aGlzLmJvdW5kYXJ5VmlldyA9IHsgbWluOiAwLCBtYXg6IDEwMCB9OyByZXR1cm47IH1cclxuICAgICAgICBjb25zdCBtaW5WYWwgPSBNYXRoLm1pbiguLi5hbGwubWFwKGIgPT4gYi5taW4oKSkpO1xyXG4gICAgICAgIGNvbnN0IG1heFZhbCA9IE1hdGgubWF4KC4uLmFsbC5tYXAoYiA9PiBiLm1heCgpKSk7XHJcbiAgICAgICAgY29uc3Qgc3BhbiA9IG1heFZhbCAtIG1pblZhbCB8fCAxMDtcclxuICAgICAgICBjb25zdCBtYXJnaW4gPSBNYXRoLm1heChzcGFuICogMC4xLCAxKTtcclxuICAgICAgICB0aGlzLmJvdW5kYXJ5VmlldyA9IHsgbWluOiBtaW5WYWwgLSBtYXJnaW4sIG1heDogbWF4VmFsICsgbWFyZ2luIH07XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBhdXRvRml0UmFuZ2VWaWV3KCkge1xyXG4gICAgICAgIGNvbnN0IGFsbCA9IFsuLi50aGlzLnJhbmdlSW5wdXRzLCAuLi4odGhpcy5yYW5nZVJlc3VsdCA/IHRoaXMucmFuZ2VSZXN1bHQuZ2V0U3ViUmFuZ2VMaXN0KCkgOiBbXSldO1xyXG4gICAgICAgIGlmIChhbGwubGVuZ3RoID09PSAwKSB7IHRoaXMucmFuZ2VWaWV3ID0geyBtaW46IDAsIG1heDogMTAwIH07IHJldHVybjsgfVxyXG4gICAgICAgIGNvbnN0IG1pblZhbCA9IE1hdGgubWluKC4uLmFsbC5tYXAociA9PiByLmZpcnN0KCkpKTtcclxuICAgICAgICBjb25zdCBtYXhWYWwgPSBNYXRoLm1heCguLi5hbGwubWFwKHIgPT4gci5sYXN0KCkpKTtcclxuICAgICAgICBjb25zdCBzcGFuID0gbWF4VmFsIC0gbWluVmFsIHx8IDEwO1xyXG4gICAgICAgIGNvbnN0IG1hcmdpbiA9IE1hdGgubWF4KHNwYW4gKiAwLjEsIDEpO1xyXG4gICAgICAgIHRoaXMucmFuZ2VWaWV3ID0geyBtaW46IG1pblZhbCAtIG1hcmdpbiwgbWF4OiBtYXhWYWwgKyBtYXJnaW4gfTtcclxuICAgIH1cclxuXHJcbiAgICAvLyDilIDilIDilIAgTWVyZ2UgYW5pbWF0aW9uIGhlbHBlcnMg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBDb21wdXRlIG92ZXJsYXAgcmVnaW9ucyBiZXR3ZWVuIHRoZSBpbmNvbWluZyByYW5nZSBbbmV3TWluLG5ld01heF0gYW5kIGFsbFxyXG4gICAgICogZXhpc3Rpbmcgc2VnbWVudHMuIFJldHVybnMgb25seSBnZW51aW5lIG92ZXJsYXBzIChpbnRlcnNlY3Rpb24gbGVuZ3RoID4gMCkuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgY29tcHV0ZU92ZXJsYXBzKFxyXG4gICAgICAgIGV4aXN0aW5nU2VnczogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT4sXHJcbiAgICAgICAgbmV3TWluOiBudW1iZXIsIG5ld01heDogbnVtYmVyXHJcbiAgICApOiBBcnJheTx7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9PiB7XHJcbiAgICAgICAgY29uc3Qgb3ZlcmxhcHM6IEFycmF5PHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0+ID0gW107XHJcbiAgICAgICAgZm9yIChjb25zdCBzZWcgb2YgZXhpc3RpbmdTZWdzKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGxvID0gTWF0aC5tYXgoc2VnLm1pbiwgbmV3TWluKTtcclxuICAgICAgICAgICAgY29uc3QgaGkgPSBNYXRoLm1pbihzZWcubWF4LCBuZXdNYXgpO1xyXG4gICAgICAgICAgICBpZiAobG8gPD0gaGkpIG92ZXJsYXBzLnB1c2goeyBtaW46IGxvLCBtYXg6IGhpIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gb3ZlcmxhcHM7XHJcbiAgICB9XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBMYXVuY2ggYSBtZXJnZSBhbmltYXRpb24uIENvbW1pdHMgdGhlIG1lcmdlIHRvIGRhdGEgZmlyc3QsIHRoZW4gYW5pbWF0ZXNcclxuICAgICAqIHRoZSBtZXJnZWQgc2VnbWVudHMgdHJhbnNpdGlvbmluZyBmcm9tIHJlZCDihpIgbm9ybWFsIGJsdWUgb3ZlciAxIHNlY29uZC5cclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBzdGFydE1lcmdlQW5pbWF0aW9uKFxyXG4gICAgICAgIG1vZGU6ICdib3VuZGFyeScgfCAncmFuZ2UnLFxyXG4gICAgICAgIHByZVNlZ21lbnRzOiBBcnJheTx7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9PixcclxuICAgICAgICBwb3N0U2VnbWVudHM6IEFycmF5PHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0+LFxyXG4gICAgICAgIG92ZXJsYXBzOiBBcnJheTx7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9PlxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgLy8gQ2FuY2VsIGFueSBydW5uaW5nIGFuaW1hdGlvblxyXG4gICAgICAgIGlmICh0aGlzLm1lcmdlQW5pbSkgY2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5tZXJnZUFuaW0ucmFmSGFuZGxlKTtcclxuXHJcbiAgICAgICAgY29uc3QgYW5pbSA9IHtcclxuICAgICAgICAgICAgcHJlU2VnbWVudHMsIHBvc3RTZWdtZW50cywgb3ZlcmxhcHMsXHJcbiAgICAgICAgICAgIHN0YXJ0VGltZTogcGVyZm9ybWFuY2Uubm93KCksXHJcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxMDAwLFxyXG4gICAgICAgICAgICBtb2RlLFxyXG4gICAgICAgICAgICByYWZIYW5kbGU6IDAsXHJcbiAgICAgICAgfTtcclxuICAgICAgICB0aGlzLm1lcmdlQW5pbSA9IGFuaW07XHJcblxyXG4gICAgICAgIGNvbnN0IHRpY2sgPSAobm93OiBudW1iZXIpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgdCA9IE1hdGgubWluKChub3cgLSBhbmltLnN0YXJ0VGltZSkgLyBhbmltLmR1cmF0aW9uLCAxKTtcclxuICAgICAgICAgICAgaWYgKG1vZGUgPT09ICdib3VuZGFyeScpIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KHQpO1xyXG4gICAgICAgICAgICBlbHNlIHRoaXMucmVuZGVyUmFuZ2VWaWV3KHQpO1xyXG4gICAgICAgICAgICBpZiAodCA8IDEpIHtcclxuICAgICAgICAgICAgICAgIGFuaW0ucmFmSGFuZGxlID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5tZXJnZUFuaW0gPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgaWYgKG1vZGUgPT09ICdib3VuZGFyeScpIHRoaXMucmVuZGVyQm91bmRhcnlWaWV3KCk7XHJcbiAgICAgICAgICAgICAgICBlbHNlIHRoaXMucmVuZGVyUmFuZ2VWaWV3KCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9O1xyXG4gICAgICAgIGFuaW0ucmFmSGFuZGxlID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKlxyXG4gICAgICogT3ZlcmRyYXcgdGhlIG1lcmdlZCBzZWdtZW50cyB3aXRoIGEgY29sb3IgbGVycGVkIGZyb20gcmVkIOKGkiBub3JtYWwgYmx1ZSAoIzRhOTBlMikuXHJcbiAgICAgKiB0PTA6IHJlZCwgdD0xOiBibHVlLiBDYWxsZWQgb24gdG9wIG9mIHRoZSBhbHJlYWR5LWRyYXduIG5vcm1hbCBjYW52YXMuXHJcbiAgICAgKi9cclxuICAgIHByaXZhdGUgZHJhd01lcmdlT3ZlcmxheShcclxuICAgICAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcclxuICAgICAgICB2aWV3TWluOiBudW1iZXIsIHZpZXdNYXg6IG51bWJlcixcclxuICAgICAgICB0OiBudW1iZXJcclxuICAgICk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5tZXJnZUFuaW0pIHJldHVybjtcclxuXHJcbiAgICAgICAgY29uc3QgeyBwb3N0U2VnbWVudHMsIG92ZXJsYXBzIH0gPSB0aGlzLm1lcmdlQW5pbTtcclxuICAgICAgICBjb25zdCBwYWRkaW5nID0gNTA7XHJcbiAgICAgICAgY29uc3Qgcm93SGVpZ2h0ID0gNDA7XHJcbiAgICAgICAgY29uc3QgY2FudmFzV2lkdGggPSBjdHguY2FudmFzLndpZHRoIC0gMiAqIHBhZGRpbmc7XHJcbiAgICAgICAgY29uc3Qgc3BhbiA9IHZpZXdNYXggLSB2aWV3TWluO1xyXG4gICAgICAgIGNvbnN0IHNjYWxlID0gc3BhbiA+IDAgPyBjYW52YXNXaWR0aCAvIHNwYW4gOiAxO1xyXG4gICAgICAgIGNvbnN0IHRvWCA9ICh2OiBudW1iZXIpID0+IHBhZGRpbmcgKyAodiAtIHZpZXdNaW4pICogc2NhbGU7XHJcblxyXG4gICAgICAgIC8vIExlcnA6IGJyaWdodCBvcmFuZ2UgKDI1NSwxMjAsMCkg4oaSIG5vcm1hbCBibHVlICg3NCwxNDQsMjI2KVxyXG4gICAgICAgIGNvbnN0IHIgPSBNYXRoLnJvdW5kKDI1NSArICg3NCAgLSAyNTUpICogdCk7XHJcbiAgICAgICAgY29uc3QgZyA9IE1hdGgucm91bmQoMTIwICsgKDE0NCAtIDEyMCkgKiB0KTtcclxuICAgICAgICBjb25zdCBiID0gTWF0aC5yb3VuZCggIDAgKyAoMjI2IC0gICAwKSAqIHQpO1xyXG4gICAgICAgIGNvbnN0IGNvbG9yID0gYHJnYigke3J9LCR7Z30sJHtifSlgO1xyXG5cclxuICAgICAgICBjdHguc2F2ZSgpO1xyXG4gICAgICAgIGZvciAoY29uc3Qgb3Ygb2Ygb3ZlcmxhcHMpIHtcclxuICAgICAgICAgICAgLy8gRmluZCB0aGUgcG9zdC1zZWdtZW50IHJvdyB0aGF0IGNvbnRhaW5zIHRoaXMgb3ZlcmxhcCB6b25lXHJcbiAgICAgICAgICAgIGNvbnN0IHJvd0lkeCA9IHBvc3RTZWdtZW50cy5maW5kSW5kZXgocHMgPT4gcHMubWluIDw9IG92Lm1pbiAmJiBwcy5tYXggPj0gb3YubWF4KTtcclxuICAgICAgICAgICAgaWYgKHJvd0lkeCA9PT0gLTEpIGNvbnRpbnVlO1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJvd0lkeCAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgY29uc3QgeDEgPSB0b1gob3YubWluKTtcclxuICAgICAgICAgICAgY29uc3QgeDIgPSB0b1gob3YubWF4KTtcclxuICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gY29sb3I7XHJcbiAgICAgICAgICAgIGN0eC5saW5lV2lkdGggPSA0O1xyXG4gICAgICAgICAgICBjdHgubGluZUNhcCA9ICdyb3VuZCc7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTsgY3R4Lm1vdmVUbyh4MSwgeSk7IGN0eC5saW5lVG8oeDIsIHkpOyBjdHguc3Ryb2tlKCk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGN0eC5yZXN0b3JlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSB6b29tQm91bmRhcnkoZmFjdG9yOiBudW1iZXIpIHtcclxuICAgICAgICBjb25zdCBjZW50ZXIgPSAodGhpcy5ib3VuZGFyeVZpZXcubWluICsgdGhpcy5ib3VuZGFyeVZpZXcubWF4KSAvIDI7XHJcbiAgICAgICAgY29uc3QgaGFsZlNwYW4gPSAodGhpcy5ib3VuZGFyeVZpZXcubWF4IC0gdGhpcy5ib3VuZGFyeVZpZXcubWluKSAvIDIgKiBmYWN0b3I7XHJcbiAgICAgICAgdGhpcy5ib3VuZGFyeVZpZXcgPSB7IG1pbjogY2VudGVyIC0gaGFsZlNwYW4sIG1heDogY2VudGVyICsgaGFsZlNwYW4gfTtcclxuICAgICAgICB0aGlzLnJlbmRlckJvdW5kYXJ5VmlldygpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgem9vbVJhbmdlKGZhY3RvcjogbnVtYmVyKSB7XHJcbiAgICAgICAgY29uc3QgY2VudGVyID0gKHRoaXMucmFuZ2VWaWV3Lm1pbiArIHRoaXMucmFuZ2VWaWV3Lm1heCkgLyAyO1xyXG4gICAgICAgIGNvbnN0IGhhbGZTcGFuID0gKHRoaXMucmFuZ2VWaWV3Lm1heCAtIHRoaXMucmFuZ2VWaWV3Lm1pbikgLyAyICogZmFjdG9yO1xyXG4gICAgICAgIHRoaXMucmFuZ2VWaWV3ID0geyBtaW46IGNlbnRlciAtIGhhbGZTcGFuLCBtYXg6IGNlbnRlciArIGhhbGZTcGFuIH07XHJcbiAgICAgICAgdGhpcy5yZW5kZXJSYW5nZVZpZXcoKTtcclxuICAgIH1cclxufVxyXG5cclxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQIEZSRVFVRU5DWSBHUk9VUCBNQU5BR0VSIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxyXG5cclxuaW50ZXJmYWNlIEdyb3VwRW50cnkge1xyXG4gICAgbmFtZTogc3RyaW5nO1xyXG4gICAgZ3JvdXA6IEZyZXF1ZW5jeUdyb3VwO1xyXG4gICAgYXV0b01lcmdlOiBib29sZWFuO1xyXG59XHJcblxyXG5jbGFzcyBGcmVxR3JvdXBNYW5hZ2VyIHtcclxuICAgICAgICAvLyBGbG9hdGluZyB2YWx1ZSBkaXNwbGF5IGVsZW1lbnRcclxuICAgICAgICBwcml2YXRlIGZnVmFsdWVGbG9hdDogSFRNTERpdkVsZW1lbnQgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgZ3JvdXBzOiBHcm91cEVudHJ5W10gPSBbXTtcclxuICAgIHByaXZhdGUgYWN0aXZlSW5kZXg6IG51bWJlciB8IG51bGwgPSBudWxsOyAgICAgICAvLyBlZGl0aW5nIHRhcmdldCAocm93IGNsaWNrKVxyXG4gICAgcHJpdmF0ZSBjaGVja2VkSW5kaWNlczogU2V0PG51bWJlcj4gPSBuZXcgU2V0KCk7IC8vIHZpc3VhbGl6YXRpb24gKGNoZWNrYm94ZXMpXHJcbiAgICBwcml2YXRlIHZpZXcgPSB7IG1pbjogMCwgbWF4OiAxMDAgfTtcclxuICAgIHByaXZhdGUgbmFtZUNvdW50ZXIgPSAxO1xyXG5cclxuICAgIC8vIERyYWctdG8tZWRpdCBzdGF0ZSBmb3IgZ3JvdXAgY2FudmFzZXNcclxuICAgIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBkcmFnR3JvdXBJZHg6IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBkcmFnUm93VHlwZTogJ3JhbmdlJyB8ICdwb2ludFJhbmdlJyB8ICdzaW5nbGUnIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGRyYWdIYW5kbGU6ICdtaW4nIHwgJ21heCcgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgZHJhZ0N1cnJlbnRNaW46IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBkcmFnQ3VycmVudE1heDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGNhbnZhc01hcCA9IG5ldyBNYXA8bnVtYmVyLCB7IGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7IG51bWVyaWM6IEhUTUxFbGVtZW50IH0+KCk7XHJcblxyXG4gICAgLy8gQ3RybCtkcmFnIGRyYXctY3JlYXRlIHN0YXRlIGZvciBncm91cCBjYW52YXNlc1xyXG4gICAgcHJpdmF0ZSBmZ0lzRHJhd2luZyA9IGZhbHNlO1xyXG4gICAgcHJpdmF0ZSBmZ0RyYXdHcm91cElkeDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGZnRHJhd1N0YXJ0VmFsdWU6IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBmZ0dob3N0OiB7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XHJcbiAgICAvLyBEb2N1bWVudC1sZXZlbCBoYW5kbGVycyBzdG9yZWQgc28gdGhleSBjYW4gYmUgcmVtb3ZlZCAoZHJhdyBtb2RlIHRyYWNrcyBiZXlvbmQgY2FudmFzIGVkZ2UpXHJcbiAgICBwcml2YXRlIF9mZ0RyYXdNb3ZlOiAoKGU6IE1vdXNlRXZlbnQpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIF9mZ0RyYXdVcDogKChlOiBNb3VzZUV2ZW50KSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIC8vIOKUgOKUgCBNZXJnZSBhbmltYXRpb24gc3RhdGUgKEZyZXFHcm91cE1hbmFnZXIpIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxyXG4gICAgcHJpdmF0ZSBmZ01lcmdlQW5pbToge1xyXG4gICAgICAgIGdyb3VwSWR4OiBudW1iZXI7XHJcbiAgICAgICAgcHJlU2VnbWVudHM6IEFycmF5PHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0+O1xyXG4gICAgICAgIHBvc3RTZWdtZW50czogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT47XHJcbiAgICAgICAgb3ZlcmxhcHM6IEFycmF5PHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0+O1xyXG4gICAgICAgIHByZVNpbmdsZXM6IG51bWJlcltdOyAgIC8vIHNpbmdsZSBmcmVxdWVuY2llcyB0aGF0IHdlcmUgYWJzb3JiZWQgYnkgdGhlIG1lcmdlXHJcbiAgICAgICAgc3RhcnRUaW1lOiBudW1iZXI7XHJcbiAgICAgICAgZHVyYXRpb246IG51bWJlcjtcclxuICAgICAgICByYWZIYW5kbGU6IG51bWJlcjtcclxuICAgIH0gfCBudWxsID0gbnVsbDtcclxuXHJcbiAgICBjb25zdHJ1Y3RvcigpIHtcclxuICAgICAgICB0aGlzLnNldHVwRXZlbnRzKCk7XHJcbiAgICAgICAgLy8gQ3JlYXRlIGZsb2F0aW5nIHZhbHVlIGRpc3BsYXkgZm9yIGdyb3VwIGNhbnZhc1xyXG4gICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQuY2xhc3NOYW1lID0gJ2ZnLXZhbHVlLWZsb2F0JztcclxuICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5wb3NpdGlvbiA9ICdmaXhlZCc7XHJcbiAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQuc3R5bGUucG9pbnRlckV2ZW50cyA9ICdub25lJztcclxuICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xyXG4gICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLnpJbmRleCA9ICcxMDAwJztcclxuICAgICAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKHRoaXMuZmdWYWx1ZUZsb2F0KTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHNldHVwRXZlbnRzKCkge1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1jcmVhdGUtZ3JvdXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNyZWF0ZUdyb3VwKCkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1jbG9uZS1ncm91cCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvbmVHcm91cCgpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctZGVsZXRlLWdyb3VwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5kZWxldGVHcm91cCgpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctYWRkLXJhbmdlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5hZGRSYW5nZSgpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctYWRkLXNpbmdsZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWRkU2luZ2xlKCkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1yZW1vdmUtcmFuZ2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnJlbW92ZVJhbmdlKCkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1yZW1vdmUtc2luZ2xlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5yZW1vdmVTaW5nbGUoKSk7XHJcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLW1lcmdlLWdyb3VwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5tZXJnZUdyb3VwKCkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1jbGVhci1ncm91cCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xlYXJHcm91cCgpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctdW5pb24tZ3JvdXBzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy51bmlvbkdyb3VwcygpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctaW50ZXJzZWN0LWdyb3VwcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuaW50ZXJzZWN0R3JvdXBzKCkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1jaGVjay1jb250YWlucycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2hlY2tDb250YWlucygpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctem9vbS1pbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuem9vbSgwLjgpKTtcclxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctem9vbS1vdXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnpvb20oMS4yNSkpO1xyXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy16b29tLWZpdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHsgdGhpcy5hdXRvRml0KCk7IHRoaXMucmVuZGVyKCk7IH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgbmV4dE5hbWUoKTogc3RyaW5nIHtcclxuICAgICAgICByZXR1cm4gYEdyb3VwICR7dGhpcy5uYW1lQ291bnRlcisrfWA7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBjcmVhdGVHcm91cChzb3VyY2VHcm91cD86IEZyZXF1ZW5jeUdyb3VwLCBzdWdnZXN0ZWROYW1lPzogc3RyaW5nKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgbmFtZUlucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLW5ldy1uYW1lJykgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICBjb25zdCBuYW1lID0gc3VnZ2VzdGVkTmFtZSA/PyAobmFtZUlucHV0LnZhbHVlLnRyaW0oKSB8fCB0aGlzLm5leHROYW1lKCkpO1xyXG4gICAgICAgIG5hbWVJbnB1dC52YWx1ZSA9ICcnO1xyXG4gICAgICAgIGNvbnN0IGVudHJ5OiBHcm91cEVudHJ5ID0geyBuYW1lLCBncm91cDogc291cmNlR3JvdXAgPyBuZXcgRnJlcXVlbmN5R3JvdXAoc291cmNlR3JvdXApIDogbmV3IEZyZXF1ZW5jeUdyb3VwKCksIGF1dG9NZXJnZTogZmFsc2UgfTtcclxuICAgICAgICB0aGlzLmdyb3Vwcy5wdXNoKGVudHJ5KTtcclxuICAgICAgICBjb25zdCBuZXdJZHggPSB0aGlzLmdyb3Vwcy5sZW5ndGggLSAxO1xyXG4gICAgICAgIHRoaXMuYWN0aXZlSW5kZXggPSBuZXdJZHg7XHJcbiAgICAgICAgdGhpcy5jaGVja2VkSW5kaWNlcy5hZGQobmV3SWR4KTtcclxuICAgICAgICB0aGlzLmF1dG9GaXQoKTtcclxuICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgY2xvbmVHcm91cCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5hY3RpdmVJbmRleCA9PT0gbnVsbCkgcmV0dXJuO1xyXG4gICAgICAgIGNvbnN0IHNyYyA9IHRoaXMuZ3JvdXBzW3RoaXMuYWN0aXZlSW5kZXhdO1xyXG4gICAgICAgIHRoaXMuY3JlYXRlR3JvdXAoc3JjLmdyb3VwLCBgJHtzcmMubmFtZX0gKGNvcHkpYCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBkZWxldGVHcm91cCgpOiB2b2lkIHtcclxuICAgICAgICBpZiAodGhpcy5hY3RpdmVJbmRleCA9PT0gbnVsbCkgcmV0dXJuO1xyXG4gICAgICAgIGNvbnN0IGRlbGV0ZWRJZHggPSB0aGlzLmFjdGl2ZUluZGV4O1xyXG4gICAgICAgIHRoaXMuZ3JvdXBzLnNwbGljZShkZWxldGVkSWR4LCAxKTtcclxuXHJcbiAgICAgICAgLy8gUmVidWlsZCBjaGVja2VkSW5kaWNlcyBhZGp1c3RpbmcgZm9yIHRoZSByZW1vdmVkIGluZGV4XHJcbiAgICAgICAgY29uc3QgbmV3Q2hlY2tlZCA9IG5ldyBTZXQ8bnVtYmVyPigpO1xyXG4gICAgICAgIHRoaXMuY2hlY2tlZEluZGljZXMuZm9yRWFjaChpID0+IHtcclxuICAgICAgICAgICAgaWYgKGkgPCBkZWxldGVkSWR4KSBuZXdDaGVja2VkLmFkZChpKTtcclxuICAgICAgICAgICAgZWxzZSBpZiAoaSA+IGRlbGV0ZWRJZHgpIG5ld0NoZWNrZWQuYWRkKGkgLSAxKTtcclxuICAgICAgICB9KTtcclxuICAgICAgICB0aGlzLmNoZWNrZWRJbmRpY2VzID0gbmV3Q2hlY2tlZDtcclxuXHJcbiAgICAgICAgdGhpcy5hY3RpdmVJbmRleCA9IHRoaXMuZ3JvdXBzLmxlbmd0aCA9PT0gMCA/IG51bGwgOiBNYXRoLm1pbihkZWxldGVkSWR4LCB0aGlzLmdyb3Vwcy5sZW5ndGggLSAxKTtcclxuICAgICAgICB0aGlzLmF1dG9GaXQoKTtcclxuICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgYWN0aXZlR3JvdXAoKTogRnJlcXVlbmN5R3JvdXAgfCBudWxsIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5hY3RpdmVJbmRleCAhPT0gbnVsbCA/IHRoaXMuZ3JvdXBzW3RoaXMuYWN0aXZlSW5kZXhdLmdyb3VwIDogbnVsbDtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHNvcnRlZENoZWNrZWRJbmRpY2VzKCk6IG51bWJlcltdIHtcclxuICAgICAgICByZXR1cm4gWy4uLnRoaXMuY2hlY2tlZEluZGljZXNdLnNvcnQoKGEsIGIpID0+IGEgLSBiKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGFkZFJhbmdlKCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGcgPSB0aGlzLmFjdGl2ZUdyb3VwKCk7XHJcbiAgICAgICAgaWYgKCFnKSB7IGFsZXJ0KCdDbGljayBhIGdyb3VwIHJvdyB0byBzZWxlY3QgaXQgZm9yIGVkaXRpbmcuJyk7IHJldHVybjsgfVxyXG4gICAgICAgIGNvbnN0IG1pbiA9IHBhcnNlSW50KChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctcmFuZ2UtbWluJykgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUsIDEwKTtcclxuICAgICAgICBjb25zdCBtYXggPSBwYXJzZUludCgoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLXJhbmdlLW1heCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlLCAxMCk7XHJcbiAgICAgICAgY29uc3QgYXV0b01lcmdlID0gdGhpcy5hY3RpdmVJbmRleCAhPT0gbnVsbCAmJiB0aGlzLmdyb3Vwc1t0aGlzLmFjdGl2ZUluZGV4XS5hdXRvTWVyZ2U7XHJcbiAgICAgICAgaWYgKGlzTmFOKG1pbikgfHwgaXNOYU4obWF4KSkgcmV0dXJuO1xyXG5cclxuICAgICAgICBpZiAoYXV0b01lcmdlKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHByZVNpbmdsZXMgPSBnLmdldFNpbmdsZUZyZXF1ZW5jaWVzKCk7XHJcbiAgICAgICAgICAgIGNvbnN0IHByZVNlZ3MgPSBnLmdldEZyZXF1ZW5jeVJhbmdlcygpLm1hcChyID0+ICh7IG1pbjogci5taW4oKSwgbWF4OiByLm1heCgpIH0pKTtcclxuICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSB0aGlzLmNvbXB1dGVGZ092ZXJsYXBzKHByZVNlZ3MsIG1pbiwgbWF4KTtcclxuICAgICAgICAgICAgZy5hZGRGcmVxdWVuY3lSYW5nZShuZXcgQ29udGlndW91c1JhbmdlKG1pbiwgbWF4KSwgYXV0b01lcmdlKTtcclxuICAgICAgICAgICAgY29uc3QgcG9zdFNlZ3MgPSBnLmdldEZyZXF1ZW5jeVJhbmdlcygpLm1hcChyID0+ICh7IG1pbjogci5taW4oKSwgbWF4OiByLm1heCgpIH0pKTtcclxuICAgICAgICAgICAgdGhpcy5hdXRvRml0KCk7XHJcbiAgICAgICAgICAgIHRoaXMucmVuZGVyKCk7XHJcbiAgICAgICAgICAgIGlmICgob3ZlcmxhcHMubGVuZ3RoID4gMCB8fCBwcmVTaW5nbGVzLmxlbmd0aCA+IDApICYmIHRoaXMuYWN0aXZlSW5kZXggIT09IG51bGwpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc3RhcnRGZ01lcmdlQW5pbWF0aW9uKHRoaXMuYWN0aXZlSW5kZXgsIHByZVNlZ3MsIHBvc3RTZWdzLCBvdmVybGFwcywgcHJlU2luZ2xlcyk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBnLmFkZEZyZXF1ZW5jeVJhbmdlKG5ldyBDb250aWd1b3VzUmFuZ2UobWluLCBtYXgpLCBmYWxzZSk7XHJcbiAgICAgICAgICAgIHRoaXMuYXV0b0ZpdCgpO1xyXG4gICAgICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGFkZFNpbmdsZSgpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBnID0gdGhpcy5hY3RpdmVHcm91cCgpO1xyXG4gICAgICAgIGlmICghZykgeyBhbGVydCgnQ2xpY2sgYSBncm91cCByb3cgdG8gc2VsZWN0IGl0IGZvciBlZGl0aW5nLicpOyByZXR1cm47IH1cclxuICAgICAgICBjb25zdCB2YWwgPSBwYXJzZUludCgoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLXNpbmdsZS12YWwnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSwgMTApO1xyXG4gICAgICAgIGNvbnN0IGF1dG9NZXJnZSA9IHRoaXMuYWN0aXZlSW5kZXggIT09IG51bGwgJiYgdGhpcy5ncm91cHNbdGhpcy5hY3RpdmVJbmRleF0uYXV0b01lcmdlO1xyXG4gICAgICAgIGlmIChpc05hTih2YWwpKSByZXR1cm47XHJcblxyXG4gICAgICAgIGlmIChhdXRvTWVyZ2UpIHtcclxuICAgICAgICAgICAgLy8gQ2FwdHVyZSBhbGwgc2luZ2xlcyAoZXhpc3RpbmcgKyBuZXcpIHNvIHRoZSBhbmltYXRpb24gY2FuIHNob3cgdGhlbSBiZWluZyBhYnNvcmJlZFxyXG4gICAgICAgICAgICBjb25zdCBwcmVTaW5nbGVzID0gWy4uLmcuZ2V0U2luZ2xlRnJlcXVlbmNpZXMoKSwgdmFsXTtcclxuICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IGcuZ2V0RnJlcXVlbmN5UmFuZ2VzKCkubWFwKHIgPT4gKHsgbWluOiByLm1pbigpLCBtYXg6IHIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICBjb25zdCBvdmVybGFwcyA9IHRoaXMuY29tcHV0ZUZnT3ZlcmxhcHMocHJlU2VncywgdmFsLCB2YWwpO1xyXG4gICAgICAgICAgICBnLmFkZFNpbmdsZUZyZXF1ZW5jeSh2YWwsIGF1dG9NZXJnZSk7XHJcbiAgICAgICAgICAgIGNvbnN0IHBvc3RTZWdzID0gZy5nZXRGcmVxdWVuY3lSYW5nZXMoKS5tYXAociA9PiAoeyBtaW46IHIubWluKCksIG1heDogci5tYXgoKSB9KSk7XHJcbiAgICAgICAgICAgIHRoaXMuYXV0b0ZpdCgpO1xyXG4gICAgICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgICAgICAgICBpZiAoKG92ZXJsYXBzLmxlbmd0aCA+IDAgfHwgcHJlU2luZ2xlcy5sZW5ndGggPiAwKSAmJiB0aGlzLmFjdGl2ZUluZGV4ICE9PSBudWxsKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0RmdNZXJnZUFuaW1hdGlvbih0aGlzLmFjdGl2ZUluZGV4LCBwcmVTZWdzLCBwb3N0U2Vncywgb3ZlcmxhcHMsIHByZVNpbmdsZXMpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgZy5hZGRTaW5nbGVGcmVxdWVuY3kodmFsLCBmYWxzZSk7XHJcbiAgICAgICAgICAgIHRoaXMuYXV0b0ZpdCgpO1xyXG4gICAgICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHJlbW92ZVJhbmdlKCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGcgPSB0aGlzLmFjdGl2ZUdyb3VwKCk7XHJcbiAgICAgICAgaWYgKCFnKSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgbWluID0gcGFyc2VJbnQoKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmZy1yZW1vdmUtbWluJykgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUsIDEwKTtcclxuICAgICAgICBjb25zdCBtYXggPSBwYXJzZUludCgoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLXJlbW92ZS1tYXgnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSwgMTApO1xyXG4gICAgICAgIGNvbnN0IHN0cmljdCA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctcmVtb3ZlLXN0cmljdCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQ7XHJcbiAgICAgICAgaWYgKGlzTmFOKG1pbikgfHwgaXNOYU4obWF4KSkgcmV0dXJuO1xyXG4gICAgICAgIGcucmVtb3ZlRnJlcXVlbmN5UmFuZ2UobmV3IENvbnRpZ3VvdXNSYW5nZShtaW4sIG1heCksIHN0cmljdCk7XHJcbiAgICAgICAgdGhpcy5hdXRvRml0KCk7XHJcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIHJlbW92ZVNpbmdsZSgpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBnID0gdGhpcy5hY3RpdmVHcm91cCgpO1xyXG4gICAgICAgIGlmICghZykgcmV0dXJuO1xyXG4gICAgICAgIGNvbnN0IHZhbCA9IHBhcnNlSW50KChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctcmVtb3ZlLXNpbmdsZS12YWwnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSwgMTApO1xyXG4gICAgICAgIGNvbnN0IHN0cmljdCA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctcmVtb3ZlLXN0cmljdCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQ7XHJcbiAgICAgICAgaWYgKGlzTmFOKHZhbCkpIHJldHVybjtcclxuICAgICAgICBnLnJlbW92ZVNpbmdsZUZyZXF1ZW5jeSh2YWwsIHN0cmljdCk7XHJcbiAgICAgICAgdGhpcy5hdXRvRml0KCk7XHJcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG1lcmdlR3JvdXAoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgZyA9IHRoaXMuYWN0aXZlR3JvdXAoKTtcclxuICAgICAgICBpZiAoIWcpIHJldHVybjtcclxuICAgICAgICBnLm1lcmdlKCk7XHJcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcclxuICAgIH1cclxuXHJcbiAgICAvKiogQ2FsbGVkIHdoZW4gdGhlIGF1dG8tbWVyZ2UgY2hlY2tib3ggdHJhbnNpdGlvbnMgdG8gY2hlY2tlZC5cclxuICAgICAqICBNZXJnZXMgYWxsIHJhbmdlcyBhbmQgYWJzb3JicyBhbGwgc2luZ2xlcyBpbnRvIHJhbmdlcy4gKi9cclxuICAgIHByaXZhdGUgdHJpZ2dlckF1dG9NZXJnZSgpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBnID0gdGhpcy5hY3RpdmVHcm91cCgpO1xyXG4gICAgICAgIGlmICghZykgcmV0dXJuO1xyXG4gICAgICAgIGNvbnN0IHByZVNpbmdsZXMgPSBnLmdldFNpbmdsZUZyZXF1ZW5jaWVzKCk7XHJcbiAgICAgICAgY29uc3QgcHJlU2VncyA9IGcuZ2V0RnJlcXVlbmN5UmFuZ2VzKCkubWFwKHIgPT4gKHsgbWluOiByLm1pbigpLCBtYXg6IHIubWF4KCkgfSkpO1xyXG4gICAgICAgIGcubWVyZ2UoKTtcclxuICAgICAgICBjb25zdCBwb3N0U2VncyA9IGcuZ2V0RnJlcXVlbmN5UmFuZ2VzKCkubWFwKHIgPT4gKHsgbWluOiByLm1pbigpLCBtYXg6IHIubWF4KCkgfSkpO1xyXG4gICAgICAgIHRoaXMuYXV0b0ZpdCgpO1xyXG4gICAgICAgIHRoaXMucmVuZGVyKCk7XHJcbiAgICAgICAgaWYgKHRoaXMuYWN0aXZlSW5kZXggIT09IG51bGwgJiYgKHByZVNlZ3MubGVuZ3RoID4gcG9zdFNlZ3MubGVuZ3RoIHx8IHByZVNpbmdsZXMubGVuZ3RoID4gMCkpIHtcclxuICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSBwcmVTZWdzLmxlbmd0aCA+IDFcclxuICAgICAgICAgICAgICAgID8gdGhpcy5jb21wdXRlRmdPdmVybGFwcyhwcmVTZWdzLCBwcmVTZWdzWzBdPy5taW4gPz8gMCwgcHJlU2Vnc1twcmVTZWdzLmxlbmd0aCAtIDFdPy5tYXggPz8gMClcclxuICAgICAgICAgICAgICAgIDogW107XHJcbiAgICAgICAgICAgIHRoaXMuc3RhcnRGZ01lcmdlQW5pbWF0aW9uKHRoaXMuYWN0aXZlSW5kZXgsIHByZVNlZ3MsIHBvc3RTZWdzLCBvdmVybGFwcywgcHJlU2luZ2xlcyk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgY2xlYXJHcm91cCgpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBnID0gdGhpcy5hY3RpdmVHcm91cCgpO1xyXG4gICAgICAgIGlmICghZykgcmV0dXJuO1xyXG4gICAgICAgIGcuY2xlYXIoKTtcclxuICAgICAgICB0aGlzLmF1dG9GaXQoKTtcclxuICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgdW5pb25Hcm91cHMoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY2hlY2tlZCA9IHRoaXMuc29ydGVkQ2hlY2tlZEluZGljZXMoKTtcclxuICAgICAgICBpZiAoY2hlY2tlZC5sZW5ndGggPCAyKSB7XHJcbiAgICAgICAgICAgIGFsZXJ0KCdDaGVjayBhdCBsZWFzdCB0d28gZ3JvdXBzIHRvIHBlcmZvcm0gVW5pb24uJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgY29uc3QgZTEgPSB0aGlzLmdyb3Vwc1tjaGVja2VkWzBdXTtcclxuICAgICAgICBjb25zdCBlMiA9IHRoaXMuZ3JvdXBzW2NoZWNrZWRbMV1dO1xyXG4gICAgICAgIHRoaXMuY3JlYXRlR3JvdXAoRnJlcXVlbmN5R3JvdXAudW5pb24oZTEuZ3JvdXAsIGUyLmdyb3VwKSwgYCR7ZTEubmFtZX0g4oiqICR7ZTIubmFtZX1gKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGludGVyc2VjdEdyb3VwcygpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBjaGVja2VkID0gdGhpcy5zb3J0ZWRDaGVja2VkSW5kaWNlcygpO1xyXG4gICAgICAgIGlmIChjaGVja2VkLmxlbmd0aCA8IDIpIHtcclxuICAgICAgICAgICAgYWxlcnQoJ0NoZWNrIGF0IGxlYXN0IHR3byBncm91cHMgdG8gcGVyZm9ybSBJbnRlcnNlY3Rpb24uJyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgY29uc3QgZTEgPSB0aGlzLmdyb3Vwc1tjaGVja2VkWzBdXTtcclxuICAgICAgICBjb25zdCBlMiA9IHRoaXMuZ3JvdXBzW2NoZWNrZWRbMV1dO1xyXG4gICAgICAgIHRoaXMuY3JlYXRlR3JvdXAoRnJlcXVlbmN5R3JvdXAuaW50ZXJzZWN0aW9uKGUxLmdyb3VwLCBlMi5ncm91cCksIGAke2UxLm5hbWV9IOKIqSAke2UyLm5hbWV9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBjaGVja0NvbnRhaW5zKCk6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGcgPSB0aGlzLmFjdGl2ZUdyb3VwKCk7XHJcbiAgICAgICAgY29uc3QgcmVzdWx0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctY29udGFpbnMtcmVzdWx0JykhO1xyXG4gICAgICAgIGlmICghZykgeyByZXN1bHRFbC50ZXh0Q29udGVudCA9ICdObyBncm91cCBzZWxlY3RlZC4nOyByZXR1cm47IH1cclxuICAgICAgICBjb25zdCB2YWwgPSBwYXJzZUludCgoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLWNvbnRhaW5zLXZhbCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlLCAxMCk7XHJcbiAgICAgICAgaWYgKGlzTmFOKHZhbCkpIHsgcmVzdWx0RWwudGV4dENvbnRlbnQgPSAnSW52YWxpZCBmcmVxdWVuY3kuJzsgcmV0dXJuOyB9XHJcbiAgICAgICAgY29uc3QgbG9vc2UgPSBnLmNvbnRhaW5zKHZhbCwgZmFsc2UpO1xyXG4gICAgICAgIGNvbnN0IHN0cmljdCA9IGcuY29udGFpbnModmFsLCB0cnVlKTtcclxuICAgICAgICByZXN1bHRFbC50ZXh0Q29udGVudCA9IGAke3ZhbH06IGxvb3NlPSR7bG9vc2V9LCBzdHJpY3Q9JHtzdHJpY3R9YDtcclxuICAgICAgICByZXN1bHRFbC5zdHlsZS5jb2xvciA9IGxvb3NlID8gJyMyZWNjNzEnIDogJyNlNzRjM2MnO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgem9vbShmYWN0b3I6IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGNlbnRlciA9ICh0aGlzLnZpZXcubWluICsgdGhpcy52aWV3Lm1heCkgLyAyO1xyXG4gICAgICAgIGNvbnN0IGhhbGZTcGFuID0gKHRoaXMudmlldy5tYXggLSB0aGlzLnZpZXcubWluKSAvIDIgKiBmYWN0b3I7XHJcbiAgICAgICAgdGhpcy52aWV3ID0geyBtaW46IGNlbnRlciAtIGhhbGZTcGFuLCBtYXg6IGNlbnRlciArIGhhbGZTcGFuIH07XHJcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGF1dG9GaXQoKTogdm9pZCB7XHJcbiAgICAgICAgLy8gRml0IHZpZXcgYWNyb3NzIGFsbCBjaGVja2VkIGdyb3VwczsgZmFsbCBiYWNrIHRvIGFjdGl2ZSBncm91cFxyXG4gICAgICAgIGNvbnN0IHRhcmdldHMgPSB0aGlzLnNvcnRlZENoZWNrZWRJbmRpY2VzKClcclxuICAgICAgICAgICAgLm1hcChpID0+IHRoaXMuZ3JvdXBzW2ldLmdyb3VwKVxyXG4gICAgICAgICAgICAuZmlsdGVyKGcgPT4gIWcuaXNFbXB0eSgpKTtcclxuICAgICAgICBjb25zdCBmYWxsYmFjayA9IHRoaXMuYWN0aXZlR3JvdXAoKTtcclxuICAgICAgICBjb25zdCBhbGwgPSB0YXJnZXRzLmxlbmd0aCA+IDAgPyB0YXJnZXRzXHJcbiAgICAgICAgICAgIDogKGZhbGxiYWNrICYmICFmYWxsYmFjay5pc0VtcHR5KCkgPyBbZmFsbGJhY2tdIDogW10pO1xyXG5cclxuICAgICAgICBpZiAoYWxsLmxlbmd0aCA9PT0gMCkgeyB0aGlzLnZpZXcgPSB7IG1pbjogMCwgbWF4OiAxMDAgfTsgcmV0dXJuOyB9XHJcblxyXG4gICAgICAgIGNvbnN0IG1pbnMgPSBhbGwubWFwKGcgPT4gZy5taW4oKSkuZmlsdGVyKHIgPT4gci5zdWNjZXNzKS5tYXAociA9PiByLnZhbHVlKTtcclxuICAgICAgICBjb25zdCBtYXhzID0gYWxsLm1hcChnID0+IGcubWF4KCkpLmZpbHRlcihyID0+IHIuc3VjY2VzcykubWFwKHIgPT4gci52YWx1ZSk7XHJcbiAgICAgICAgaWYgKG1pbnMubGVuZ3RoID09PSAwKSB7IHRoaXMudmlldyA9IHsgbWluOiAwLCBtYXg6IDEwMCB9OyByZXR1cm47IH1cclxuXHJcbiAgICAgICAgY29uc3QgbWluVmFsID0gTWF0aC5taW4oLi4ubWlucyk7XHJcbiAgICAgICAgY29uc3QgbWF4VmFsID0gTWF0aC5tYXgoLi4ubWF4cyk7XHJcbiAgICAgICAgY29uc3Qgc3BhbiA9IG1heFZhbCAtIG1pblZhbCB8fCAxMDtcclxuICAgICAgICBjb25zdCBtYXJnaW4gPSBNYXRoLm1heChzcGFuICogMC4xLCAxKTtcclxuICAgICAgICB0aGlzLnZpZXcgPSB7IG1pbjogbWluVmFsIC0gbWFyZ2luLCBtYXg6IG1heFZhbCArIG1hcmdpbiB9O1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5yZW5kZXJHcm91cExpc3QoKTtcclxuICAgICAgICB0aGlzLnJlbmRlckFsbENhbnZhc2VzKCk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSByZW5kZXJHcm91cExpc3QoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgbGlzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLWdyb3VwLWxpc3QnKSE7XHJcbiAgICAgICAgbGlzdEVsLmlubmVySFRNTCA9ICcnO1xyXG4gICAgICAgIGNvbnN0IGVkaXRpbmdOYW1lRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmctZWRpdGluZy1uYW1lJykhO1xyXG5cclxuICAgICAgICB0aGlzLmdyb3Vwcy5mb3JFYWNoKChlbnRyeSwgaWR4KSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnN0IGl0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgaXRlbS5jbGFzc05hbWUgPSAnZmctZ3JvdXAtaXRlbSc7XHJcbiAgICAgICAgICAgIGlmIChpZHggPT09IHRoaXMuYWN0aXZlSW5kZXgpIGl0ZW0uY2xhc3NMaXN0LmFkZCgnc2VsZWN0ZWQtcHJpbWFyeScpO1xyXG5cclxuICAgICAgICAgICAgLy8gQ2hlY2tib3ggZm9yIG11bHRpLXZpc3VhbGl6YXRpb24gc2VsZWN0aW9uXHJcbiAgICAgICAgICAgIGNvbnN0IGNiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcclxuICAgICAgICAgICAgY2IudHlwZSA9ICdjaGVja2JveCc7XHJcbiAgICAgICAgICAgIGNiLmNsYXNzTmFtZSA9ICdmZy1ncm91cC1jYic7XHJcbiAgICAgICAgICAgIGNiLmNoZWNrZWQgPSB0aGlzLmNoZWNrZWRJbmRpY2VzLmhhcyhpZHgpO1xyXG4gICAgICAgICAgICBjYi50aXRsZSA9ICdDaGVjayB0byBzaG93IGluIHZpc3VhbGl6YXRpb24nO1xyXG4gICAgICAgICAgICBjYi5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoY2IuY2hlY2tlZCkgdGhpcy5jaGVja2VkSW5kaWNlcy5hZGQoaWR4KTtcclxuICAgICAgICAgICAgICAgIGVsc2UgdGhpcy5jaGVja2VkSW5kaWNlcy5kZWxldGUoaWR4KTtcclxuICAgICAgICAgICAgICAgIHRoaXMuYXV0b0ZpdCgpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXIoKTtcclxuICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICAvLyBOYW1lIOKAlCBjbGljayB0byBzZXQgYWN0aXZlIGZvciBlZGl0aW5nLCBkYmxjbGljayB0byByZW5hbWVcclxuICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbnB1dCcpO1xyXG4gICAgICAgICAgICBsYWJlbC50eXBlID0gJ3RleHQnO1xyXG4gICAgICAgICAgICBsYWJlbC5jbGFzc05hbWUgPSAnZmctZ3JvdXAtbGFiZWwnO1xyXG4gICAgICAgICAgICBsYWJlbC52YWx1ZSA9IGVudHJ5Lm5hbWU7XHJcbiAgICAgICAgICAgIGxhYmVsLnRpdGxlID0gJ0NsaWNrIHRvIHNlbGVjdCBmb3IgZWRpdGluZzsgZG91YmxlLWNsaWNrIHRvIHJlbmFtZSc7XHJcbiAgICAgICAgICAgIGxhYmVsLnJlYWRPbmx5ID0gdHJ1ZTtcclxuICAgICAgICAgICAgbGFiZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmFjdGl2ZUluZGV4ID0gaWR4O1xyXG4gICAgICAgICAgICAgICAgdGhpcy5yZW5kZXIoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIGxhYmVsLmFkZEV2ZW50TGlzdGVuZXIoJ2RibGNsaWNrJywgKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgbGFiZWwucmVhZE9ubHkgPSBmYWxzZTtcclxuICAgICAgICAgICAgICAgIGxhYmVsLmZvY3VzKCk7XHJcbiAgICAgICAgICAgICAgICBsYWJlbC5zZWxlY3QoKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIGxhYmVsLmFkZEV2ZW50TGlzdGVuZXIoJ2JsdXInLCAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBlbnRyeS5uYW1lID0gbGFiZWwudmFsdWUudHJpbSgpIHx8IGVudHJ5Lm5hbWU7XHJcbiAgICAgICAgICAgICAgICBsYWJlbC5yZWFkT25seSA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgbGFiZWwuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicpIGxhYmVsLmJsdXIoKTtcclxuICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICAvLyBNZXRhIGJhZGdlXHJcbiAgICAgICAgICAgIGNvbnN0IG1ldGEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XHJcbiAgICAgICAgICAgIG1ldGEuY2xhc3NOYW1lID0gJ2ZnLWdyb3VwLW1ldGEnO1xyXG4gICAgICAgICAgICBjb25zdCBwciA9IGVudHJ5Lmdyb3VwLmdldFBvaW50UmFuZ2VzKCkubGVuZ3RoO1xyXG4gICAgICAgICAgICBjb25zdCByYyA9IGVudHJ5Lmdyb3VwLmdldEZyZXF1ZW5jeVJhbmdlQ291bnQoKTtcclxuICAgICAgICAgICAgY29uc3Qgc2MgPSBlbnRyeS5ncm91cC5nZXRTaW5nbGVGcmVxdWVuY3lDb3VudCgpO1xyXG4gICAgICAgICAgICBtZXRhLnRleHRDb250ZW50ID0gYFI6JHtyY30ke3ByID4gMCA/IGAgUDoke3ByfWAgOiAnJ30gUzoke3NjfWA7XHJcblxyXG4gICAgICAgICAgICAvLyBQZXItZ3JvdXAgQXV0by1tZXJnZSBjaGVja2JveFxyXG4gICAgICAgICAgICBjb25zdCBhbUxhYmVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbGFiZWwnKTtcclxuICAgICAgICAgICAgYW1MYWJlbC5jbGFzc05hbWUgPSAnZmctZ3JvdXAtYXV0b21lcmdlLWxhYmVsJztcclxuICAgICAgICAgICAgYW1MYWJlbC50aXRsZSA9ICdBdXRvLW1lcmdlOiBuZXcgcmFuZ2VzIGFuZCBzaW5nbGVzIGFyZSBtZXJnZWQgaW1tZWRpYXRlbHknO1xyXG4gICAgICAgICAgICBjb25zdCBhbUNiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcclxuICAgICAgICAgICAgYW1DYi50eXBlID0gJ2NoZWNrYm94JztcclxuICAgICAgICAgICAgYW1DYi5jbGFzc05hbWUgPSAnZmctZ3JvdXAtYXV0b21lcmdlLWNiJztcclxuICAgICAgICAgICAgYW1DYi5jaGVja2VkID0gZW50cnkuYXV0b01lcmdlO1xyXG4gICAgICAgICAgICBhbUNiLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcclxuICAgICAgICAgICAgICAgIGVudHJ5LmF1dG9NZXJnZSA9IGFtQ2IuY2hlY2tlZDtcclxuICAgICAgICAgICAgICAgIGlmIChhbUNiLmNoZWNrZWQpIHtcclxuICAgICAgICAgICAgICAgICAgICAvLyBBY3RpdmF0ZSB0aGlzIGdyb3VwIGFuZCB0cmlnZ2VyIGltbWVkaWF0ZSBtZXJnZVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuYWN0aXZlSW5kZXggPSBpZHg7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50cmlnZ2VyQXV0b01lcmdlKCk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICBhbUxhYmVsLmFwcGVuZENoaWxkKGFtQ2IpO1xyXG4gICAgICAgICAgICBhbUxhYmVsLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKCcg4oeEJykpO1xyXG5cclxuICAgICAgICAgICAgaXRlbS5hcHBlbmRDaGlsZChjYik7XHJcbiAgICAgICAgICAgIGl0ZW0uYXBwZW5kQ2hpbGQobGFiZWwpO1xyXG4gICAgICAgICAgICBpdGVtLmFwcGVuZENoaWxkKG1ldGEpO1xyXG4gICAgICAgICAgICBpdGVtLmFwcGVuZENoaWxkKGFtTGFiZWwpO1xyXG4gICAgICAgICAgICBsaXN0RWwuYXBwZW5kQ2hpbGQoaXRlbSk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGVkaXRpbmdOYW1lRWwudGV4dENvbnRlbnQgPSB0aGlzLmFjdGl2ZUluZGV4ICE9PSBudWxsXHJcbiAgICAgICAgICAgID8gdGhpcy5ncm91cHNbdGhpcy5hY3RpdmVJbmRleF0ubmFtZSA6ICfigJQnO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgcmVuZGVyQWxsQ2FudmFzZXMoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZnLWNhbnZhc2VzLWNvbnRhaW5lcicpITtcclxuICAgICAgICBjb250YWluZXIuaW5uZXJIVE1MID0gJyc7XHJcblxyXG4gICAgICAgIGNvbnN0IGNoZWNrZWQgPSB0aGlzLnNvcnRlZENoZWNrZWRJbmRpY2VzKCk7XHJcbiAgICAgICAgdGhpcy5jYW52YXNNYXAuY2xlYXIoKTtcclxuICAgICAgICBpZiAoY2hlY2tlZC5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgY29uc3QgbXNnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xyXG4gICAgICAgICAgICBtc2cuc3R5bGUuY3NzVGV4dCA9ICdjb2xvcjojNjY2O3BhZGRpbmc6MXJlbTsnO1xyXG4gICAgICAgICAgICBtc2cudGV4dENvbnRlbnQgPSAnQ2hlY2sgb25lIG9yIG1vcmUgZ3JvdXBzIHRvIHZpc3VhbGl6ZSB0aGVtLic7XHJcbiAgICAgICAgICAgIGNvbnRhaW5lci5hcHBlbmRDaGlsZChtc2cpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjaGVja2VkLmZvckVhY2goaWR4ID0+IHtcclxuICAgICAgICAgICAgY29uc3QgZW50cnkgPSB0aGlzLmdyb3Vwc1tpZHhdO1xyXG5cclxuICAgICAgICAgICAgY29uc3QgYmxvY2sgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgYmxvY2suY2xhc3NOYW1lID0gJ2ZnLWNhbnZhcy1ibG9jayc7XHJcblxyXG4gICAgICAgICAgICBjb25zdCBoZWFkZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgaGVhZGVyLmNsYXNzTmFtZSA9ICdmZy1jYW52YXMtYmxvY2staGVhZGVyJztcclxuICAgICAgICAgICAgaGVhZGVyLnRleHRDb250ZW50ID0gaWR4ID09PSB0aGlzLmFjdGl2ZUluZGV4XHJcbiAgICAgICAgICAgICAgICA/IGAke2VudHJ5Lm5hbWV9ICDinI8gKGVkaXRpbmcpYCA6IGVudHJ5Lm5hbWU7XHJcblxyXG4gICAgICAgICAgICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcclxuICAgICAgICAgICAgY2FudmFzLndpZHRoID0gODAwO1xyXG4gICAgICAgICAgICBjYW52YXMuaGVpZ2h0ID0gMjAwO1xyXG5cclxuICAgICAgICAgICAgY29uc3QgbnVtZXJpYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgICAgICAgICBudW1lcmljLmNsYXNzTmFtZSA9ICdudW1lcmljLXJlc3VsdCc7XHJcbiAgICAgICAgICAgIG51bWVyaWMuc3R5bGUubWFyZ2luVG9wID0gJzAuNXJlbSc7XHJcbiAgICAgICAgICAgIG51bWVyaWMudGV4dENvbnRlbnQgPSBlbnRyeS5ncm91cC5pc0VtcHR5KCkgPyAnZW1wdHknIDogZW50cnkuZ3JvdXAudG9TdHJpbmcoKTtcclxuXHJcbiAgICAgICAgICAgIGJsb2NrLmFwcGVuZENoaWxkKGhlYWRlcik7XHJcbiAgICAgICAgICAgIGJsb2NrLmFwcGVuZENoaWxkKGNhbnZhcyk7XHJcbiAgICAgICAgICAgIGJsb2NrLmFwcGVuZENoaWxkKG51bWVyaWMpO1xyXG4gICAgICAgICAgICBjb250YWluZXIuYXBwZW5kQ2hpbGQoYmxvY2spO1xyXG5cclxuICAgICAgICAgICAgdGhpcy5kcmF3R3JvdXBDYW52YXMoY2FudmFzLCBlbnRyeS5ncm91cCk7XHJcbiAgICAgICAgICAgIHRoaXMuY2FudmFzTWFwLnNldChpZHgsIHsgY2FudmFzLCBudW1lcmljIH0pO1xyXG4gICAgICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignbW91c2Vkb3duJywgKGUpID0+IHRoaXMub25Hcm91cENhbnZhc01vdXNlRG93bihlLCBpZHgpKTtcclxuICAgICAgICAgICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlbW92ZScsIChlKSA9PiB0aGlzLm9uR3JvdXBDYW52YXNNb3VzZU1vdmUoZSwgaWR4KSk7XHJcbiAgICAgICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgKGUpID0+IHRoaXMub25Hcm91cENhbnZhc01vdXNlVXAoZSwgaWR4KSk7XHJcbiAgICAgICAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWxlYXZlJywgKGUpID0+IHRoaXMub25Hcm91cENhbnZhc01vdXNlVXAoZSwgaWR4KSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBvbkdyb3VwQ2FudmFzTW91c2VEb3duKGU6IE1vdXNlRXZlbnQsIGdyb3VwSWR4OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBjYW52YXMgPSBlLnRhcmdldCBhcyBIVE1MQ2FudmFzRWxlbWVudDtcclxuICAgICAgICBjb25zdCByZWN0ID0gY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xyXG4gICAgICAgIGNvbnN0IHNjYWxlWCA9IGNhbnZhcy53aWR0aCAvIHJlY3Qud2lkdGg7XHJcbiAgICAgICAgY29uc3Qgc2NhbGVZID0gY2FudmFzLmhlaWdodCAvIHJlY3QuaGVpZ2h0O1xyXG4gICAgICAgIGNvbnN0IG1vdXNlWCA9IChlLmNsaWVudFggLSByZWN0LmxlZnQpICogc2NhbGVYO1xyXG4gICAgICAgIGNvbnN0IG1vdXNlWSA9IChlLmNsaWVudFkgLSByZWN0LnRvcCkgKiBzY2FsZVk7XHJcblxyXG4gICAgICAgIGNvbnN0IHBhZGRpbmcgPSA1MDtcclxuICAgICAgICBjb25zdCBjYW52YXNXaWR0aCA9IGNhbnZhcy53aWR0aCAtIDIgKiBwYWRkaW5nO1xyXG4gICAgICAgIGNvbnN0IHsgbWluOiB2TWluLCBtYXg6IHZNYXggfSA9IHRoaXMudmlldztcclxuICAgICAgICBjb25zdCBzcGFuID0gdk1heCAtIHZNaW4gfHwgMTtcclxuICAgICAgICBjb25zdCBzY2FsZSA9IGNhbnZhc1dpZHRoIC8gc3BhbjtcclxuICAgICAgICBjb25zdCByYXdWYWx1ZSA9IHZNaW4gKyAobW91c2VYIC0gcGFkZGluZykgLyBzY2FsZTtcclxuICAgICAgICBjb25zdCBzbmFwcGVkVmFsdWUgPSBNYXRoLnJvdW5kKHJhd1ZhbHVlKTtcclxuXHJcbiAgICAgICAgLy8gT25seSBhY3Qgb24gdGhlIGFjdGl2ZSBncm91cCdzIGNhbnZhcyBmb3IgZHJhdyBvcGVyYXRpb25zXHJcbiAgICAgICAgaWYgKGUuY3RybEtleSkge1xyXG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgICAgIC8vIE11c3QgaGF2ZSBhbiBhY3RpdmUgZ3JvdXBcclxuICAgICAgICAgICAgaWYgKHRoaXMuYWN0aXZlSW5kZXggPT09IG51bGwpIHtcclxuICAgICAgICAgICAgICAgIGFsZXJ0KCdDbGljayBhIGdyb3VwIHJvdyB0byBzZWxlY3QgaXQgZm9yIGVkaXRpbmcgZmlyc3QuJyk7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgLy8g4pSA4pSAIEN0cmwrU2hpZnQrQ2xpY2s6IGFkZCBzaW5nbGUgZnJlcXVlbmN5IOKUgOKUgFxyXG4gICAgICAgICAgICBpZiAoZS5zaGlmdEtleSkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZyA9IHRoaXMuZ3JvdXBzW3RoaXMuYWN0aXZlSW5kZXhdLmdyb3VwO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgYXV0b01lcmdlID0gdGhpcy5hY3RpdmVJbmRleCAhPT0gbnVsbCAmJiB0aGlzLmdyb3Vwc1t0aGlzLmFjdGl2ZUluZGV4XS5hdXRvTWVyZ2U7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBwcmVTaW5nbGVzQ3RybCA9IGcuZ2V0U2luZ2xlRnJlcXVlbmNpZXMoKTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHByZVNlZ3NDdHJsID0gZy5nZXRGcmVxdWVuY3lSYW5nZXMoKS5tYXAociA9PiAoeyBtaW46IHIubWluKCksIG1heDogci5tYXgoKSB9KSk7XHJcbiAgICAgICAgICAgICAgICBnLmFkZFNpbmdsZUZyZXF1ZW5jeShzbmFwcGVkVmFsdWUsIGF1dG9NZXJnZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmF1dG9GaXQoKTtcclxuICAgICAgICAgICAgICAgIHRoaXMucmVuZGVyKCk7XHJcbiAgICAgICAgICAgICAgICBpZiAoYXV0b01lcmdlICYmIHRoaXMuYWN0aXZlSW5kZXggIT09IG51bGwpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBwb3N0U2Vnc0N0cmwgPSBnLmdldEZyZXF1ZW5jeVJhbmdlcygpLm1hcChyID0+ICh7IG1pbjogci5taW4oKSwgbWF4OiByLm1heCgpIH0pKTtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBvdmVybGFwc0N0cmwgPSB0aGlzLmNvbXB1dGVGZ092ZXJsYXBzKHByZVNlZ3NDdHJsLCBzbmFwcGVkVmFsdWUsIHNuYXBwZWRWYWx1ZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgYWJzb3JiZWRTaW5nbGVzID0gWy4uLnByZVNpbmdsZXNDdHJsLCBzbmFwcGVkVmFsdWVdO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChvdmVybGFwc0N0cmwubGVuZ3RoID4gMCB8fCBhYnNvcmJlZFNpbmdsZXMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0RmdNZXJnZUFuaW1hdGlvbih0aGlzLmFjdGl2ZUluZGV4LCBwcmVTZWdzQ3RybCwgcG9zdFNlZ3NDdHJsLCBvdmVybGFwc0N0cmwsIGFic29yYmVkU2luZ2xlcyk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIC8vIOKUgOKUgCBDdHJsK0RyYWc6IHN0YXJ0IGRyYXdpbmcgYSBuZXcgcmFuZ2Ug4pSA4pSAXHJcbiAgICAgICAgICAgIHRoaXMuZmdJc0RyYXdpbmcgPSB0cnVlO1xyXG4gICAgICAgICAgICB0aGlzLmZnRHJhd0dyb3VwSWR4ID0gdGhpcy5hY3RpdmVJbmRleDtcclxuICAgICAgICAgICAgdGhpcy5mZ0RyYXdTdGFydFZhbHVlID0gc25hcHBlZFZhbHVlO1xyXG4gICAgICAgICAgICB0aGlzLmZnR2hvc3QgPSB7IG1pbjogc25hcHBlZFZhbHVlLCBtYXg6IHNuYXBwZWRWYWx1ZSB9O1xyXG4gICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2Nyb3NzaGFpcic7XHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHJlZiA9IHRoaXMuY2FudmFzTWFwLmdldChncm91cElkeCk7XHJcbiAgICAgICAgICAgICAgICBpZiAocmVmKSB0aGlzLmRyYXdHcm91cENhbnZhcyhyZWYuY2FudmFzLCB0aGlzLmdyb3Vwc1tncm91cElkeF0uZ3JvdXAsIHRoaXMuZmdHaG9zdCk7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIC8vIFNob3cgZmxvYXRpbmcgdmFsdWUgYXQgY3Vyc29yXHJcbiAgICAgICAgICAgIGlmICh0aGlzLmZnVmFsdWVGbG9hdCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQudGV4dENvbnRlbnQgPSBzbmFwcGVkVmFsdWUudG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtlLmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgLy8g4pSA4pSAIERvY3VtZW50LWxldmVsIHRyYWNraW5nOiBjb250aW51ZXMgcGFzdCBjYW52YXMgZWRnZSDilIDilIBcclxuICAgICAgICAgICAgY29uc3QgZmdjID0gY2FudmFzO1xyXG4gICAgICAgICAgICBjb25zdCBhY3RpdmVJZHggPSB0aGlzLmFjdGl2ZUluZGV4O1xyXG4gICAgICAgICAgICB0aGlzLl9mZ0RyYXdNb3ZlID0gKGV2OiBNb3VzZUV2ZW50KSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuZmdJc0RyYXdpbmcgfHwgdGhpcy5mZ0RyYXdTdGFydFZhbHVlID09PSBudWxsKSByZXR1cm47XHJcbiAgICAgICAgICAgICAgICBjb25zdCByID0gZmdjLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc3ggPSBmZ2Mud2lkdGggLyByLndpZHRoO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgbXggPSAoZXYuY2xpZW50WCAtIHIubGVmdCkgKiBzeDsgLy8gYWxsb3dlZCB0byBiZSA8IDAgb3IgPiBmZ2Mud2lkdGhcclxuICAgICAgICAgICAgICAgIGNvbnN0IGNhbnZhc1cgPSBmZ2Mud2lkdGggLSAyICogNTA7XHJcbiAgICAgICAgICAgICAgICBjb25zdCB7IG1pbjogdk1pbiwgbWF4OiB2TWF4IH0gPSB0aGlzLnZpZXc7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBzcCA9IHZNYXggLSB2TWluIHx8IDE7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBzYyA9IGNhbnZhc1cgLyBzcDtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHJhdyA9IHZNaW4gKyAobXggLSA1MCkgLyBzYztcclxuICAgICAgICAgICAgICAgIGNvbnN0IHNucCA9IE1hdGgucm91bmQocmF3KTtcclxuICAgICAgICAgICAgICAgIC8vIEF1dG8tZXhwYW5kIHZpZXdcclxuICAgICAgICAgICAgICAgIGlmIChzbnAgPCB0aGlzLnZpZXcubWluIHx8IHNucCA+IHRoaXMudmlldy5tYXgpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBtYXJnaW4gPSBNYXRoLm1heCgodGhpcy52aWV3Lm1heCAtIHRoaXMudmlldy5taW4pICogMC4xLCA1KTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnZpZXcgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG1pbjogTWF0aC5taW4odGhpcy52aWV3Lm1pbiwgc25wIC0gbWFyZ2luKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgbWF4OiBNYXRoLm1heCh0aGlzLnZpZXcubWF4LCBzbnAgKyBtYXJnaW4pLFxyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBjb25zdCBsbyA9IE1hdGgubWluKHRoaXMuZmdEcmF3U3RhcnRWYWx1ZSwgc25wKTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IGhpID0gTWF0aC5tYXgodGhpcy5mZ0RyYXdTdGFydFZhbHVlLCBzbnApO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5mZ0dob3N0ID0geyBtaW46IGxvLCBtYXg6IGhpIH07XHJcbiAgICAgICAgICAgICAgICBjb25zdCByZWYgPSB0aGlzLmNhbnZhc01hcC5nZXQoZ3JvdXBJZHgpO1xyXG4gICAgICAgICAgICAgICAgaWYgKHJlZikgdGhpcy5kcmF3R3JvdXBDYW52YXMocmVmLmNhbnZhcywgdGhpcy5ncm91cHNbZ3JvdXBJZHhdLmdyb3VwLCB0aGlzLmZnR2hvc3QpO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB0aGlzLl9mZ0RyYXdVcCA9ICgpID0+IHtcclxuICAgICAgICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNlbW92ZScsIHRoaXMuX2ZnRHJhd01vdmUhKTtcclxuICAgICAgICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCB0aGlzLl9mZ0RyYXdVcCEpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fZmdEcmF3TW92ZSA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9mZ0RyYXdVcCA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5mZ0lzRHJhd2luZyAmJiB0aGlzLmZnR2hvc3QgIT09IG51bGwgJiYgYWN0aXZlSWR4ICE9PSBudWxsKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgZyA9IHRoaXMuZ3JvdXBzW2FjdGl2ZUlkeF0uZ3JvdXA7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeyBtaW4sIG1heCB9ID0gdGhpcy5mZ0dob3N0O1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGF1dG9NZXJnZSA9IGFjdGl2ZUlkeCAhPT0gbnVsbCAmJiB0aGlzLmdyb3Vwc1thY3RpdmVJZHhdLmF1dG9NZXJnZTtcclxuICAgICAgICAgICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoYXV0b01lcmdlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwcmVTaW5nbGVzID0gZy5nZXRTaW5nbGVGcmVxdWVuY2llcygpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJlU2VncyA9IGcuZ2V0RnJlcXVlbmN5UmFuZ2VzKCkubWFwKHIgPT4gKHsgbWluOiByLm1pbigpLCBtYXg6IHIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcHMgPSB0aGlzLmNvbXB1dGVGZ092ZXJsYXBzKHByZVNlZ3MsIG1pbiwgbWF4KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGcuYWRkRnJlcXVlbmN5UmFuZ2UobmV3IENvbnRpZ3VvdXNSYW5nZShtaW4sIG1heCksIGF1dG9NZXJnZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwb3N0U2VncyA9IGcuZ2V0RnJlcXVlbmN5UmFuZ2VzKCkubWFwKHIgPT4gKHsgbWluOiByLm1pbigpLCBtYXg6IHIubWF4KCkgfSkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5hdXRvRml0KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG92ZXJsYXBzLmxlbmd0aCA+IDAgfHwgcHJlU2luZ2xlcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zdGFydEZnTWVyZ2VBbmltYXRpb24oYWN0aXZlSWR4LCBwcmVTZWdzLCBwb3N0U2Vncywgb3ZlcmxhcHMsIHByZVNpbmdsZXMpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZy5hZGRGcmVxdWVuY3lSYW5nZShuZXcgQ29udGlndW91c1JhbmdlKG1pbiwgbWF4KSwgZmFsc2UpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5hdXRvRml0KCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlcigpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgfSBjYXRjaCB7IC8qIGlnbm9yZSBkZWdlbmVyYXRlICovIH1cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHRoaXMuZmdJc0RyYXdpbmcgPSBmYWxzZTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZmdEcmF3R3JvdXBJZHggPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5mZ0RyYXdTdGFydFZhbHVlID0gbnVsbDtcclxuICAgICAgICAgICAgICAgIHRoaXMuZmdHaG9zdCA9IG51bGw7XHJcbiAgICAgICAgICAgICAgICBmZ2Muc3R5bGUuY3Vyc29yID0gJ2RlZmF1bHQnO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZW1vdmUnLCB0aGlzLl9mZ0RyYXdNb3ZlKTtcclxuICAgICAgICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIHRoaXMuX2ZnRHJhd1VwKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgZyA9IHRoaXMuZ3JvdXBzW2dyb3VwSWR4XS5ncm91cDtcclxuICAgICAgICBjb25zdCByYW5nZXMgPSBnLmdldEZyZXF1ZW5jeVJhbmdlcygpO1xyXG4gICAgICAgIGNvbnN0IHBvaW50UmFuZ2VzID0gZy5nZXRQb2ludFJhbmdlcygpO1xyXG4gICAgICAgIGNvbnN0IHNpbmdsZXMgPSBnLmdldFNpbmdsZUZyZXF1ZW5jaWVzKCk7XHJcblxyXG4gICAgICAgIGNvbnN0IHJvd0hlaWdodCA9IDQwO1xyXG5cclxuICAgICAgICBsZXQgcm93SWR4ID0gMDtcclxuXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByYW5nZXMubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgY29uc3QgciA9IHJhbmdlc1tpXTtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHggKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0YXJ0WCA9IHBhZGRpbmcgKyAoci5taW4oKSAtIHZNaW4pICogc2NhbGU7XHJcbiAgICAgICAgICAgIGNvbnN0IGVuZFggPSBwYWRkaW5nICsgKHIubWF4KCkgLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBpZiAoTWF0aC5hYnMobW91c2VZIC0geSkgPCAxNSkge1xyXG4gICAgICAgICAgICAgICAgaWYgKE1hdGguYWJzKG1vdXNlWCAtIHN0YXJ0WCkgPCAxMCB8fCBNYXRoLmFicyhtb3VzZVggLSBlbmRYKSA8IDEwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmRyYWdHcm91cElkeCA9IGdyb3VwSWR4O1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ1Jvd1R5cGUgPSAncmFuZ2UnO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0hhbmRsZSA9IE1hdGguYWJzKG1vdXNlWCAtIHN0YXJ0WCkgPD0gTWF0aC5hYnMobW91c2VYIC0gZW5kWCkgPyAnbWluJyA6ICdtYXgnO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0N1cnJlbnRNaW4gPSByLm1pbigpO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0N1cnJlbnRNYXggPSByLm1heCgpO1xyXG4gICAgICAgICAgICAgICAgICAgIGNhbnZhcy5zdHlsZS5jdXJzb3IgPSAnZXctcmVzaXplJztcclxuICAgICAgICAgICAgICAgICAgICAvLyBTaG93IGZsb2F0aW5nIHZhbHVlIGF0IGN1cnNvciBmb3IgaGFuZGxlIGRyYWdcclxuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5mZ1ZhbHVlRmxvYXQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQudGV4dENvbnRlbnQgPSAodGhpcy5kcmFnSGFuZGxlID09PSAnbWluJyA/IHIubWluKCkgOiByLm1heCgpKS50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5sZWZ0ID0gYCR7ZS5jbGllbnRYICsgMTZ9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtlLmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgcm93SWR4Kys7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBvaW50UmFuZ2VzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHIgPSBwb2ludFJhbmdlc1tpXTtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHggKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHggPSBwYWRkaW5nICsgKHIubWluKCkgLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBpZiAoTWF0aC5hYnMobW91c2VZIC0geSkgPCAxNSAmJiBNYXRoLmFicyhtb3VzZVggLSB4KSA8IDEyKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kcmFnR3JvdXBJZHggPSBncm91cElkeDtcclxuICAgICAgICAgICAgICAgIHRoaXMuZHJhZ1Jvd1R5cGUgPSAncG9pbnRSYW5nZSc7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRyYWdIYW5kbGUgPSAnbWluJztcclxuICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0N1cnJlbnRNaW4gPSByLm1pbigpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kcmFnQ3VycmVudE1heCA9IHIubWF4KCk7XHJcbiAgICAgICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2V3LXJlc2l6ZSc7XHJcbiAgICAgICAgICAgICAgICAvLyBTaG93IGZsb2F0aW5nIHZhbHVlIGF0IGN1cnNvciBmb3IgaGFuZGxlIGRyYWdcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmZnVmFsdWVGbG9hdCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnRleHRDb250ZW50ID0gci5taW4oKS50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQuc3R5bGUudG9wID0gYCR7ZS5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJvd0lkeCsrO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHNpbmdsZXMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJvd0lkeCAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgaWYgKE1hdGguYWJzKG1vdXNlWSAtIHkpIDwgMTUpIHtcclxuICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2luZ2xlcy5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHggPSBwYWRkaW5nICsgKHNpbmdsZXNbaV0gLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChNYXRoLmFicyhtb3VzZVggLSB4KSA8IDEwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0dyb3VwSWR4ID0gZ3JvdXBJZHg7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ1Jvd1R5cGUgPSAnc2luZ2xlJztcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5kcmFnSGFuZGxlID0gJ21pbic7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0N1cnJlbnRNaW4gPSBzaW5nbGVzW2ldO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmRyYWdDdXJyZW50TWF4ID0gc2luZ2xlc1tpXTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2FudmFzLnN0eWxlLmN1cnNvciA9ICdldy1yZXNpemUnO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBTaG93IGZsb2F0aW5nIHZhbHVlIGF0IGN1cnNvciBmb3Igc2luZ2xlIGRyYWdcclxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuZmdWYWx1ZUZsb2F0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHNpbmdsZXNbaV0udG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtlLmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgb25Hcm91cENhbnZhc01vdXNlTW92ZShlOiBNb3VzZUV2ZW50LCBncm91cElkeDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY2FudmFzID0gZS50YXJnZXQgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XHJcbiAgICAgICAgY29uc3QgcmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcclxuICAgICAgICBjb25zdCBzY2FsZVggPSBjYW52YXMud2lkdGggLyByZWN0LndpZHRoO1xyXG4gICAgICAgIGNvbnN0IHNjYWxlWSA9IGNhbnZhcy5oZWlnaHQgLyByZWN0LmhlaWdodDtcclxuICAgICAgICBjb25zdCBtb3VzZVggPSAoZS5jbGllbnRYIC0gcmVjdC5sZWZ0KSAqIHNjYWxlWDtcclxuICAgICAgICBjb25zdCBtb3VzZVkgPSAoZS5jbGllbnRZIC0gcmVjdC50b3ApICogc2NhbGVZO1xyXG5cclxuICAgICAgICBjb25zdCBwYWRkaW5nID0gNTA7XHJcbiAgICAgICAgY29uc3QgY2FudmFzV2lkdGggPSBjYW52YXMud2lkdGggLSAyICogcGFkZGluZztcclxuICAgICAgICBjb25zdCB7IG1pbjogdk1pbiwgbWF4OiB2TWF4IH0gPSB0aGlzLnZpZXc7XHJcbiAgICAgICAgY29uc3Qgc3BhbiA9IHZNYXggLSB2TWluIHx8IDE7XHJcbiAgICAgICAgY29uc3Qgc2NhbGUgPSBjYW52YXNXaWR0aCAvIHNwYW47XHJcblxyXG4gICAgICAgIC8vIOKUgOKUgCBEcmF3IG1vZGU6IGRvY3VtZW50IGhhbmRsZXIgdHJhY2tzOyBqdXN0IGtlZXAgY3Vyc29yIGNvcnJlY3Qg4pSA4pSAXHJcbiAgICAgICAgaWYgKHRoaXMuZmdJc0RyYXdpbmcpIHtcclxuICAgICAgICAgICAgY2FudmFzLnN0eWxlLmN1cnNvciA9ICdjcm9zc2hhaXInO1xyXG4gICAgICAgICAgICAvLyBVcGRhdGUgZmxvYXRpbmcgdmFsdWUgYXQgY3Vyc29yIGR1cmluZyBkcmF3XHJcbiAgICAgICAgICAgIGlmICh0aGlzLmZnVmFsdWVGbG9hdCAmJiB0aGlzLmZnR2hvc3QpIHtcclxuICAgICAgICAgICAgICAgIC8vIFNob3cgdGhlIHZhbHVlIGJlaW5nIGRyYXduIChtYXggb2YgZ2hvc3QpXHJcbiAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHRoaXMuZmdHaG9zdC5tYXgudG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtlLmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuaXNEcmFnZ2luZyB8fCB0aGlzLmRyYWdHcm91cElkeCAhPT0gZ3JvdXBJZHgpIHtcclxuICAgICAgICAgICAgLy8gVXBkYXRlIGhvdmVyIGN1cnNvclxyXG4gICAgICAgICAgICBpZiAoZS5jdHJsS2V5KSB7XHJcbiAgICAgICAgICAgICAgICBjYW52YXMuc3R5bGUuY3Vyc29yID0gJ2Nyb3NzaGFpcic7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgY29uc3QgZyA9IHRoaXMuZ3JvdXBzW2dyb3VwSWR4XS5ncm91cDtcclxuICAgICAgICAgICAgY29uc3QgcmFuZ2VzID0gZy5nZXRGcmVxdWVuY3lSYW5nZXMoKTtcclxuICAgICAgICAgICAgY29uc3QgcG9pbnRSYW5nZXMgPSBnLmdldFBvaW50UmFuZ2VzKCk7XHJcbiAgICAgICAgICAgIGNvbnN0IHNpbmdsZXMgPSBnLmdldFNpbmdsZUZyZXF1ZW5jaWVzKCk7XHJcbiAgICAgICAgICAgIGNvbnN0IHJvd0hlaWdodCA9IDQwO1xyXG5cclxuICAgICAgICAgICAgbGV0IGhvdmVySGFuZGxlID0gZmFsc2U7XHJcbiAgICAgICAgICAgIGxldCByb3dJZHggPSAwO1xyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IHIgb2YgcmFuZ2VzKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJvd0lkeCsrICogcm93SGVpZ2h0O1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc3RhcnRYID0gcGFkZGluZyArIChyLm1pbigpIC0gdk1pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IGVuZFggPSBwYWRkaW5nICsgKHIubWF4KCkgLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICAgICAgaWYgKE1hdGguYWJzKG1vdXNlWSAtIHkpIDwgMTUgJiYgKE1hdGguYWJzKG1vdXNlWCAtIHN0YXJ0WCkgPCAxMCB8fCBNYXRoLmFicyhtb3VzZVggLSBlbmRYKSA8IDEwKSkge1xyXG4gICAgICAgICAgICAgICAgICAgIGhvdmVySGFuZGxlID0gdHJ1ZTsgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKCFob3ZlckhhbmRsZSkge1xyXG4gICAgICAgICAgICAgICAgZm9yIChjb25zdCByIG9mIHBvaW50UmFuZ2VzKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHgrKyAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCB4ID0gcGFkZGluZyArIChyLm1pbigpIC0gdk1pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoTWF0aC5hYnMobW91c2VZIC0geSkgPCAxNSAmJiBNYXRoLmFicyhtb3VzZVggLSB4KSA8IDEyKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGhvdmVySGFuZGxlID0gdHJ1ZTsgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmICghaG92ZXJIYW5kbGUgJiYgc2luZ2xlcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJvd0lkeCAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgICAgIGlmIChNYXRoLmFicyhtb3VzZVkgLSB5KSA8IDE1KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZm9yIChjb25zdCBmIG9mIHNpbmdsZXMpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgeCA9IHBhZGRpbmcgKyAoZiAtIHZNaW4pICogc2NhbGU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChNYXRoLmFicyhtb3VzZVggLSB4KSA8IDEwKSB7IGhvdmVySGFuZGxlID0gdHJ1ZTsgYnJlYWs7IH1cclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgY2FudmFzLnN0eWxlLmN1cnNvciA9IGhvdmVySGFuZGxlID8gJ2V3LXJlc2l6ZScgOiAnZGVmYXVsdCc7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmRyYWdDdXJyZW50TWluID09PSBudWxsIHx8IHRoaXMuZHJhZ0N1cnJlbnRNYXggPT09IG51bGwpIHJldHVybjtcclxuXHJcbiAgICAgICAgY29uc3QgcmF3VmFsdWUgPSB2TWluICsgKG1vdXNlWCAtIHBhZGRpbmcpIC8gc2NhbGU7XHJcbiAgICAgICAgY29uc3Qgc25hcHBlZFZhbHVlID0gTWF0aC5yb3VuZChyYXdWYWx1ZSk7XHJcblxyXG4gICAgICAgIGlmIChzbmFwcGVkVmFsdWUgPCB0aGlzLnZpZXcubWluIHx8IHNuYXBwZWRWYWx1ZSA+IHRoaXMudmlldy5tYXgpIHtcclxuICAgICAgICAgICAgY29uc3QgbWFyZ2luID0gTWF0aC5tYXgoKHRoaXMudmlldy5tYXggLSB0aGlzLnZpZXcubWluKSAqIDAuMSwgNSk7XHJcbiAgICAgICAgICAgIHRoaXMudmlldyA9IHtcclxuICAgICAgICAgICAgICAgIG1pbjogTWF0aC5taW4odGhpcy52aWV3Lm1pbiwgc25hcHBlZFZhbHVlIC0gbWFyZ2luKSxcclxuICAgICAgICAgICAgICAgIG1heDogTWF0aC5tYXgodGhpcy52aWV3Lm1heCwgc25hcHBlZFZhbHVlICsgbWFyZ2luKSxcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IGcgPSB0aGlzLmdyb3Vwc1t0aGlzLmRyYWdHcm91cElkeCFdLmdyb3VwO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5kcmFnUm93VHlwZSA9PT0gJ3JhbmdlJykge1xyXG4gICAgICAgICAgICBjb25zdCByYW5nZXMgPSBnLmdldEZyZXF1ZW5jeVJhbmdlcygpO1xyXG4gICAgICAgICAgICBjb25zdCBjdXJNaW4gPSB0aGlzLmRyYWdDdXJyZW50TWluO1xyXG4gICAgICAgICAgICBjb25zdCBjdXJNYXggPSB0aGlzLmRyYWdDdXJyZW50TWF4O1xyXG4gICAgICAgICAgICBjb25zdCByID0gcmFuZ2VzLmZpbmQociA9PiByLm1pbigpID09PSBjdXJNaW4gJiYgci5tYXgoKSA9PT0gY3VyTWF4KTtcclxuICAgICAgICAgICAgaWYgKCFyKSB7IHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlOyByZXR1cm47IH1cclxuICAgICAgICAgICAgbGV0IG5ld01pbiA9IHIubWluKCk7XHJcbiAgICAgICAgICAgIGxldCBuZXdNYXggPSByLm1heCgpO1xyXG4gICAgICAgICAgICBpZiAodGhpcy5kcmFnSGFuZGxlID09PSAnbWluJykge1xyXG4gICAgICAgICAgICAgICAgbmV3TWluID0gTWF0aC5taW4oc25hcHBlZFZhbHVlLCBuZXdNYXgpO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgbmV3TWF4ID0gTWF0aC5tYXgoc25hcHBlZFZhbHVlLCBuZXdNaW4pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgICAgICBnLnJlbW92ZUZyZXF1ZW5jeVJhbmdlKHIsIHRydWUpO1xyXG4gICAgICAgICAgICAgICAgZy5hZGRGcmVxdWVuY3lSYW5nZShuZXcgQ29udGlndW91c1JhbmdlKG5ld01pbiwgbmV3TWF4KSwgZmFsc2UpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kcmFnQ3VycmVudE1pbiA9IG5ld01pbjtcclxuICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0N1cnJlbnRNYXggPSBuZXdNYXg7XHJcbiAgICAgICAgICAgICAgICAvLyBTaG93IGZsb2F0aW5nIHZhbHVlIGF0IGN1cnNvciBmb3IgcmFuZ2UgZHJhZ1xyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZmdWYWx1ZUZsb2F0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQudGV4dENvbnRlbnQgPSAodGhpcy5kcmFnSGFuZGxlID09PSAnbWluJyA/IG5ld01pbiA6IG5ld01heCkudG9TdHJpbmcoKTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5sZWZ0ID0gYCR7ZS5jbGllbnRYICsgMTZ9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLnRvcCA9IGAke2UuY2xpZW50WSAtIDI0fXB4YDtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSBjYXRjaCB7IC8qIGtlZXAgb2xkIHN0YXRlIG9uIGVycm9yICovIH1cclxuXHJcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmRyYWdSb3dUeXBlID09PSAncG9pbnRSYW5nZScpIHtcclxuICAgICAgICAgICAgY29uc3QgcG9pbnRSYW5nZXMgPSBnLmdldFBvaW50UmFuZ2VzKCk7XHJcbiAgICAgICAgICAgIGNvbnN0IGN1clZhbCA9IHRoaXMuZHJhZ0N1cnJlbnRNaW47XHJcbiAgICAgICAgICAgIGNvbnN0IHIgPSBwb2ludFJhbmdlcy5maW5kKHIgPT4gci5taW4oKSA9PT0gY3VyVmFsKTtcclxuICAgICAgICAgICAgaWYgKCFyKSB7IHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlOyByZXR1cm47IH1cclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIGcucmVtb3ZlRnJlcXVlbmN5UmFuZ2UociwgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICBnLmFkZEZyZXF1ZW5jeVJhbmdlKG5ldyBDb250aWd1b3VzUmFuZ2Uoc25hcHBlZFZhbHVlLCBzbmFwcGVkVmFsdWUpLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRyYWdDdXJyZW50TWluID0gc25hcHBlZFZhbHVlO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5kcmFnQ3VycmVudE1heCA9IHNuYXBwZWRWYWx1ZTtcclxuICAgICAgICAgICAgICAgIC8vIFNob3cgZmxvYXRpbmcgdmFsdWUgYXQgY3Vyc29yIGZvciBwb2ludFJhbmdlIGRyYWdcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmZnVmFsdWVGbG9hdCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnRleHRDb250ZW50ID0gc25hcHBlZFZhbHVlLnRvU3RyaW5nKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQuc3R5bGUubGVmdCA9IGAke2UuY2xpZW50WCArIDE2fXB4YDtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC5zdHlsZS50b3AgPSBgJHtlLmNsaWVudFkgLSAyNH1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gY2F0Y2ggeyAvKiBrZWVwIG9sZCBzdGF0ZSAqLyB9XHJcblxyXG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5kcmFnUm93VHlwZSA9PT0gJ3NpbmdsZScpIHtcclxuICAgICAgICAgICAgY29uc3Qgc2luZ2xlcyA9IGcuZ2V0U2luZ2xlRnJlcXVlbmNpZXMoKTtcclxuICAgICAgICAgICAgY29uc3QgY3VyVmFsID0gdGhpcy5kcmFnQ3VycmVudE1pbiE7XHJcbiAgICAgICAgICAgIGlmICghc2luZ2xlcy5pbmNsdWRlcyhjdXJWYWwpKSB7IHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlOyByZXR1cm47IH1cclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIGcucmVtb3ZlU2luZ2xlRnJlcXVlbmN5KGN1clZhbCwgdHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICBnLmFkZFNpbmdsZUZyZXF1ZW5jeShzbmFwcGVkVmFsdWUsIGZhbHNlKTtcclxuICAgICAgICAgICAgICAgIHRoaXMuZHJhZ0N1cnJlbnRNaW4gPSBzbmFwcGVkVmFsdWU7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRyYWdDdXJyZW50TWF4ID0gc25hcHBlZFZhbHVlO1xyXG4gICAgICAgICAgICAgICAgLy8gU2hvdyBmbG9hdGluZyB2YWx1ZSBhdCBjdXJzb3IgZm9yIHNpbmdsZSBkcmFnXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5mZ1ZhbHVlRmxvYXQpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmZnVmFsdWVGbG9hdC50ZXh0Q29udGVudCA9IHNuYXBwZWRWYWx1ZS50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmxlZnQgPSBgJHtlLmNsaWVudFggKyAxNn1weGA7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5mZ1ZhbHVlRmxvYXQuc3R5bGUudG9wID0gYCR7ZS5jbGllbnRZIC0gMjR9cHhgO1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9IGNhdGNoIHsgLyoga2VlcCBvbGQgc3RhdGUgKi8gfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gUmVkcmF3IG9ubHkgdGhpcyBjYW52YXMgdG8gYXZvaWQgcmVjcmVhdGluZyBhbGwgY2FudmFzZXMgbWlkLWRyYWdcclxuICAgICAgICBjb25zdCByZWYgPSB0aGlzLmNhbnZhc01hcC5nZXQoZ3JvdXBJZHgpO1xyXG4gICAgICAgIGlmIChyZWYpIHtcclxuICAgICAgICAgICAgdGhpcy5kcmF3R3JvdXBDYW52YXMocmVmLmNhbnZhcywgZyk7XHJcbiAgICAgICAgICAgIHJlZi5udW1lcmljLnRleHRDb250ZW50ID0gZy5pc0VtcHR5KCkgPyAnZW1wdHknIDogZy50b1N0cmluZygpO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIG9uR3JvdXBDYW52YXNNb3VzZVVwKGU6IE1vdXNlRXZlbnQsIGdyb3VwSWR4OiBudW1iZXIpOiB2b2lkIHtcclxuICAgICAgICAvLyBEcmF3IGZpbmFsaXphdGlvbiBpcyBvd25lZCBieSB0aGUgZG9jdW1lbnQgbW91c2V1cCBoYW5kbGVyIHJlZ2lzdGVyZWQgYXQgZHJhdyBzdGFydC5cclxuICAgICAgICBpZiAodGhpcy5pc0RyYWdnaW5nKSB7XHJcbiAgICAgICAgICAgIChlLnRhcmdldCBhcyBIVE1MQ2FudmFzRWxlbWVudCkuc3R5bGUuY3Vyc29yID0gJ2RlZmF1bHQnO1xyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcclxuICAgICAgICB0aGlzLmRyYWdHcm91cElkeCA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5kcmFnUm93VHlwZSA9IG51bGw7XHJcbiAgICAgICAgdGhpcy5kcmFnSGFuZGxlID0gbnVsbDtcclxuICAgICAgICB0aGlzLmRyYWdDdXJyZW50TWluID0gbnVsbDtcclxuICAgICAgICB0aGlzLmRyYWdDdXJyZW50TWF4ID0gbnVsbDtcclxuICAgICAgICAvLyBIaWRlIGZsb2F0aW5nIHZhbHVlXHJcbiAgICAgICAgaWYgKHRoaXMuZmdWYWx1ZUZsb2F0KSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmdWYWx1ZUZsb2F0LnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIERvbid0IGNhbmNlbCBmZ0lzRHJhd2luZyBoZXJlIOKAlCBkb2N1bWVudCBoYW5kbGVyIG93bnMgdGhhdCBsaWZlY3ljbGUuXHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBjb21wdXRlRmdPdmVybGFwcyggICAgICAgIGV4aXN0aW5nU2VnczogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT4sXHJcbiAgICAgICAgbmV3TWluOiBudW1iZXIsIG5ld01heDogbnVtYmVyXHJcbiAgICApOiBBcnJheTx7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9PiB7XHJcbiAgICAgICAgY29uc3Qgb3ZlcmxhcHM6IEFycmF5PHsgbWluOiBudW1iZXI7IG1heDogbnVtYmVyIH0+ID0gW107XHJcbiAgICAgICAgZm9yIChjb25zdCBzZWcgb2YgZXhpc3RpbmdTZWdzKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGxvID0gTWF0aC5tYXgoc2VnLm1pbiwgbmV3TWluKTtcclxuICAgICAgICAgICAgY29uc3QgaGkgPSBNYXRoLm1pbihzZWcubWF4LCBuZXdNYXgpO1xyXG4gICAgICAgICAgICBpZiAobG8gPD0gaGkpIG92ZXJsYXBzLnB1c2goeyBtaW46IGxvLCBtYXg6IGhpIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gb3ZlcmxhcHM7XHJcbiAgICB9XHJcblxyXG4gICAgcHJpdmF0ZSBzdGFydEZnTWVyZ2VBbmltYXRpb24oXHJcbiAgICAgICAgZ3JvdXBJZHg6IG51bWJlcixcclxuICAgICAgICBwcmVTZWdtZW50czogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT4sXHJcbiAgICAgICAgcG9zdFNlZ21lbnRzOiBBcnJheTx7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9PixcclxuICAgICAgICBvdmVybGFwczogQXJyYXk8eyBtaW46IG51bWJlcjsgbWF4OiBudW1iZXIgfT4sXHJcbiAgICAgICAgcHJlU2luZ2xlczogbnVtYmVyW10gPSBbXVxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMuZmdNZXJnZUFuaW0pIGNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMuZmdNZXJnZUFuaW0ucmFmSGFuZGxlKTtcclxuXHJcbiAgICAgICAgY29uc3QgYW5pbSA9IHsgZ3JvdXBJZHgsIHByZVNlZ21lbnRzLCBwb3N0U2VnbWVudHMsIG92ZXJsYXBzLCBwcmVTaW5nbGVzLCBzdGFydFRpbWU6IHBlcmZvcm1hbmNlLm5vdygpLCBkdXJhdGlvbjogMTAwMCwgcmFmSGFuZGxlOiAwIH07XHJcbiAgICAgICAgdGhpcy5mZ01lcmdlQW5pbSA9IGFuaW07XHJcblxyXG4gICAgICAgIGNvbnN0IHRpY2sgPSAobm93OiBudW1iZXIpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgdCA9IE1hdGgubWluKChub3cgLSBhbmltLnN0YXJ0VGltZSkgLyBhbmltLmR1cmF0aW9uLCAxKTtcclxuICAgICAgICAgICAgY29uc3QgcmVmID0gdGhpcy5jYW52YXNNYXAuZ2V0KGdyb3VwSWR4KTtcclxuICAgICAgICAgICAgaWYgKHJlZikge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgZyA9IHRoaXMuZ3JvdXBzW2dyb3VwSWR4XT8uZ3JvdXA7XHJcbiAgICAgICAgICAgICAgICBpZiAoZykge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJhd0dyb3VwQ2FudmFzKHJlZi5jYW52YXMsIGcsIHVuZGVmaW5lZCwgdCk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKHQgPCAxKSB7XHJcbiAgICAgICAgICAgICAgICBhbmltLnJhZkhhbmRsZSA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZmdNZXJnZUFuaW0gPSBudWxsO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmVmMiA9IHRoaXMuY2FudmFzTWFwLmdldChncm91cElkeCk7XHJcbiAgICAgICAgICAgICAgICBpZiAocmVmMikge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGcgPSB0aGlzLmdyb3Vwc1tncm91cElkeF0/Lmdyb3VwO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChnKSB0aGlzLmRyYXdHcm91cENhbnZhcyhyZWYyLmNhbnZhcywgZyk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9O1xyXG4gICAgICAgIGFuaW0ucmFmSGFuZGxlID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgZHJhd0ZnTWVyZ2VPdmVybGF5KFxyXG4gICAgICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxyXG4gICAgICAgIHZNaW46IG51bWJlciwgdk1heDogbnVtYmVyLFxyXG4gICAgICAgIHQ6IG51bWJlclxyXG4gICAgKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmZnTWVyZ2VBbmltKSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgeyBwb3N0U2VnbWVudHMsIG92ZXJsYXBzLCBwcmVTaW5nbGVzIH0gPSB0aGlzLmZnTWVyZ2VBbmltO1xyXG4gICAgICAgIGNvbnN0IHBhZGRpbmcgPSA1MDtcclxuICAgICAgICBjb25zdCByb3dIZWlnaHQgPSA0MDtcclxuICAgICAgICBjb25zdCBjYW52YXNXaWR0aCA9IGN0eC5jYW52YXMud2lkdGggLSAyICogcGFkZGluZztcclxuICAgICAgICBjb25zdCBzcGFuID0gdk1heCAtIHZNaW4gfHwgMTtcclxuICAgICAgICBjb25zdCBzY2FsZSA9IGNhbnZhc1dpZHRoIC8gc3BhbjtcclxuICAgICAgICBjb25zdCB0b1ggPSAodjogbnVtYmVyKSA9PiBwYWRkaW5nICsgKHYgLSB2TWluKSAqIHNjYWxlO1xyXG5cclxuICAgICAgICAvLyBMZXJwOiBicmlnaHQgb3JhbmdlICgyNTUsMTIwLDApIOKGkiBub3JtYWwgYmx1ZSAoNzQsMTQ0LDIyNilcclxuICAgICAgICBjb25zdCByID0gTWF0aC5yb3VuZCgyNTUgKyAoNzQgIC0gMjU1KSAqIHQpO1xyXG4gICAgICAgIGNvbnN0IGcgPSBNYXRoLnJvdW5kKDEyMCArICgxNDQgLSAxMjApICogdCk7XHJcbiAgICAgICAgY29uc3QgYiA9IE1hdGgucm91bmQoICAwICsgKDIyNiAtICAgMCkgKiB0KTtcclxuICAgICAgICBjb25zdCBjb2xvciA9IGByZ2IoJHtyfSwke2d9LCR7Yn0pYDtcclxuXHJcbiAgICAgICAgY3R4LnNhdmUoKTtcclxuXHJcbiAgICAgICAgLy8gQW5pbWF0ZSByYW5nZSBvdmVybGFwIHpvbmVzXHJcbiAgICAgICAgZm9yIChjb25zdCBvdiBvZiBvdmVybGFwcykge1xyXG4gICAgICAgICAgICBjb25zdCByb3dJZHggPSBwb3N0U2VnbWVudHMuZmluZEluZGV4KHBzID0+IHBzLm1pbiA8PSBvdi5taW4gJiYgcHMubWF4ID49IG92Lm1heCk7XHJcbiAgICAgICAgICAgIGlmIChyb3dJZHggPT09IC0xKSBjb250aW51ZTtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHggKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHgxID0gdG9YKG92Lm1pbik7XHJcbiAgICAgICAgICAgIGNvbnN0IHgyID0gdG9YKG92Lm1heCk7XHJcbiAgICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9yO1xyXG4gICAgICAgICAgICBjdHgubGluZVdpZHRoID0gNDtcclxuICAgICAgICAgICAgY3R4LmxpbmVDYXAgPSAncm91bmQnO1xyXG4gICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7IGN0eC5tb3ZlVG8oeDEsIHkpOyBjdHgubGluZVRvKHgyLCB5KTsgY3R4LnN0cm9rZSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gQW5pbWF0ZSBhYnNvcmJlZCBzaW5nbGVzOiBkcmF3IGEgZG90IGF0IHRoZWlyIHBvc2l0aW9uIGluIHRoZSBwb3N0LXNlZ21lbnQgcm93XHJcbiAgICAgICAgLy8gTGVycDogYnJpZ2h0IGdyZWVuICg0NiwyMDQsMTEzKSDihpIgbm9ybWFsIG9yYW5nZSBoYW5kbGUgKDI0MywxNTYsMTgpXHJcbiAgICAgICAgY29uc3Qgc3IgPSBNYXRoLnJvdW5kKDQ2ICArICgyNDMgLSA0NikgICogdCk7XHJcbiAgICAgICAgY29uc3Qgc2cgPSBNYXRoLnJvdW5kKDIwNCArICgxNTYgLSAyMDQpICogdCk7XHJcbiAgICAgICAgY29uc3Qgc2IgPSBNYXRoLnJvdW5kKDExMyArICggMTggLSAxMTMpICogdCk7XHJcbiAgICAgICAgY29uc3Qgc2luZ2xlQ29sb3IgPSBgcmdiKCR7c3J9LCR7c2d9LCR7c2J9KWA7XHJcbiAgICAgICAgY29uc3QgcmFkaXVzID0gTWF0aC5yb3VuZCg4IC0gMSAqIHQpOyAvLyBzaHJpbmtzIHNsaWdodGx5IGFzIGl0IHNldHRsZXNcclxuICAgICAgICBmb3IgKGNvbnN0IGYgb2YgcHJlU2luZ2xlcykge1xyXG4gICAgICAgICAgICBjb25zdCByb3dJZHggPSBwb3N0U2VnbWVudHMuZmluZEluZGV4KHBzID0+IHBzLm1pbiA8PSBmICYmIHBzLm1heCA+PSBmKTtcclxuICAgICAgICAgICAgaWYgKHJvd0lkeCA9PT0gLTEpIGNvbnRpbnVlOyAvLyB3YXNuJ3QgYWJzb3JiZWQgaW50byBhbnkgcmFuZ2VcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHggKiByb3dIZWlnaHQ7XHJcbiAgICAgICAgICAgIGNvbnN0IHggPSB0b1goZik7XHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSBzaW5nbGVDb2xvcjtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHguYXJjKHgsIHksIHJhZGl1cywgMCwgMiAqIE1hdGguUEkpOyBjdHguZmlsbCgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY3R4LnJlc3RvcmUoKTtcclxuICAgIH1cclxuXHJcbiAgICBwcml2YXRlIGRyYXdHcm91cENhbnZhcyhjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50LCBnOiBGcmVxdWVuY3lHcm91cCwgZ2hvc3Q/OiB7IG1pbjogbnVtYmVyOyBtYXg6IG51bWJlciB9LCBhbmltVD86IG51bWJlcik6IHZvaWQge1xyXG4gICAgICAgIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xyXG4gICAgICAgIGlmICghY3R4KSByZXR1cm47XHJcblxyXG4gICAgICAgIGNvbnN0IHBhZGRpbmcgPSA1MDtcclxuICAgICAgICBjb25zdCByb3dIZWlnaHQgPSA0MDtcclxuICAgICAgICBjb25zdCByYW5nZXMgPSBnLmdldEZyZXF1ZW5jeVJhbmdlcygpO1xyXG4gICAgICAgIGNvbnN0IHBvaW50UmFuZ2VzID0gZy5nZXRQb2ludFJhbmdlcygpO1xyXG4gICAgICAgIGNvbnN0IHNpbmdsZXMgPSBnLmdldFNpbmdsZUZyZXF1ZW5jaWVzKCk7XHJcbiAgICAgICAgY29uc3QgZ2hvc3RSb3cgPSBnaG9zdCAhPT0gdW5kZWZpbmVkID8gMSA6IDA7XHJcbiAgICAgICAgY29uc3Qgcm93Q291bnQgPSByYW5nZXMubGVuZ3RoICsgcG9pbnRSYW5nZXMubGVuZ3RoICsgKHNpbmdsZXMubGVuZ3RoID4gMCA/IDEgOiAwKSArIGdob3N0Um93IHx8IDE7XHJcbiAgICAgICAgY29uc3QgcmVxdWlyZWRIZWlnaHQgPSBwYWRkaW5nICogMiArIHJvd0NvdW50ICogcm93SGVpZ2h0O1xyXG4gICAgICAgIGlmIChjYW52YXMuaGVpZ2h0ICE9PSByZXF1aXJlZEhlaWdodCkgY2FudmFzLmhlaWdodCA9IHJlcXVpcmVkSGVpZ2h0O1xyXG5cclxuICAgICAgICBjdHguY2xlYXJSZWN0KDAsIDAsIGNhbnZhcy53aWR0aCwgY2FudmFzLmhlaWdodCk7XHJcblxyXG4gICAgICAgIGlmIChnLmlzRW1wdHkoKSAmJiAhZ2hvc3QpIHtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjNjY2JztcclxuICAgICAgICAgICAgY3R4LmZvbnQgPSAnMTRweCBzYW5zLXNlcmlmJztcclxuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KCdHcm91cCBpcyBlbXB0eS4gQ3RybCtkcmFnIG9uIGNhbnZhcyB0byBkcmF3IGEgcmFuZ2UuJywgcGFkZGluZywgcGFkZGluZyk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGNvbnN0IHsgbWluOiB2TWluLCBtYXg6IHZNYXggfSA9IHRoaXMudmlldztcclxuICAgICAgICBjb25zdCBjYW52YXNXaWR0aCA9IGNhbnZhcy53aWR0aCAtIDIgKiBwYWRkaW5nO1xyXG4gICAgICAgIGNvbnN0IHNwYW4gPSB2TWF4IC0gdk1pbiB8fCAxO1xyXG4gICAgICAgIGNvbnN0IHNjYWxlID0gY2FudmFzV2lkdGggLyBzcGFuO1xyXG5cclxuICAgICAgICB0aGlzLmRyYXdHcmlkKGN0eCwgdk1pbiwgdk1heCk7XHJcblxyXG4gICAgICAgIGlmIChyb3dDb3VudCA+IDEpIHtcclxuICAgICAgICAgICAgY3R4LnNhdmUoKTtcclxuICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTYwLDE2MCwxNjAsMC4zKSc7XHJcbiAgICAgICAgICAgIGN0eC5saW5lV2lkdGggPSAwLjU7XHJcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcm93Q291bnQgLSAxOyBpKyspIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHNlcFkgPSBwYWRkaW5nICsgKGkgKyAwLjUpICogcm93SGVpZ2h0O1xyXG4gICAgICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHgubW92ZVRvKDAsIHNlcFkpOyBjdHgubGluZVRvKGNhbnZhcy53aWR0aCwgc2VwWSk7IGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBjdHgucmVzdG9yZSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IHJvd0lkeCA9IDA7XHJcblxyXG4gICAgICAgIHJhbmdlcy5mb3JFYWNoKHIgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJvd0lkeCsrICogcm93SGVpZ2h0O1xyXG4gICAgICAgICAgICBjb25zdCBzdGFydFggPSBwYWRkaW5nICsgKHIubWluKCkgLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjb25zdCBlbmRYID0gcGFkZGluZyArIChyLm1heCgpIC0gdk1pbikgKiBzY2FsZTtcclxuICAgICAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyM0YTkwZTInOyBjdHgubGluZVdpZHRoID0gMjtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHgubW92ZVRvKHN0YXJ0WCwgeSk7IGN0eC5saW5lVG8oZW5kWCwgeSk7IGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZjM5YzEyJztcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHguYXJjKHN0YXJ0WCwgeSwgNywgMCwgMiAqIE1hdGguUEkpOyBjdHguZmlsbCgpO1xyXG4gICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7IGN0eC5hcmMoZW5kWCwgeSwgNywgMCwgMiAqIE1hdGguUEkpOyBjdHguZmlsbCgpO1xyXG4gICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNlOGU4ZTgnOyBjdHguZm9udCA9ICcxMnB4IHNhbnMtc2VyaWYnO1xyXG4gICAgICAgICAgICBjdHguZmlsbFRleHQoYFske3IubWluKCl9LCAke3IubWF4KCl9XWAsIHN0YXJ0WCwgeSAtIDEyKTtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcG9pbnRSYW5nZXMuZm9yRWFjaChyID0+IHtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHgrKyAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgY29uc3QgeCA9IHBhZGRpbmcgKyAoci5taW4oKSAtIHZNaW4pICogc2NhbGU7XHJcbiAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2YzOWMxMic7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTsgY3R4LmFyYyh4LCB5LCA4LCAwLCAyICogTWF0aC5QSSk7IGN0eC5maWxsKCk7XHJcbiAgICAgICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjNGE5MGUyJzsgY3R4LmxpbmVXaWR0aCA9IDI7XHJcbiAgICAgICAgICAgIGN0eC5iZWdpblBhdGgoKTsgY3R4LmFyYyh4LCB5LCA0LCAwLCAyICogTWF0aC5QSSk7IGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZThlOGU4JzsgY3R4LmZvbnQgPSAnMTJweCBzYW5zLXNlcmlmJztcclxuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KGB7JHtyLm1pbigpfX1gLCB4IC0gMTAsIHkgLSAxNCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGlmIChzaW5nbGVzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgY29uc3QgeSA9IHBhZGRpbmcgKyByb3dJZHgrKyAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgc2luZ2xlcy5mb3JFYWNoKGYgPT4ge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgeCA9IHBhZGRpbmcgKyAoZiAtIHZNaW4pICogc2NhbGU7XHJcbiAgICAgICAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzJlY2M3MSc7IGN0eC5saW5lV2lkdGggPSAyO1xyXG4gICAgICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHgubW92ZVRvKHgsIHkgLSA4KTsgY3R4LmxpbmVUbyh4LCB5ICsgOCk7IGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzJlY2M3MSc7IGN0eC5mb250ID0gJzExcHggc2Fucy1zZXJpZic7XHJcbiAgICAgICAgICAgICAgICBjdHguZmlsbFRleHQoYCR7Zn1gLCB4IC0gOCwgeSAtIDEyKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBEcmF3IGdob3N0IChkcmFnLWNyZWF0ZSBwcmV2aWV3KSBvbiB0aGUgbmV4dCByb3dcclxuICAgICAgICBpZiAoZ2hvc3QgIT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgICAgICBjb25zdCB5ID0gcGFkZGluZyArIHJvd0lkeCAqIHJvd0hlaWdodDtcclxuICAgICAgICAgICAgY29uc3Qgc3RhcnRYID0gcGFkZGluZyArIChnaG9zdC5taW4gLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjb25zdCBlbmRYID0gcGFkZGluZyArIChnaG9zdC5tYXggLSB2TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjdHguc2F2ZSgpO1xyXG4gICAgICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2EwZDhmZic7XHJcbiAgICAgICAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xyXG4gICAgICAgICAgICBjdHguc2V0TGluZURhc2goWzYsIDNdKTtcclxuICAgICAgICAgICAgY3R4Lmdsb2JhbEFscGhhID0gMC43NTtcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHgubW92ZVRvKHN0YXJ0WCwgeSk7IGN0eC5saW5lVG8oZW5kWCwgeSk7IGN0eC5zdHJva2UoKTtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjYTBkOGZmJztcclxuICAgICAgICAgICAgY3R4LmJlZ2luUGF0aCgpOyBjdHguYXJjKHN0YXJ0WCwgeSwgNywgMCwgMiAqIE1hdGguUEkpOyBjdHguZmlsbCgpO1xyXG4gICAgICAgICAgICBjdHguYmVnaW5QYXRoKCk7IGN0eC5hcmMoZW5kWCwgeSwgNywgMCwgMiAqIE1hdGguUEkpOyBjdHguZmlsbCgpO1xyXG4gICAgICAgICAgICBjdHguc2V0TGluZURhc2goW10pO1xyXG4gICAgICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNhMGQ4ZmYnOyBjdHguZm9udCA9ICcxMnB4IHNhbnMtc2VyaWYnO1xyXG4gICAgICAgICAgICBjdHguZmlsbFRleHQoYFske2dob3N0Lm1pbn0sICR7Z2hvc3QubWF4fV1gLCBzdGFydFgsIHkgLSAxMik7XHJcbiAgICAgICAgICAgIGN0eC5yZXN0b3JlKCk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBEcmF3IG1lcmdlIGFuaW1hdGlvbiBvdmVybGF5XHJcbiAgICAgICAgaWYgKGFuaW1UICE9PSB1bmRlZmluZWQpIHRoaXMuZHJhd0ZnTWVyZ2VPdmVybGF5KGN0eCwgdk1pbiwgdk1heCwgYW5pbVQpO1xyXG4gICAgfVxyXG5cclxuICAgIHByaXZhdGUgZHJhd0dyaWQoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHZpZXdNaW46IG51bWJlciwgdmlld01heDogbnVtYmVyKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgcGFkZGluZyA9IDUwO1xyXG4gICAgICAgIGNvbnN0IGNhbnZhc1dpZHRoID0gY3R4LmNhbnZhcy53aWR0aCAtIDIgKiBwYWRkaW5nO1xyXG4gICAgICAgIGNvbnN0IHNwYW4gPSB2aWV3TWF4IC0gdmlld01pbjtcclxuICAgICAgICBpZiAoc3BhbiA8PSAwKSByZXR1cm47XHJcbiAgICAgICAgY29uc3Qgc2NhbGUgPSBjYW52YXNXaWR0aCAvIHNwYW47XHJcbiAgICAgICAgY29uc3QgZ3JpZENvdW50ID0gMTA7XHJcbiAgICAgICAgY29uc3QgaW50ZXJ2YWwgPSBNYXRoLmNlaWwoc3BhbiAvIGdyaWRDb3VudCk7XHJcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xyXG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjMzMzJzsgY3R4LmxpbmVXaWR0aCA9IDAuNTtcclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSBncmlkQ291bnQ7IGkrKykge1xyXG4gICAgICAgICAgICBjb25zdCB2YWwgPSB2aWV3TWluICsgaSAqIGludGVydmFsO1xyXG4gICAgICAgICAgICBjb25zdCB4ID0gcGFkZGluZyArICh2YWwgLSB2aWV3TWluKSAqIHNjYWxlO1xyXG4gICAgICAgICAgICBjdHgubW92ZVRvKHgsIDApOyBjdHgubGluZVRvKHgsIGN0eC5jYW52YXMuaGVpZ2h0KTtcclxuICAgICAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjODg4JzsgY3R4LmZvbnQgPSAnMTFweCBzYW5zLXNlcmlmJztcclxuICAgICAgICAgICAgY3R4LmZpbGxUZXh0KHZhbC50b0ZpeGVkKDApLCB4IC0gMTAsIDE0KTtcclxuICAgICAgICB9XHJcbiAgICAgICAgY3R4LnN0cm9rZSgpO1xyXG4gICAgfVxyXG59XHJcblxyXG5uZXcgQXBwTWFuYWdlcigpO1xyXG5cclxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9