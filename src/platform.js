/**
 * Functions related to detecting the current platform.
 */

/**
 * @returns {boolean}
 */
export function isMobile() {
  const ua = navigator.userAgent || navigator.vendor || window.opera || "";

  // iPadOS
  if (/iPad/i.test(ua)) {
    return true;
  }

  // iPadOS 13+ mimics a desktop device
  // so a check on touchscreen support is needed
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) {
    return true;
  }

  // Android devices
  if (/Android/i.test(ua)) {
    return true;
  }

  // Other mobile devices
  if (
    /iphone|ipod|mobile|blackberry|iemobile|opera mini|tablet|playbook|silk|nokia|symbian|palm|windows ce|meego/i.test(
      ua
    )
  ) {
    return true;
  }

  // Fallback for devices identified as mobile
  if (navigator.userAgentData?.mobile === true) {
    return true;
  }
  return false;
}
/**
 * @returns {boolean}
 */
export function isSafari() {
  let isSafari = false;
  if (navigator.vendor != null) {
    isSafari =
      navigator.vendor === "Apple Computer, Inc." &&
      navigator.userAgent.indexOf("Safari") !== -1;
  }
  return isSafari;
}

/**
 * @returns {boolean}
 */
export function isChromeOS() {
  const regex = /CrOS/;
  let isChromeOS = false;
  if (navigator.vendor != null) {
    isChromeOS =
      navigator.vendor === "Google Inc." && regex.test(navigator.userAgent);
  }
  return isChromeOS;
}
