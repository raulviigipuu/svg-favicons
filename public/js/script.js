'use strict';

// =========================
// Constants & DOM References
// =========================
const DEFAULT_EMOJI = '🙂';

let faviconLink = null;
let emojiInput = null;
let emojiPreview = null;
let mockTabIcon = null;
let faviconCode = null;
let copyButton = null;
let copyFeedback = null;
let categoryTabsContainer = null;
let emojiCategoriesContainer = null;

let copyTimeoutId = null;
let activeCategory = 'Smileys & Emotion';
let selectedEmojiButton = null;

// =========================
// Emoji Data
// =========================

// Provides grouped emoji presets for the picker UI and removes duplicate entries
// so each emoji appears only once per category.
function getEmojiCategories() {
    const raw = {
        'Smileys & Emotion': ['😀', '😁', '😂', '😃', '😄', '😅', '😆', '😇', '😈', '😉', '😊', '😋', '😌', '😍', '😎', '😏', '😐', '😑', '😒', '😓', '😔', '😕', '😖', '😗', '😘', '😙', '😚', '😛', '😜', '😝', '😞', '😟', '😠', '😡', '😢', '😣', '😤', '😥', '😦', '😧', '😨', '😩', '😪', '😫', '😬', '😭', '😮', '😯', '😰', '😱', '😲', '😳', '😴', '😵', '😶', '😷', '😸', '😹', '😺', '😻', '😼', '😽', '😾', '😿', '🙀', '🙁', '🙂', '🙃', '🙄', '🙅', '🙆', '🙇', '🙈', '🙉', '🙊', '🙋', '🙌', '🙍', '🙎', '🙏', '🤐', '🫠', '👾'],
        'People & Body': ['👀', '👁️', '👂', '🦻', '👃', '👄', '👅', '👤', '👥', '👦', '👧', '👨', '👩', '👶', '👵', '👴', '👷', '💂', '👳', '👮', '👲', '🧕', '🧔', '👱', '👱‍♀️', '👱‍♂️', '🧑', '🧑‍🎄', '👼', '🎅', '🤶', '🧑‍🚀', '🧑‍⚕️', '🧑‍🎓', '🧑‍🏫', '🧑‍⚖️', '🧑‍🌾', '🧑‍🍳', '🧑‍🚒', '🧑‍✈️', '💁', '🙋', '🙇', '🤦', '🤷', '🧏', '🙌', '👏', '👐', '🤝', '👍', '👎', '👊', '✊', '🤛', '🤜', '🤲', '🙏', '💪', '🦵', '🦶', '👣', '🧠', '🫀', '🫁', '🦷', '🦴'],
        'Animals & Nature': ['🐵', '🐒', '🦍', '🐶', '🐕', '🐩', '🐺', '🦊', '🦝', '🐱', '🐈', '🦁', '🐯', '🐅', '🐆', '🐴', '🐎', '🦄', '🐮', '🐂', '🐃', '🐄', '🐷', '🐖', '🐗', '🐽', '🐏', '🐑', '🐐', '🐪', '🐫', '🦙', '🦒', '🐘', '🦏', '🦛', '🐭', '🐁', '🐀', '🐹', '🐰', '🐇', '🐿️', '🦇', '🐻', '🐨', '🐼', '🐾', '🦃', '🐔', '🐓', '🐣', '🐤', '🐥', '🐦', '🐧', '🕊️', '🦅', '🦆', '🦉', '🐸', '🐊', '🐢', '🦎', '🐍', '🐲', '🐉', '🐳', '🐋', '🐬', '🐟', '🐠', '🐡', '🐙', '🐚', '🦀', '🦐', '🦑', '🦈', '🦋', '🐌', '🐛', '🐜', '🐝', '🐞', '🕷️', '🕸️', '🦂', '💐', '🌸', '💮', '🏵️', '🌹', '🥀', '🌺', '🌻', '🌼', '🌷', '🌱', '🌲', '🌳', '🌴', '🌵', '🌾', '🌿', '☘️', '🍀', '🍁', '🍂', '🍃', '☀️', '☁️', '⛅', '☂️', '☔', '⛈️', '❄️', '☃️', '🌤️', '🌥️', '🌦️', '🌩️', '🌨️'],
        'Food & Drink': ['🍇', '🍈', '🍉', '🍊', '🍋', '🍌', '🍍', '🥭', '🍎', '🍏', '🍐', '🍑', '🍒', '🍓', '🫐', '🥝', '🍅', '🍆', '🥑', '🥒', '🥕', '🌽', '🌶️', '🥔', '🥦', '🥬', '🧄', '🧅', '🥜', '🌰', '🍄', '🍞', '🥐', '🥖', '🥨', '🥯', '🥞', '🧇', '🍳', '🍔', '🍕', '🌭', '🥪', '🌮', '🌯', '🥙', '🫔', '🍟', '🍗', '🍖', '🥩', '🥓', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥟', '🍦', '🍧', '🍨', '🧁', '🍩', '🍪', '🎂', '🍰', '🍫', '🍬', '🍭', '🍮', '🍯', '🥛', '🍼', '☕', '🫖', '🍵', '🍶', '🍾', '🍷', '🍸', '🍹', '🍺', '🍻', '🥂', '🥃', '🧃', '🥤', '🧋', '🧊', '🍴', '🍽️', '🔪', '🥢', '🥄', '🧂'],
        'Travel & Places': ['🌍', '🌎', '🌏', '🌐', '🗺️', '🗾', '🧭', '🏔️', '⛰️', '🌋', '🗻', '🏕️', '🏖️', '🏜️', '🏝️', '🏞️', '🏟️', '🏠', '🏡', '🏢', '🏣', '🏤', '🏥', '🏦', '🏧', '🏨', '🏩', '🏪', '🏫', '🏬', '🏭', '🏯', '🏰', '🏳️', '🏴', '🏳️‍🌈', '⛲', '⛱️', '⛪', '🕌', '🕍', '🛕', '🛤️', '🌆', '🌇', '🏙️', '🌃', '🌉', '🌌', '🚉', '🚂', '🚆', '🚇', '🚊', '🚝', '🚞', '🚋', '🚌', '🚎', '🚐', '🚍', '🚘', '🚖', '🚗', '🚓', '🚔', '🚑', '🚒', '🚚', '🚛', '🚜', '🏍️', '🛵', '🚲', '🛴', '🚏', '🛣️', '🛢️', '⛽', '🛑', '🚨', '🚧', '✈️', '🛫', '🛬', '🛩️', '🛰️', '🚀', '🛸', '⛴️', '🛳️', '🛥️', '🚤', '⛵', '🛶', '⚓', '🧳', '⌚', '⏰', '⏱️', '⏲️', '⏳', '☀️', '🌤️', '⛅', '🌥️', '🌦️', '☁️', '🌧️', '⛈️', '🌩️', '🌨️', '❄️', '☃️', '⛄', '🌬️', '💨', '🌪️', '🌫️'],
        'Activities': ['🎃', '🎄', '🎆', '🎇', '✨', '🎈', '🎉', '🎊', '🎋', '🎍', '🎎', '🎏', '🎐', '🎑', '🎀', '🎁', '🎗️', '🎟️', '🎫', '🎖️', '🏆', '🏅', '🥇', '🥈', '🥉', '⚽', '⚾', '🥎', '🏀', '🏐', '🏈', '🏉', '🎾', '🎱', '🎳', '🏏', '🏑', '🏒', '🏓', '🏸', '🥊', '🥋', '🥅', '🎯', '⛳', '⛸️', '🎣', '🎽', '🎿', '🤺', '🏇', '⛷️', '🏂', '🏌️', '🏄', '🚣', '🏊', '⛹️', '🏋️', '🚴', '🚵', '🤸', '🤼', '🤽', '🤾', '🤹', '🎮', '🕹️', '🎲', '♠️', '♥️', '♦️', '♣️', '🃏', '🀄', '🎴', '🎭', '🎨', '🧵', '🪡', '🧶', '🪢'],
        'Objects': ['⌚', '📱', '📲', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️', '🕹️', '🗜️', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📺', '📻', '🎙️', '🎚️', '🎛️', '⏱️', '⏲️', '⏰', '🕰️', '🧭', '📡', '🔋', '🔌', '💡', '🔦', '🕯️', '🏮', '🪔', '📔', '📕', '📗', '📘', '📙', '📚', '📓', '📒', '📃', '📜', '📄', '📑', '📊', '📈', '📉', '🧾', '📆', '📅', '📇', '🗂️', '📁', '📂', '🗞️', '📋', '📌', '📍', '📎', '🖇️', '📏', '📐', '✂️', '🖊️', '🖋️', '🖌️', '🖍️', '📝', '✏️', '🔍', '🔎', '🔏', '🔐', '🔒', '🔓', '🔖', '🧷', '🧹', '🧺', '🧻', '🪣', '🧼', '🪥', '🧽', '🪒', '🧴', '🧊', '🛁', '🪤', '🪠', '🚿', '🛀', '🪟', '🛋️', '🛏️', '🛌', '🧸', '🖼️', '🛍️', '🛒', '🎁', '🎈', '🎏', '🎀', '🪅', '🎗️', '🎟️', '🎫', '✉️', '📧', '📨', '📩', '📤', '📥', '📦', '📫', '📪', '📬', '📭', '📮', '🗳️', '✒️', '🕳️', '📵', '🚭', '⚠️', '🚸', '🔱', '📛', '🔰', '⛑️', '💳', '💵', '💴', '💶', '💷', '💰', '💎', '⚖️', '🧮', '🔧', '🔨', '⚒️', '🛠️', '⛏️', '🔩', '⚙️', '🧱', '⛓️', '🪃', '🪓', '🔪', '🗡️', '⚔️', '🛡️', '⚗️', '🔬', '🔭', '💉', '🩺', '🧠', '🦾', '🧿', '🧯'],
        'Flags': ['🇦🇨', '🇦🇩', '🇦🇪', '🇦🇫', '🇦🇬', '🇦🇮', '🇦🇱', '🇦🇲', '🇦🇴', '🇦🇶', '🇦🇷', '🇦🇸', '🇦🇹', '🇦🇺', '🇦🇼', '🇦🇽', '🇦🇿', '🇧🇦', '🇧🇧', '🇧🇩', '🇧🇪', '🇧🇫', '🇧🇬', '🇧🇭', '🇧🇮', '🇧🇯', '🇧🇱', '🇧🇲', '🇧🇳', '🇧🇴', '🇧🇶', '🇧🇷', '🇧🇸', '🇧🇹', '🇧🇻', '🇧🇼', '🇧🇾', '🇧🇿', '🇨🇦', '🇨🇨', '🇨🇩', '🇨🇫', '🇨🇬', '🇨🇭', '🇨🇮', '🇨🇰', '🇨🇱', '🇨🇲', '🇨🇳', '🇨🇴', '🇨🇷', '🇨🇺', '🇨🇻', '🇨🇼', '🇨🇽', '🇨🇾', '🇨🇿', '🇩🇪', '🇩🇬', '🇩🇯', '🇩🇰', '🇩🇲', '🇩🇴', '🇩🇿', '🇪🇨', '🇪🇪', '🇪🇬', '🇪🇭', '🇪🇷', '🇪🇸', '🇪🇹', '🇪🇺', '🇫🇮', '🇫🇯', '🇫🇰', '🇫🇲', '🇫🇴', '🇫🇷', '🇬🇦', '🇬🇧', '🇬🇩', '🇬🇪', '🇬🇫', '🇬🇬', '🇬🇭', '🇬🇮', '🇬🇱', '🇬🇲', '🇬🇳', '🇬🇵', '🇬🇶', '🇬🇷', '🇬🇸', '🇬🇹', '🇬🇺', '🇬🇼', '🇬🇾', '🇭🇰', '🇭🇲', '🇭🇳', '🇭🇷', '🇭🇹', '🇭🇺', '🇮🇨', '🇮🇩', '🇮🇪', '🇮🇱', '🇮🇲', '🇮🇳', '🇮🇴', '🇮🇶', '🇮🇷', '🇮🇸', '🇮🇹', '🇯🇪', '🇯🇲', '🇯🇴', '🇯🇵', '🇰🇪', '🇰🇬', '🇰🇭', '🇰🇮', '🇰🇲', '🇰🇳', '🇰🇵', '🇰🇷', '🇰🇼', '🇰🇾', '🇰🇿', '🇱🇦', '🇱🇧', '🇱🇨', '🇱🇮', '🇱🇰', '🇱🇷', '🇱🇸', '🇱🇹', '🇱🇺', '🇱🇻', '🇱🇾', '🇲🇦', '🇲🇨', '🇲🇩', '🇲🇪', '🇲🇫', '🇲🇬', '🇲🇭', '🇲🇰', '🇲🇱', '🇲🇲', '🇲🇳', '🇲🇴', '🇲🇵', '🇲🇶', '🇲🇷', '🇲🇸', '🇲🇹', '🇲🇺', '🇲🇻', '🇲🇼', '🇲🇽', '🇲🇾', '🇲🇿', '🇳🇦', '🇳🇨', '🇳🇪', '🇳🇫', '🇳🇬', '🇳🇮', '🇳🇱', '🇳🇴', '🇳🇵', '🇳🇷', '🇳🇺', '🇳🇿', '🇴🇲', '🇵🇦', '🇵🇪', '🇵🇫', '🇵🇬', '🇵🇭', '🇵🇰', '🇵🇱', '🇵🇲', '🇵🇳', '🇵🇷', '🇵🇸', '🇵🇹', '🇵🇼', '🇵🇾', '🇶🇦', '🇷🇪', '🇷🇴', '🇷🇸', '🇷🇺', '🇷🇼', '🇸🇦', '🇸🇧', '🇸🇨', '🇸🇩', '🇸🇪', '🇸🇬', '🇸🇭', '🇸🇮', '🇸🇯', '🇸🇰', '🇸🇱', '🇸🇲', '🇸🇳', '🇸🇴', '🇸🇷', '🇸🇸', '🇸🇹', '🇸🇻', '🇸🇽', '🇸🇾', '🇸🇿', '🇹🇦', '🇹🇨', '🇹🇩', '🇹🇫', '🇹🇬', '🇹🇭', '🇹🇯', '🇹🇰', '🇹🇱', '🇹🇲', '🇹🇳', '🇹🇴', '🇹🇷', '🇹🇹', '🇹🇻', '🇹🇼', '🇹🇿', '🇺🇦', '🇺🇬', '🇺🇲', '🇺🇸', '🇺🇾', '🇺🇿', '🇻🇦', '🇻🇨', '🇻🇪', '🇻🇬', '🇻🇮', '🇻🇳', '🇻🇺', '🇼🇫', '🇼🇸', '🇽🇰', '🇾🇪', '🇾🇹', '🇿🇦', '🇿🇲', '🇿🇼', '🏳️‍🌈', '🏴‍☠️', '🏴', '🏳️', '🚩', '🎌', '🏁']
    };

    const deduped = {};
    for (const [category, emojis] of Object.entries(raw)) {
        deduped[category] = [...new Set(emojis)];
    }
    return deduped;
}

// =========================
// Helpers
// =========================

// Escapes XML-reserved characters so arbitrary user input (e.g. "&" or "<")
// cannot break the generated inline SVG markup.
function escapeXml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Extracts only the first visible character (grapheme cluster) from user input.
// Needed because flags (🇪🇪) and ZWJ emojis (🧑‍🚀) span multiple UTF-16 code units
// and would be corrupted by simple string slicing.
function firstGrapheme(str) {
    const trimmed = str.trim();
    if (!trimmed) return '';
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
        const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
        const first = segmenter.segment(trimmed)[Symbol.iterator]().next();
        return first.done ? '' : first.value.segment;
    }
    return Array.from(trimmed)[0] || '';
}

// =========================
// Favicon & Snippet Logic
// =========================

// Wraps the escaped emoji in a minimal square SVG so browsers can render it
// directly as a scalable tab icon without any external image file.
function buildSvg(emoji) {
    const safeEmoji = escapeXml(emoji);
    return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${safeEmoji}</text></svg>`;
}

// Replaces the current page's <link rel="icon"> with a fresh SVG data URI link
// so Chrome and Firefox reliably repaint the browser tab icon immediately.
function updateFavicon(emoji) {
    const encoded = encodeURIComponent(buildSvg(emoji));
    const nextLink = document.createElement('link');
    nextLink.rel = 'icon';
    nextLink.type = 'image/svg+xml';
    nextLink.href = `data:image/svg+xml,${encoded}`;

    if (faviconLink && faviconLink.parentNode) {
        faviconLink.replaceWith(nextLink);
    } else {
        document.head.appendChild(nextLink);
    }
    faviconLink = nextLink;
}

// Produces the copy-pasteable HTML <link> tag users can drop into their own <head>.
function generateFaviconHTML(emoji) {
    return `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${buildSvg(emoji)}">`;
}

// Keeps the live tab favicon, on-page preview badge, mock browser tab, input box,
// and HTML snippet synchronized whenever the active emoji changes.
function applyEmoji(emoji, { updateInput = true } = {}) {
    if (!emoji) {
        emojiPreview.textContent = '—';
        mockTabIcon.textContent = '—';
        faviconCode.value = '';
        return;
    }

    updateFavicon(emoji);
    emojiPreview.textContent = emoji;
    mockTabIcon.textContent = emoji;
    if (updateInput) emojiInput.value = emoji;
    faviconCode.value = generateFaviconHTML(emoji);
}

// =========================
// Rendering Tabs & Emoji Grid
// =========================

// Filters the visible emoji sections by the selected category tab (or "All")
// to keep the page compact and easy to browse on mobile.
function setActiveCategory(categoryName) {
    activeCategory = categoryName;

    categoryTabsContainer.querySelectorAll('.category-tab').forEach((tab) => {
        const isActive = tab.dataset.category === activeCategory;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    emojiCategoriesContainer.querySelectorAll('.category').forEach((section) => {
        const visible = activeCategory === 'All' || section.dataset.category === activeCategory;
        section.hidden = !visible;
    });
}

// Builds the category filter tabs and all emoji picker buttons once on startup,
// wiring click handlers to update the active selection and preview.
function renderEmojiPicker() {
    const categories = getEmojiCategories();
    const tabNames = [...Object.keys(categories), 'All'];

    tabNames.forEach((name) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.role = 'tab';
        tab.className = 'category-tab';
        tab.dataset.category = name;
        tab.textContent = name;
        tab.addEventListener('click', () => setActiveCategory(name));
        categoryTabsContainer.appendChild(tab);
    });

    for (const [category, emojis] of Object.entries(categories)) {
        const section = document.createElement('div');
        section.className = 'category';
        section.dataset.category = category;

        const title = document.createElement('h3');
        title.textContent = category;
        section.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'favicon-grid';

        emojis.forEach((emoji) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = emoji;
            button.setAttribute('aria-label', `Use ${emoji} as favicon`);
            button.addEventListener('click', () => {
                if (selectedEmojiButton) selectedEmojiButton.classList.remove('is-selected');
                selectedEmojiButton = button;
                button.classList.add('is-selected');
                applyEmoji(emoji);
            });
            grid.appendChild(button);
        });

        section.appendChild(grid);
        emojiCategoriesContainer.appendChild(section);
    }

    setActiveCategory(activeCategory);
}

// =========================
// Clipboard Copy
// =========================

// Displays temporary status feedback next to the Copy button and resets the timer
// on rapid clicks so the message doesn't disappear prematurely.
function showCopyFeedback(text) {
    copyFeedback.textContent = text;
    copyFeedback.hidden = false;
    if (copyTimeoutId) clearTimeout(copyTimeoutId);
    copyTimeoutId = setTimeout(() => {
        copyFeedback.hidden = true;
    }, 1600);
}

// Copies the generated HTML snippet to the clipboard using the modern Clipboard API,
// with a selection fallback for local file:// contexts or restricted browsers.
async function copySnippet() {
    const code = faviconCode.value;
    if (!code) return;

    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(code);
        } else {
            faviconCode.focus();
            faviconCode.select();
            document.execCommand('copy');
        }
        showCopyFeedback('Copied!');
    } catch {
        faviconCode.focus();
        faviconCode.select();
        showCopyFeedback('Selected — press Ctrl+C');
    }
}

// =========================
// Init
// =========================
document.addEventListener('DOMContentLoaded', () => {
    faviconLink = document.querySelector("link[rel~='icon']");
    emojiInput = document.getElementById('emojiInput');
    emojiPreview = document.getElementById('emojiPreview');
    mockTabIcon = document.getElementById('mockTabIcon');
    faviconCode = document.getElementById('faviconCode');
    copyButton = document.getElementById('copyButton');
    copyFeedback = document.getElementById('copyFeedback');
    categoryTabsContainer = document.getElementById('categoryTabs');
    emojiCategoriesContainer = document.getElementById('emojiCategories');

    emojiInput.addEventListener('input', () => {
        const emoji = firstGrapheme(emojiInput.value);
        if (selectedEmojiButton) {
            selectedEmojiButton.classList.remove('is-selected');
            selectedEmojiButton = null;
        }
        applyEmoji(emoji, { updateInput: false });
    });

    emojiInput.addEventListener('focus', () => {
        requestAnimationFrame(() => emojiInput.select());
    });

    copyButton.addEventListener('click', copySnippet);

    renderEmojiPicker();
    applyEmoji(DEFAULT_EMOJI);
});
