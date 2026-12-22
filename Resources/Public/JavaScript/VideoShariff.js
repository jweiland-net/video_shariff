/*
 * This file is part of the package jweiland/video-shariff.
 *
 * For the full copyright and license information, please read the
 * LICENSE file that was distributed with this source code.
 */

(() => {
  'use strict';

  const PLAY_SELECTOR = '.video-shariff-play';
  const PLAYER_SELECTOR = 'iframe, video';

  /**
   * Gives the player the rendered size of the preview image, so the player
   * replaces the preview without a jump in width. The player stays
   * responsive: it never gets wider than its container.
   *
   * @param {HTMLElement} previewLink
   * @param {DocumentFragment} playerMarkup
   */
  const matchPreviewSize = (previewLink, playerMarkup) => {
    const previewImage = previewLink.querySelector('img');
    if (!previewImage) {
      return;
    }

    const { width, height } = previewImage.getBoundingClientRect();
    if (width === 0 || height === 0) {
      return;
    }

    playerMarkup.querySelectorAll(PLAYER_SELECTOR).forEach((player) => {
      player.style.display = 'block';
      player.style.width = '100%';
      player.style.maxWidth = `${width}px`;
      player.style.height = 'auto';
      player.style.aspectRatio = `${width} / ${height}`;
      player.style.marginInline = 'auto';
    });
  };

  /**
   * Replaces the clicked preview link with the real embed markup stored in
   * its `data-video` attribute (JSON-encoded player HTML).
   *
   * @param {MouseEvent} event
   */
  const handlePreviewClick = (event) => {
    // 1. Check if the click happened inside our target element
    const previewLink = event.target.closest(PLAY_SELECTOR);

    if (!previewLink) {
      return; // Exit immediately if they clicked somewhere else
    }

    // DEBUG: If you see this alert, the click was successfully detected!
    // alert('Video preview clicked!');

    // 2. Prevent the default action (e.g., following an href)
    event.preventDefault();

    const payload = previewLink.dataset.video;

    if (typeof payload !== 'string' || payload === '') {
      console.warn('[video_shariff] data-video attribute is empty or missing.');
      return;
    }

    try {
      const template = document.createElement('template');
      template.innerHTML = String(JSON.parse(payload)).trim();
      matchPreviewSize(previewLink, template.content);
      previewLink.replaceWith(template.content);
    } catch (error) {
      // If the click works but the video doesn't appear, this error will
      // show up in your browser's Developer Console (F12).
      console.error('[video_shariff] Unable to decode data-video payload', error);
    }
  };

  // Attach a single listener to the document.
  document.addEventListener('click', handlePreviewClick);
})();
