..  include:: /Includes.rst.txt


..  _changelog:

=========
ChangeLog
=========

Version 5.1.5
=============

*   [BUGFIX] Assign Site Set setting ``videoShariff.defaultThumbnail`` to its
    category ``Video Shariff`` in the site settings editor
*   [BUGFIX] Fix category syntax of constant ``lib.video_shariff.defaultThumbnail``
    for the Constant Editor
*   [BUGFIX] Add missing Composer dependency ``typo3/cms-fluid-styled-content``
*   [BUGFIX] Keep the preview text readable on every theme with an explicit
    text colour and background
*   [BUGFIX] Render the video player in the size of the preview image after
    the click
*   [TASK] Update documentation for TYPO3 14 backend modules and labels
*   [TASK] Replace documentation screenshots with TYPO3 14 screenshots and add
    zoom, border and captions
*   [TASK] Document Site Set, site setting and TypoScript record precedence
*   [TASK] Add update instructions for version 5.0.0
*   [BUGFIX] Fix broken link to the EXT: syntax in the documentation
*   [BUGFIX] Fix Rector configuration for current Rector versions
*   [TASK] Update esbuild to 0.28.1
*   [TASK] Add PHP 8.5 to the CI test matrix

Version 5.1.4
=============

*   [BUGFIX] Migrate XLIFF files back to version 1.2 format

Version 5.1.3
=============

*   [BUGFIX] Prevent syntax error with EXT: in ExpressionLanguage

Version 5.1.2
=============

*   [BUGFIX] Fixed arguments missing in translation files

Version 5.1.1
=============

*   [BUGFIX] Update XLIFF files

Version 5.1.0
=============

*   [TASK] Update .editorconfig to refine rules for file types
*   [TASK] Update composer.json for TYPO3 14.3 compatibility and bump version to 5.1.0
*   [TASK] Update CGL config for TYPO3 14.3 compatibility adjustments
*   [TASK] Migrate XLIFF files to version 2.0 format for VideoShariff
*   [TASK] Restructure TypoScript defaultThumbnail configuration for improved clarity

Version 5.0.0
=============

*   [FEATURE] Added Site Set setting ``videoShariff.defaultThumbnail`` (category
    ``videoShariff``) so the fallback thumbnail used when no provider-specific
    preview image can be fetched is now configurable per-site from the backend
    Settings editor or from the site's :file:`settings.yaml`, in addition to the
    ``lib.video_shariff.defaultThumbnail`` constant.
*   [TASK] Compatibility fixes for TYPO3 14.
*   [TASK] Replaced deprecated ``renderStatic()`` with instance ``render()`` method in all ViewHelpers.
*   [TASK] Constructor injection of ``OnlineMediaHelperRegistry`` in ``VideoPreviewImageViewHelper`` and ``VideoPublicUrlViewHelper``.
*   [TASK] Replaced deprecated ``StandaloneView`` with ``RenderingContextFactory`` + ``TemplateView`` in functional tests.
*   [TASK] Updated ``GetOnlineMediaHelperTrait`` — deprecated in favour of direct constructor injection.
*   [TASK] Bumped ``phpstan/phpstan`` requirement to ``^2.0``.
*   [TASK] Bumped ``typo3/coding-standards`` requirement to ``^0.9``.
*   [TASK] Updated PHPUnit XML schema reference to version 11.5.
*   [TASK] Added PHP 8.4 to CI matrix.

Version 4.0.0
=============

*   [TASK] Compatibiliy fixes for TYPO3 13 LTS.
*   [TASK] Documentation settings changed from settings.cfg to guides.xml

Version 3.2.0
=============

*   [TASK] Fixed Broken badge url
*   [TASK] Documentation ChangeLog page added
*   [BUGFIX] Prevent TypeError when returning public

Version 3.1.0
=============

*   [FEATURE] Add VH argument fallbackThumbnailFile
*   [TASK] Remove TypoScript access from VH
*   [BUGFIX] Prevent duplicate EXT: parsing
*   [DOCS] Please read update instructions before updating. Maybe you have to update your templates!!!
