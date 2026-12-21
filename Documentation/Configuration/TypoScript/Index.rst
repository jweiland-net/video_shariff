..  include:: /Includes.rst.txt


..  _typoscript:

==========
TypoScript
==========

..  tip::

    On sites with a site configuration, use the :ref:`Site Set <sitesets>`
    of `video_shariff` instead. Use **either** the Site Set **or** the
    TypoScript record described here, not both.

If your site uses TypoScript records, include the static TypoScript of
`video_shariff` into the TypoScript record of either the root page of your
website or a specific page where you want to use the `video_shariff`
functionality.

..  rst-class:: bignums

1.  Open the TypoScript module

    Open the module :guilabel:`Sites > TypoScript` and choose the page from
    above in the page tree.

2.  Open the TypoScript record

    Choose :guilabel:`Edit TypoScript Record` from the module menu. If the
    page has no TypoScript record yet, click on
    :guilabel:`Create an additional TypoScript record`.

    Click on :guilabel:`Edit the whole TypoScript record`.

3.  Include the TypoScript of `video_shariff`

    Switch to the tab :guilabel:`Advanced Options` and locate the field
    :guilabel:`Include TypoScript sets`. Use the search field above
    :guilabel:`Available Items` to search for `video_shariff`. Choose
    :guilabel:`Video shariff (video_shariff)`, to move it to
    :guilabel:`Selected Items`.

    ..  figure:: ../../Images/TypoScriptRecordIncludeSets.png
        :class: with-border with-shadow
        :zoom: lightbox
        :alt: TypoScript record, tab "Advanced Options": "Video shariff
            (video_shariff)" is listed under "Selected Items" of the field
            "Include TypoScript sets"

        The TypoScript of `video_shariff` is included in the TypoScript
        record.

4.  Save

    Save and close the TypoScript record.

5.  Constant Editor

    Choose :guilabel:`Constant Editor` from the module menu and select the
    TypoScript record from above in :guilabel:`Selected record`.

    ..  figure:: ../../Images/ConstantEditor.png
        :class: with-border with-shadow
        :zoom: lightbox
        :alt: Constant Editor with the constant
            lib.video_shariff.defaultThumbnail in section "Files"

        The constant of `video_shariff` in the Constant Editor.

6.  Configure constants

    Adapt the constants to your needs and save them.

7.  Configure TypoScript

    As constants only allow modifying a fixed selection of TypoScript, you
    can switch to :guilabel:`Edit TypoScript Record` again and add your own
    `video_shariff` related configuration to the field :guilabel:`Setup`.

Constants
=========

..  confval:: lib.video_shariff.defaultThumbnail

    :type: string
    :Default: ``EXT:video_shariff/Resources/Public/Images/DefaultThumbnail.png``

    The default thumbnail is rendered when no video specific thumbnail can be
    fetched. If set, this constant takes precedence over the site setting
    :confval:`videoShariff.defaultThumbnail`.

    Example:

    ..  code-block:: typoscript
        :caption: TypoScript constants

        lib.video_shariff.defaultThumbnail = EXT:my_sitepackage/Resources/Public/Images/FunnySunnyThumbnail.png

Language
========

Override preview image text
---------------------------

You can override the default preview image text and add new languages via
TypoScript setup. This works with both the Site Set and the TypoScript record.

..  code-block:: typoscript
    :caption: TypoScript setup

    plugin.tx_videoshariff._LOCAL_LANG.default.preview\.text = I am a custom preview text...
    plugin.tx_videoshariff._LOCAL_LANG.de.preview\.text = Ich bin ein angepasster Vorschautext...
