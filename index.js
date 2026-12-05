(() => {
  const colors = {};
  const assign = (color, keys) => keys.split(' ').forEach(key => { colors[key] = color; });
  assign('#101519', 'BACKGROUND_BASE_LOWEST BACKGROUND_TERTIARY BG_BASE_TERTIARY');
  assign('#161C20', 'BACKGROUND_BASE_LOWER BACKGROUND_PRIMARY BG_BASE_PRIMARY CHAT_BACKGROUND');
  assign('#1C2429', 'BACKGROUND_BASE_LOW BACKGROUND_SECONDARY BG_BASE_SECONDARY CARD_PRIMARY_BG');
  assign('#232D33', 'BACKGROUND_SURFACE_HIGH BACKGROUND_FLOATING CHANNELTEXTAREA_BACKGROUND INPUT_BACKGROUND');
  assign('#29353B', 'BACKGROUND_SURFACE_HIGHER BACKGROUND_MOBILE_SECONDARY');
  assign('#303D43', 'BACKGROUND_SURFACE_HIGHEST');
  assign('#161C20', 'BACKGROUND_MOBILE_PRIMARY');
  assign('#E0E8E8', 'TEXT_NORMAL TEXT_DEFAULT HEADER_PRIMARY INTERACTIVE_ACTIVE');
  assign('#B8C7CA', 'TEXT_SECONDARY HEADER_SECONDARY INTERACTIVE_NORMAL');
  assign('#99AAAF', 'TEXT_MUTED CHANNELS_DEFAULT');
  assign('#94DFD1', 'TEXT_LINK TEXT_BRAND MENTION_FOREGROUND');
  assign('#94DFD121', 'MENTION_BACKGROUND BACKGROUND_MENTIONED BACKGROUND_MODIFIER_SELECTED');
  assign('#B8C7CA14', 'BACKGROUND_MODIFIER_HOVER BORDER_SUBTLE BACKGROUND_MODIFIER_ACCENT');
  return { default: plugin({ preInit({ themes }) {
    themes.registerGroup('vez', { name: 'vez' });
    themes.registerTheme('vez', 'stillwater', {
      name: 'Stillwater', description: 'Slate and sea glass. For Ash, Dark and Onyx.',
      getColors: () => ({ semantic: { dark: colors, darker: colors, midnight: colors } })
    });
  } }) };
})()
