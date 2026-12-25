(function () {
    'use strict';

    const STORAGE_KEY = 'tnua-consent';
    const CONSENT_VERSION = '2026-11-29';
    const GA_ID = 'G-T91GMBJ81G';
    const GA_DISABLE_KEY = 'ga-disable-' + GA_ID;
    const HUBSPOT_SCRIPT_SRC = 'https://js-eu1.hs-scripts.com/146755814.js';
    const ANALYTICS_COOKIES = new Set(['_ga', '_gid', '_gat', '__hstc', 'hubspotutk', '__hssc', '__hssrc']);
    const SITE_ROOT = new URL('../', document.currentScript.src);
    const consentStorage = getConsentStorage();
    let analyticsLoaded = false;
    let consent = readConsent();

    function siteUrl(path) {
        return new URL(path.replace(/^\//, ''), SITE_ROOT).href;
    }

    // Neither tracker script loads before the visitor allows Analytics.
    window[GA_DISABLE_KEY] = consent?.analytics !== true;
    window.disableHubSpotCookieBanner = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500
    });

    function readConsent() {
        try {
            const value = JSON.parse(consentStorage?.getItem(STORAGE_KEY) ?? 'null');
            return value && value.version === CONSENT_VERSION ? value : null;
        } catch (error) {
            return null;
        }
    }

    function getConsentStorage() {
        try {
            return window.localStorage;
        } catch (error) {
            return null;
        }
    }

    function setHubSpotTracking(allowed) {
        const trackingQueue = window._hsq = window._hsq || [];
        const consentQueue = window._hsp = window._hsp || [];
        if (!allowed) trackingQueue.push(['doNotTrack']);
        consentQueue.push(['setHubSpotConsent', { analytics: allowed, advertisement: false, functionality: false }]);
        if (allowed) trackingQueue.push(['doNotTrack', { track: true }]);
    }

    function removeAnalyticsCookies() {
        document.cookie.split(';').forEach(function (entry) {
            const name = entry.split('=')[0].trim();
            if (ANALYTICS_COOKIES.has(name) || name.startsWith('_ga_')) {
                document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
                document.cookie = name + '=; Max-Age=0; path=/; domain=.' + location.hostname + '; SameSite=Lax';
            }
        });
    }

    function loadAnalytics() {
        if (analyticsLoaded) return;
        analyticsLoaded = true;
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
        document.head.appendChild(script);
        window.gtag('js', new Date());
        window.gtag('config', GA_ID, { anonymize_ip: true });

        // The queued consent state applies when the script runs, which then records the page view itself.
        setHubSpotTracking(true);
        const hubSpotScript = document.createElement('script');
        hubSpotScript.id = 'hs-script-loader';
        hubSpotScript.async = true;
        hubSpotScript.src = HUBSPOT_SCRIPT_SRC;
        document.head.appendChild(hubSpotScript);
    }

    function loadExternalMedia() {
        document.querySelectorAll('iframe[data-consent-src]').forEach(function (frame) {
            if (!frame.src) frame.src = frame.dataset.consentSrc;
            frame.removeAttribute('hidden');
            const placeholder = frame.previousElementSibling;
            if (placeholder && placeholder.classList.contains('external-media')) {
                placeholder.hidden = true;
            }
        });
    }

    function unloadExternalMedia() {
        document.querySelectorAll('iframe[data-consent-src]').forEach(function (frame) {
            frame.removeAttribute('src');
            frame.hidden = true;
            const placeholder = frame.previousElementSibling;
            if (placeholder && placeholder.classList.contains('external-media')) {
                placeholder.hidden = false;
            }
        });
    }

    function applyConsent(nextConsent) {
        const analytics = nextConsent?.analytics === true;
        const analyticsChanged = analytics !== (consent?.analytics === true);
        consent = nextConsent;
        window[GA_DISABLE_KEY] = !analytics;
        if (analyticsLoaded && analyticsChanged) {
            setHubSpotTracking(analytics);
            if (analytics) window._hsq.push(['trackPageView']);
        }
        window.gtag('consent', 'update', {
            analytics_storage: analytics ? 'granted' : 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        if (analytics) loadAnalytics();
        else removeAnalyticsCookies();
        if (consent?.externalMedia === true) loadExternalMedia();
        else unloadExternalMedia();
    }

    function saveConsent(analytics, externalMedia) {
        const nextConsent = {
            version: CONSENT_VERSION,
            date: new Date().toISOString(),
            necessary: true,
            analytics: Boolean(analytics),
            externalMedia: Boolean(externalMedia)
        };
        try {
            consentStorage?.setItem(STORAGE_KEY, JSON.stringify(nextConsent));
        } catch (error) {
            // The choice still applies on this page when browser storage is unavailable.
        }
        applyConsent(nextConsent);
        document.getElementById('cookie-banner').hidden = true;
        const dialog = document.getElementById('consent-dialog');
        if (dialog.open) dialog.close();
    }

    function createMediaPlaceholders() {
        document.querySelectorAll('iframe[data-consent-src]').forEach(function (frame) {
            if (!frame.title) frame.title = 'Embedded media';
            const placeholder = document.createElement('div');
            placeholder.className = 'external-media';
            placeholder.innerHTML =
                '<div><p>This media is hosted by a third party and may set cookies or receive your IP address.</p>' +
                '<button type="button" class="consent-button external-media-enable">Allow external media</button> ' +
                '<a href="' + frame.dataset.consentSrc + '" target="_blank" rel="noopener noreferrer">Open on provider website</a></div>';
            frame.parentNode.insertBefore(placeholder, frame);
            frame.hidden = true;
            placeholder.querySelector('button').addEventListener('click', function () {
                saveConsent(consent?.analytics === true, true);
            });
        });
    }

    function createConsentUi() {
        const banner = document.createElement('section');
        banner.id = 'cookie-banner';
        banner.className = 'cookie-banner';
        banner.setAttribute('aria-labelledby', 'cookie-title');
        banner.innerHTML =
            '<h2 id="cookie-title">Your privacy choices</h2>' +
            '<p>We use optional analytics and external media only with your permission. Rejecting them will not restrict the core website.</p>' +
            '<p><a href="' + siteUrl('cookies.html') + '">Cookie details</a> · <a href="' + siteUrl('privacy.html') + '">Privacy policy</a></p>' +
            '<div class="consent-actions">' +
            '<button type="button" class="consent-button" data-consent="accept">Accept all</button>' +
            '<button type="button" class="consent-button" data-consent="reject">Reject all</button>' +
            '<button type="button" class="consent-button" data-consent="manage">Manage settings</button>' +
            '</div>';

        const dialog = document.createElement('dialog');
        dialog.id = 'consent-dialog';
        dialog.className = 'consent-dialog';
        dialog.setAttribute('aria-labelledby', 'consent-dialog-title');
        dialog.innerHTML =
            '<h2 id="consent-dialog-title">Privacy settings</h2>' +
            '<p>Choose which optional services may load. You can change this choice at any time.</p>' +
            '<div class="consent-category"><input id="consent-necessary" type="checkbox" checked disabled>' +
            '<div><label for="consent-necessary">Necessary</label><p>Stores your privacy selection. Always active.</p></div></div>' +
            '<div class="consent-category"><input id="consent-analytics" type="checkbox">' +
            '<div><label for="consent-analytics">Analytics</label><p>Allows Google Analytics and HubSpot to measure visits and site usage.</p></div></div>' +
            '<div class="consent-category"><input id="consent-media" type="checkbox">' +
            '<div><label for="consent-media">External media</label><p>Allows embedded YouTube and Vimeo players to load.</p></div></div>' +
            '<div class="consent-actions">' +
            '<button type="button" class="consent-button" data-dialog-action="save">Save choices</button>' +
            '<button type="button" class="consent-button" data-dialog-action="cancel">Cancel</button>' +
            '</div>';

        document.body.appendChild(banner);
        document.body.appendChild(dialog);

        banner.querySelector('[data-consent="accept"]').addEventListener('click', function () {
            saveConsent(true, true);
        });
        banner.querySelector('[data-consent="reject"]').addEventListener('click', function () {
            saveConsent(false, false);
        });
        banner.querySelector('[data-consent="manage"]').addEventListener('click', openSettings);
        dialog.querySelector('[data-dialog-action="save"]').addEventListener('click', function () {
            saveConsent(
                dialog.querySelector('#consent-analytics').checked,
                dialog.querySelector('#consent-media').checked
            );
        });
        dialog.querySelector('[data-dialog-action="cancel"]').addEventListener('click', function () {
            dialog.close();
        });

        document.querySelectorAll('[data-open-consent]').forEach(function (button) {
            button.addEventListener('click', openSettings);
        });
    }

    function openSettings() {
        const dialog = document.getElementById('consent-dialog');
        dialog.querySelector('#consent-analytics').checked = consent?.analytics === true;
        dialog.querySelector('#consent-media').checked = consent?.externalMedia === true;
        dialog.showModal();
    }

    document.addEventListener('DOMContentLoaded', function () {
        createMediaPlaceholders();
        createConsentUi();
        document.getElementById('cookie-banner').hidden = Boolean(consent);
        applyConsent(consent);
        window.addEventListener('storage', function (event) {
            if (event.storageArea !== consentStorage || (event.key !== STORAGE_KEY && event.key !== null)) return;
            applyConsent(readConsent());
            document.getElementById('cookie-banner').hidden = Boolean(consent);
        });
    });
}());
