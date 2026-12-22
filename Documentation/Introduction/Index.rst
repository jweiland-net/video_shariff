..  include:: /Includes.rst.txt


..  _introduction:

============
Introduction
============


..  _what-it-does:

What does it do?
================

This extension replaces YouTube and Vimeo videos in the frontend with a
locally hosted preview image. The third-party player is only loaded and
embedded after the user clicks on the preview image. This improves the
performance of your website and the privacy of your website users.

`video_shariff` supports videos rendered by:

*   `fluid_styled_content`, for example the content element *Text & Media*
*   the detail view of `news`

Screenshots
===========

..  figure:: ../Images/PreviewImage.png
    :class: with-border with-shadow
    :zoom: lightbox
    :alt: Frontend with a Text & Media element: the YouTube video is replaced
        by a locally hosted preview image with a play button and the notice
        that data from third-party servers is only loaded after a click

    The preview image is rendered instead of the YouTube player.

..  figure:: ../Images/VideoPlayer.png
    :class: with-border with-shadow
    :zoom: lightbox
    :alt: Frontend with the embedded YouTube player, loaded after the user
        clicked on the preview image

    The YouTube player is loaded after the user clicked on the preview image.

Video in the screenshots: `TYPO3 v14 LTS—The Next Generation
<https://www.youtube.com/watch?v=xs7msXLhaxw>`__ from the official
`TYPO3 YouTube channel <https://www.youtube.com/@typo3>`__.
