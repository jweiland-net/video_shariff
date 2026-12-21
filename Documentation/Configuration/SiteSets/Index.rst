..  include:: /Includes.rst.txt


..  _sitesets:

=========
Site Sets
=========

`video_shariff` ships a *Site Set*. Adding it to your site is the recommended
way to enable `video_shariff`. The Site Set imports the TypoScript of the
extension and provides the site setting :confval:`videoShariff.defaultThumbnail`.

..  note::

    The Site Set key for this extension is ``jweiland/video-shariff``.
    It is defined in :file:`EXT:video_shariff/Configuration/Sets/video-shariff/config.yaml`.

Why the Site Set must be added
==============================

`video_shariff` only works if its TypoScript is loaded, either by the Site Set
or by the :ref:`TypoScript record <typoscript>`. Without it:

*   The partial root paths of `video_shariff` are not registered, so
    `fluid_styled_content` and `news` keep rendering their own video
    partials. Videos from YouTube and Vimeo are embedded directly, without
    the preview image and without the click that loads the third-party
    content.
*   The CSS and JavaScript of `video_shariff` are not loaded, because they are
    added by these partials.
*   The fallback thumbnail is not passed to the templates.

In short: if neither the Site Set nor the TypoScript record is added, the
extension is installed but **silently inactive** on the frontend.

Adding the Site Set via the backend
===================================

..  rst-class:: bignums

1.  Open the site configuration

    In the TYPO3 backend, open the module :guilabel:`Sites > Setup`.

2.  Edit the site

    Click on the site for which `video_shariff` should be activated to edit
    its configuration.

3.  Select *Video Shariff*

    On the tab :guilabel:`General`, locate the field
    :guilabel:`Sets for this Site`. Choose :guilabel:`Video Shariff
    [jweiland/video-shariff]` from :guilabel:`Available Items`, to move it to
    :guilabel:`Selected Items`.

    ..  figure:: ../../Images/SiteSetConfiguration.png
        :class: with-border with-shadow
        :zoom: lightbox
        :alt: Site configuration in the module Sites > Setup. The field "Sets
            for this Site" on tab "General" lists "Video Shariff
            [jweiland/video-shariff]" under "Selected Items".

        The Site Set *Video Shariff* is added to the site.

4.  Save

    Save and close the site configuration.

Adding the Site Set via YAML
============================

If you manage your site configuration in version control, add the Site Set
as a dependency in the site's :file:`config/sites/<site-identifier>/config.yaml`:

..  code-block:: yaml
    :caption: config/sites/<site-identifier>/config.yaml

    dependencies:
      - jweiland/video-shariff

If your site package provides its own Site Set, you can add
``jweiland/video-shariff`` to the ``dependencies`` of that set instead.

Available settings
==================

The Site Set defines its settings in
:file:`EXT:video_shariff/Configuration/Sets/video-shariff/settings.definitions.yaml`.

..  confval:: videoShariff.defaultThumbnail

    :type: string
    :Default: ``EXT:video_shariff/Resources/Public/Images/DefaultThumbnail.png``

    Fallback thumbnail that is rendered as preview image whenever no
    video-specific thumbnail can be fetched from the provider (for example
    when YouTube or Vimeo does not return a preview image, or when the request
    fails). The value is an :ref:`EXT: path <t3coreapi:resources-server-side-ext>`.

    The TypoScript of `video_shariff` passes the value to the templates of
    `fluid_styled_content` (``lib.contentElement.settings.video_shariff.defaultThumbnail``)
    and `news` (``plugin.tx_news.settings.video_shariff.defaultThumbnail``).
    There it is used as argument ``fallbackThumbnailFile`` of
    :php:`VideoPreviewImageViewHelper`.

    ..  important::

        If the TypoScript constant ``lib.video_shariff.defaultThumbnail`` is
        set, for example because the :ref:`TypoScript record <typoscript>` of
        `video_shariff` is included, the constant takes precedence over this
        site setting.

    **Overriding it in the backend**

    ..  rst-class:: bignums

    1.  Open the site settings

        In the module :guilabel:`Sites > Setup`, click on
        :guilabel:`Edit site settings` of your site.

    2.  Change the value

        Open the category :guilabel:`Video Shariff` and enter the
        `EXT:` path of your own fallback thumbnail.

        ..  figure:: ../../Images/SiteSettings.png
            :class: with-border with-shadow
            :zoom: lightbox
            :alt: Site settings editor with the category "Video Shariff" and
                the setting "Default thumbnail when no video specific thumbnail
                can be fetched"

            The setting :confval:`videoShariff.defaultThumbnail` in the site
            settings editor.

    3.  Save

        Save the settings.

    **Overriding it in YAML**

    ..  code-block:: yaml
        :caption: config/sites/<site-identifier>/settings.yaml

        videoShariff:
          defaultThumbnail: 'EXT:my_sitepackage/Resources/Public/Images/VideoFallback.jpg'

Relationship to the TypoScript record
=====================================

`video_shariff` still provides the static TypoScript *Video shariff
(video_shariff)* for sites that use a :ref:`TypoScript record <typoscript>`.
Use **either** the Site Set **or** the TypoScript record, not both: the Site Set
imports the same TypoScript setup via:

..  code-block:: typoscript
    :caption: EXT:video_shariff/Configuration/Sets/video-shariff/setup.typoscript

    @import 'EXT:video_shariff/Configuration/TypoScript/setup.typoscript'

Verifying the Site Set is active
================================

After saving the site configuration you can verify that the Site Set is
active by:

*   Opening the module :guilabel:`Sites > TypoScript > Active TypoScript`,
    selecting a page of the site and checking that
    ``lib.contentElement.settings.video_shariff.defaultThumbnail`` is set in
    the TypoScript setup.
*   Rendering a page that contains a YouTube or Vimeo video: the video must
    be replaced by the preview image of `video_shariff` instead of being
    embedded directly.
