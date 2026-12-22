(function (blocks, blockEditor, components, element, i18n) {
  var registerBlockType = blocks.registerBlockType;
  var InnerBlocks = blockEditor.InnerBlocks;
  var InspectorControls = blockEditor.InspectorControls;
  var useBlockProps = blockEditor.useBlockProps;
  var RichText = blockEditor.RichText;
  var PanelBody = components.PanelBody;
  var Button = components.Button;
  var SelectControl = components.SelectControl;
  var ToggleControl = components.ToggleControl;
  var RangeControl = components.RangeControl;
  var TextControl = components.TextControl;
  var ColorPalette = components.ColorPalette;
  var createElement = element.createElement;
  var Fragment = element.Fragment;
  var useState = element.useState;
  var __ = i18n.__;
  var ALLOWED_BLOCKS = ["plexblocks/button-item"];
  var TEMPLATE = [["plexblocks/button-item"], ["plexblocks/button-item"]];
  var ICONS = {
    "arrow-right":
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h14M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    "arrow-up-right":
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    download:
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 3v12M7 10l5 5 5-5M5 21h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"></rect><path d="m22 7-10 7L2 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>',
    phone:
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.9a2 2 0 0 1-.6 1.8L7.1 10a16 16 0 0 0 6.9 6.9l1.6-1.8a2 2 0 0 1 1.8-.6l2.9.4A2 2 0 0 1 22 16.9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    cart: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="9" cy="20" r="1.5" fill="currentColor"></circle><circle cx="18" cy="20" r="1.5" fill="currentColor"></circle><path d="M3 4h2l2.2 10.5a2 2 0 0 0 2 1.5h7.8a2 2 0 0 0 2-1.6L22 8H7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
    play: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="m8 5 11 7-11 7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path></svg>',
    check:
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
  };
  var ICON_OPTIONS = [
    { label: "None", value: "" },
    { label: "Arrow Right", value: "arrow-right" },
    { label: "Arrow Up Right", value: "arrow-up-right" },
    { label: "Download", value: "download" },
    { label: "Mail", value: "mail" },
    { label: "Phone", value: "phone" },
    { label: "Cart", value: "cart" },
    { label: "Play", value: "play" },
    { label: "Check", value: "check" },
  ];
  var PRESETS = {
    solid: {
      backgroundColor: "#111827",
      textColor: "#ffffff",
      borderColor: "#111827",
      hoverBackgroundColor: "#1f2937",
      hoverTextColor: "#ffffff",
      borderRadius: 999,
      borderWidth: 1,
      fontSize: 16,
      fontWeight: 600,
      paddingY: 12,
      paddingX: 20,
      iconSize: 16,
      boxShadow: "",
    },
    soft: {
      backgroundColor: "#eff6ff",
      textColor: "#1d4ed8",
      borderColor: "#bfdbfe",
      hoverBackgroundColor: "#dbeafe",
      hoverTextColor: "#1d4ed8",
      borderRadius: 999,
      borderWidth: 1,
      fontSize: 16,
      fontWeight: 600,
      paddingY: 12,
      paddingX: 20,
      iconSize: 16,
      boxShadow: "",
    },
    outline: {
      backgroundColor: "transparent",
      textColor: "#111827",
      borderColor: "#111827",
      hoverBackgroundColor: "#111827",
      hoverTextColor: "#ffffff",
      borderRadius: 999,
      borderWidth: 1,
      fontSize: 16,
      fontWeight: 600,
      paddingY: 12,
      paddingX: 20,
      iconSize: 16,
      boxShadow: "",
    },
    dark: {
      backgroundColor: "#0f172a",
      textColor: "#f8fafc",
      borderColor: "#0f172a",
      hoverBackgroundColor: "#1e293b",
      hoverTextColor: "#f8fafc",
      borderRadius: 999,
      borderWidth: 1,
      fontSize: 16,
      fontWeight: 600,
      paddingY: 12,
      paddingX: 20,
      iconSize: 16,
      boxShadow: "0 12px 28px rgba(2,6,23,0.24)",
    },
  };

  function getGroupClasses(attributes) {
    return (
      "plexblocks-button-group plexblocks-button-group--" +
      (attributes.direction || "row") +
      " plexblocks-button-group--align-" +
      (attributes.alignment || "left") +
      (attributes.wrap === false ? " plexblocks-button-group--no-wrap" : "") +
      (attributes.equalWidth ? " plexblocks-button-group--equal-width" : "") +
      (attributes.stackOnMobile
        ? " plexblocks-button-group--stack-mobile"
        : "") +
      (attributes.connected ? " plexblocks-button-group--connected" : "")
    );
  }

  function getButtonClasses(attributes, extraClassName) {
    return [
      extraClassName || "",
      "plexblocks-button-item",
      "plexblocks-button-item--" + (attributes.variant || "fill"),
      "plexblocks-button-item--" + (attributes.size || "medium"),
      "plexblocks-button-item--icon-" + (attributes.iconPosition || "left"),
      attributes.fullWidth ? "is-full-width" : "",
    ]
      .join(" ")
      .trim();
  }

  function getButtonStyleVars(attributes) {
    return {
      "--plexblocks-button-bg": attributes.backgroundColor || "#111827",
      "--plexblocks-button-text": attributes.textColor || "#ffffff",
      "--plexblocks-button-border": attributes.borderColor || "#111827",
      "--plexblocks-button-hover-bg":
        attributes.hoverBackgroundColor || "#1f2937",
      "--plexblocks-button-hover-text": attributes.hoverTextColor || "#ffffff",
      "--plexblocks-button-radius":
        String(attributes.borderRadius || 999) + "px",
      "--plexblocks-button-border-width":
        String(attributes.borderWidth || 1) + "px",
      "--plexblocks-button-font-size": String(attributes.fontSize || 16) + "px",
      "--plexblocks-button-font-weight": String(attributes.fontWeight || 600),
      "--plexblocks-button-padding-y": String(attributes.paddingY || 12) + "px",
      "--plexblocks-button-padding-x": String(attributes.paddingX || 20) + "px",
      "--plexblocks-button-icon-size": String(attributes.iconSize || 16) + "px",
      "--plexblocks-button-shadow": attributes.boxShadow || "none",
    };
  }

  function buildRel(attributes) {
    var rel = [];

    if (attributes.openInNewTab) {
      rel.push("noopener", "noreferrer");
    }

    if (attributes.relNoFollow) {
      rel.push("nofollow");
    }

    if (attributes.relSponsored) {
      rel.push("sponsored");
    }

    return rel
      .filter(function (value, index, list) {
        return list.indexOf(value) === index;
      })
      .join(" ");
  }

  function renderIcon(iconName) {
    if (!iconName || !ICONS[iconName]) {
      return null;
    }

    return createElement("span", {
      className: "plexblocks-button-item__icon",
      dangerouslySetInnerHTML: { __html: ICONS[iconName] },
    });
  }

  registerBlockType("plexblocks/button-group", {
    edit: function (props) {
      var attributes = props.attributes;
      var setAttributes = props.setAttributes;
      var blockProps = useBlockProps({
        className:
          "plexblocks-button-group-editor " + getGroupClasses(attributes),
        style: {
          "--plexblocks-button-group-gap": String(attributes.gap || 12) + "px",
        },
      });

      return createElement(
        Fragment,
        null,
        createElement(
          InspectorControls,
          null,
          createElement(
            PanelBody,
            {
              title: __("Content", "plexblocks-advanced-button-group-for-block-editor"),
              initialOpen: true,
            },
            createElement(SelectControl, {
              label: __("Direction", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.direction || "row",
              options: [
                { label: __("Row", "plexblocks-advanced-button-group-for-block-editor"), value: "row" },
                {
                  label: __("Column", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "column",
                },
              ],
              onChange: function (value) {
                setAttributes({ direction: value });
              },
            }),
            createElement(SelectControl, {
              label: __("Alignment", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.alignment || "left",
              options: [
                { label: __("Left", "plexblocks-advanced-button-group-for-block-editor"), value: "left" },
                {
                  label: __("Center", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "center",
                },
                {
                  label: __("Right", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "right",
                },
                {
                  label: __("Space Between", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "space-between",
                },
              ],
              onChange: function (value) {
                setAttributes({ alignment: value });
              },
            }),
            createElement(RangeControl, {
              label: __("Gap", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.gap || 12,
              onChange: function (value) {
                setAttributes({ gap: value || 0 });
              },
              min: 0,
              max: 40,
            }),
            createElement(ToggleControl, {
              label: __("Wrap buttons", "plexblocks-advanced-button-group-for-block-editor"),
              checked: attributes.wrap !== false,
              onChange: function (value) {
                setAttributes({ wrap: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Equal width buttons", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.equalWidth,
              onChange: function (value) {
                setAttributes({ equalWidth: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Stack on mobile", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.stackOnMobile,
              onChange: function (value) {
                setAttributes({ stackOnMobile: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Connected group", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.connected,
              onChange: function (value) {
                setAttributes({ connected: value });
              },
            }),
          ),
        ),
        createElement(
          "div",
          blockProps,
          createElement(InnerBlocks, {
            allowedBlocks: ALLOWED_BLOCKS,
            template: TEMPLATE,
            orientation:
              attributes.direction === "column" ? "vertical" : "horizontal",
            renderAppender: InnerBlocks.ButtonBlockAppender,
          }),
        ),
      );
    },
    save: function (props) {
      var attributes = props.attributes;
      var blockProps = useBlockProps.save({
        className: getGroupClasses(attributes),
        style: {
          "--plexblocks-button-group-gap": String(attributes.gap || 12) + "px",
        },
      });

      return createElement(
        "div",
        blockProps,
        createElement(InnerBlocks.Content),
      );
    },
  });

  registerBlockType("plexblocks/button-item", {
    edit: function (props) {
      var attributes = props.attributes;
      var setAttributes = props.setAttributes;
      var searchState = useState("");
      var search = searchState[0];
      var setSearch = searchState[1];
      var filteredIcons = ICON_OPTIONS.filter(function (option) {
        return (
          !search ||
          option.label.toLowerCase().indexOf(search.toLowerCase()) !== -1
        );
      });
      var blockProps = useBlockProps({
        className: getButtonClasses(
          attributes,
          "plexblocks-button-item-editor",
        ),
        style: getButtonStyleVars(attributes),
      });
      var rel = buildRel(attributes);
      var previewProps = {
        className: blockProps.className,
        style: blockProps.style,
      };

      if (attributes.url) {
        previewProps.href = attributes.url;
      }

      if (attributes.openInNewTab) {
        previewProps.target = "_blank";
      }

      if (rel) {
        previewProps.rel = rel;
      }

      return createElement(
        Fragment,
        null,
        createElement(
          InspectorControls,
          null,
          createElement(
            PanelBody,
            {
              title: __("Content", "plexblocks-advanced-button-group-for-block-editor"),
              initialOpen: true,
            },
            createElement(
              "div",
              { className: "plexblocks-button-item-editor__field" },
              createElement(
                "p",
                null,
                __("Button Label", "plexblocks-advanced-button-group-for-block-editor"),
              ),
              createElement(RichText, {
                tagName: "div",
                value: attributes.label || "",
                allowedFormats: [],
                placeholder: __("Click here", "plexblocks-advanced-button-group-for-block-editor"),
                onChange: function (value) {
                  setAttributes({ label: value });
                },
              }),
            ),
            createElement(TextControl, {
              label: __("URL", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.url || "",
              onChange: function (value) {
                setAttributes({ url: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Open in new tab", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.openInNewTab,
              onChange: function (value) {
                setAttributes({ openInNewTab: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Add nofollow", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.relNoFollow,
              onChange: function (value) {
                setAttributes({ relNoFollow: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Add sponsored", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.relSponsored,
              onChange: function (value) {
                setAttributes({ relSponsored: value });
              },
            }),
            createElement(SelectControl, {
              label: __("Preset", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.designPreset || "solid",
              options: [
                {
                  label: __("Solid", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "solid",
                },
                { label: __("Soft", "plexblocks-advanced-button-group-for-block-editor"), value: "soft" },
                {
                  label: __("Outline", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "outline",
                },
                { label: __("Dark", "plexblocks-advanced-button-group-for-block-editor"), value: "dark" },
              ],
              onChange: function (value) {
                setAttributes(
                  Object.assign({ designPreset: value }, PRESETS[value] || {}),
                );
              },
            }),
            createElement(SelectControl, {
              label: __("Variant", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.variant || "fill",
              options: [
                { label: __("Fill", "plexblocks-advanced-button-group-for-block-editor"), value: "fill" },
                {
                  label: __("Outline", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "outline",
                },
                {
                  label: __("Ghost", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "ghost",
                },
              ],
              onChange: function (value) {
                setAttributes({ variant: value });
              },
            }),
            createElement(SelectControl, {
              label: __("Size", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.size || "medium",
              options: [
                {
                  label: __("Small", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "small",
                },
                {
                  label: __("Medium", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "medium",
                },
                {
                  label: __("Large", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "large",
                },
              ],
              onChange: function (value) {
                setAttributes({ size: value });
              },
            }),
            createElement(ToggleControl, {
              label: __("Full width", "plexblocks-advanced-button-group-for-block-editor"),
              checked: !!attributes.fullWidth,
              onChange: function (value) {
                setAttributes({ fullWidth: value });
              },
            }),
            createElement(SelectControl, {
              label: __("Icon position", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.iconPosition || "left",
              options: [
                { label: __("Left", "plexblocks-advanced-button-group-for-block-editor"), value: "left" },
                {
                  label: __("Right", "plexblocks-advanced-button-group-for-block-editor"),
                  value: "right",
                },
              ],
              onChange: function (value) {
                setAttributes({ iconPosition: value });
              },
            }),
            createElement(TextControl, {
              label: __("Search icons", "plexblocks-advanced-button-group-for-block-editor"),
              value: search,
              onChange: function (value) {
                setSearch(value);
              },
            }),
            createElement(
              "div",
              { className: "plexblocks-button-item-editor__icon-grid" },
              filteredIcons.map(function (option) {
                return createElement(
                  Button,
                  {
                    key: option.value || "none",
                    variant:
                      attributes.iconName === option.value
                        ? "primary"
                        : "secondary",
                    className: "plexblocks-button-item-editor__icon-option",
                    onClick: function () {
                      setAttributes({ iconName: option.value });
                    },
                  },
                  option.value
                    ? createElement("span", {
                        className:
                          "plexblocks-button-item-editor__icon-option-preview",
                        dangerouslySetInnerHTML: {
                          __html: ICONS[option.value],
                        },
                      })
                    : createElement(
                        "span",
                        {
                          className:
                            "plexblocks-button-item-editor__icon-option-preview is-empty",
                        },
                        "x",
                      ),
                  createElement(
                    "span",
                    {
                      className:
                        "plexblocks-button-item-editor__icon-option-label",
                    },
                    option.label,
                  ),
                );
              }),
            ),
          ),
          createElement(
            PanelBody,
            {
              title: __("Style", "plexblocks-advanced-button-group-for-block-editor"),
              initialOpen: false,
            },
            createElement(RangeControl, {
              label: __("Border radius", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.borderRadius || 999,
              onChange: function (value) {
                setAttributes({ borderRadius: value || 0 });
              },
              min: 0,
              max: 999,
            }),
            createElement(RangeControl, {
              label: __("Border width", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.borderWidth || 1,
              onChange: function (value) {
                setAttributes({ borderWidth: value || 0 });
              },
              min: 0,
              max: 8,
            }),
            createElement(RangeControl, {
              label: __("Font size", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.fontSize || 16,
              onChange: function (value) {
                setAttributes({ fontSize: value || 10 });
              },
              min: 10,
              max: 32,
            }),
            createElement(RangeControl, {
              label: __("Font weight", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.fontWeight || 600,
              onChange: function (value) {
                setAttributes({ fontWeight: value || 400 });
              },
              min: 300,
              max: 900,
              step: 100,
            }),
            createElement(RangeControl, {
              label: __("Padding Y", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.paddingY || 12,
              onChange: function (value) {
                setAttributes({ paddingY: value || 0 });
              },
              min: 0,
              max: 30,
            }),
            createElement(RangeControl, {
              label: __("Padding X", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.paddingX || 20,
              onChange: function (value) {
                setAttributes({ paddingX: value || 0 });
              },
              min: 0,
              max: 50,
            }),
            createElement(RangeControl, {
              label: __("Icon size", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.iconSize || 16,
              onChange: function (value) {
                setAttributes({ iconSize: value || 10 });
              },
              min: 10,
              max: 36,
            }),
            createElement(TextControl, {
              label: __("Shadow", "plexblocks-advanced-button-group-for-block-editor"),
              value: attributes.boxShadow || "",
              onChange: function (value) {
                setAttributes({ boxShadow: value });
              },
            }),
            createElement(
              "p",
              null,
              __("Background", "plexblocks-advanced-button-group-for-block-editor"),
            ),
            createElement(ColorPalette, {
              value: attributes.backgroundColor,
              onChange: function (value) {
                setAttributes({ backgroundColor: value || "#111827" });
              },
            }),
            createElement("p", null, __("Text", "plexblocks-advanced-button-group-for-block-editor")),
            createElement(ColorPalette, {
              value: attributes.textColor,
              onChange: function (value) {
                setAttributes({ textColor: value || "#ffffff" });
              },
            }),
            createElement("p", null, __("Border", "plexblocks-advanced-button-group-for-block-editor")),
            createElement(ColorPalette, {
              value: attributes.borderColor,
              onChange: function (value) {
                setAttributes({ borderColor: value || "#111827" });
              },
            }),
            createElement(
              "p",
              null,
              __("Hover background", "plexblocks-advanced-button-group-for-block-editor"),
            ),
            createElement(ColorPalette, {
              value: attributes.hoverBackgroundColor,
              onChange: function (value) {
                setAttributes({ hoverBackgroundColor: value || "#1f2937" });
              },
            }),
            createElement(
              "p",
              null,
              __("Hover text", "plexblocks-advanced-button-group-for-block-editor"),
            ),
            createElement(ColorPalette, {
              value: attributes.hoverTextColor,
              onChange: function (value) {
                setAttributes({ hoverTextColor: value || "#ffffff" });
              },
            }),
          ),
        ),
        createElement(
          attributes.url ? "a" : "span",
          previewProps,
          attributes.iconPosition !== "right"
            ? renderIcon(attributes.iconName)
            : null,
          createElement(RichText, {
            tagName: "span",
            className: "plexblocks-button-item__label",
            value: attributes.label || "",
            allowedFormats: [],
            placeholder: __("Click here", "plexblocks-advanced-button-group-for-block-editor"),
            onChange: function (value) {
              setAttributes({ label: value });
            },
          }),
          attributes.iconPosition === "right"
            ? renderIcon(attributes.iconName)
            : null,
        ),
      );
    },
    save: function (props) {
      var attributes = props.attributes;
      var blockProps = useBlockProps.save({
        className: getButtonClasses(attributes),
        style: getButtonStyleVars(attributes),
      });
      var rel = buildRel(attributes);
      var buttonProps = Object.assign({}, blockProps);

      if (attributes.url) {
        buttonProps.href = attributes.url;
      }

      if (attributes.openInNewTab) {
        buttonProps.target = "_blank";
      }

      if (rel) {
        buttonProps.rel = rel;
      }

      return createElement(
        attributes.url ? "a" : "span",
        buttonProps,
        attributes.iconPosition !== "right"
          ? renderIcon(attributes.iconName)
          : null,
        createElement(RichText.Content, {
          tagName: "span",
          className: "plexblocks-button-item__label",
          value:
            attributes.label || __("Click here", "plexblocks-advanced-button-group-for-block-editor"),
        }),
        attributes.iconPosition === "right"
          ? renderIcon(attributes.iconName)
          : null,
      );
    },
  });
})(
  window.wp.blocks,
  window.wp.blockEditor,
  window.wp.components,
  window.wp.element,
  window.wp.i18n,
);
