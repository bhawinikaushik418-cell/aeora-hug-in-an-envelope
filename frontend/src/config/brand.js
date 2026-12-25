/**
 * ============================================================
 * AEORA — Single Source of Truth for Brand Assets & Campaign Copy
 * Replace any logo path here to update the entire application.
 * ============================================================
 */
export const BRAND = {
  name: 'AEORA',
  brandTagline: 'UNDERSTAND. INTEGRATE. BECOME.',
  campaignName: 'Hug in an Envelope',
  campaignTagline: 'Mind the Gift',
  mainSiteUrl: import.meta.env.VITE_MAIN_SITE_URL || 'https://www.aeora.com',
  suggestedDomain: 'gift.aeora.com',
  // Centralized replaceable logo assets (transparent PNGs)
  assets: {
    logoFull: '/assets/aeora-logo-full.png',          // Dark slate & gold (for ivory stationery)
    logoFullLight: '/assets/aeora-logo-full-light.png', // Champagne ivory & gold (for burgundy/navy)
    emblem: '/assets/aeora-emblem.png',               // Circular gold ring + butterfly
    butterfly: '/assets/aeora-butterfly.png',         // Butterfly only
    butterflyGold: '/assets/aeora-butterfly-gold.png', // Gold embossed butterfly (wax seal & foil)
  },
};

export const OCCASIONS = [
  {
    id: 'christmas',
    label: 'Christmas',
    badge: 'Christmas Edition',
    yearLabel: 'Merry & Bright',
    emoji: '🎄',
    greetingPrefix: 'Merry Christmas,',
    envelopeAccent: 'Burgundy wax, forest green & warm ivory',
    themeClass: 'theme-christmas',
    cardHeaderTag: "Season's Greetings · Christmas",
  },
  {
    id: 'new_year',
    label: 'New Year',
    badge: 'New Year Edition',
    yearLabel: 'Welcome 2027',
    emoji: '✨',
    greetingPrefix: 'Happy New Year,',
    envelopeAccent: 'Calm wrapped in midnight & starlight',
    themeClass: 'theme-new-year',
    cardHeaderTag: "Season's Greetings · 2027",
  },
];

export const RELATIONSHIPS = [
  {
    id: 'friend',
    label: 'Friend',
    defaultMessage:
      "You've held space for everyone this year. Now it's your turn. This one's just for you, whenever you're ready. 💛",
  },
  {
    id: 'partner',
    label: 'Partner',
    defaultMessage:
      "You carry so much, so gracefully. Here's a little room that's only yours. I love you. ❤️",
  },
  {
    id: 'parent',
    label: 'Parent',
    defaultMessage:
      "You've always listened to us. This year, someone will listen to you. With all my love. 💛",
  },
  {
    id: 'sibling',
    label: 'Sibling',
    defaultMessage:
      "You'll always have me. Now you've got a little extra too. Open it whenever. 💛",
  },
  {
    id: 'someone_special',
    label: 'Someone special',
    defaultMessage:
      "Thinking of you. Here's a little calm, just for you. 🦋",
  },
];

export const COPY = {
  create: {
    heading: 'Send a Hug in an Envelope',
    subtitle: 'A little calm, wrapped up for someone you love.',
    receiverLabel: "Who's it for?",
    receiverPlaceholder: 'Enter their name',
    relationshipLabel: 'Relationship',
    messageLabel: 'Your note',
    messageHelper: "We've written one for you. Make it yours.",
    senderLabel: 'From (optional)',
    senderPlaceholder: 'Your name — or leave blank to send softly',
    sealButton: 'Seal it 🦋',
    nextButton: 'Send the hug',
    maxMessageLength: 500,
  },
  envelope: {
    forPrefix: 'For',
    tapInstruction: 'Tap to open',
  },
  scratch: {
    prompt: 'Scratch for your gift',
    promptSub: 'Gently rub the gold foil with your finger or mouse',
    revealedTitle: 'Free sessions, just for you',
    claimButton: 'Claim my hug',
    saveButton: 'Save for later',
    savedLabel: 'Saved on this device',
    revealAccessibleButton: 'Reveal without scratching',
    alreadyClaimedHeading: 'This hug has been claimed',
    alreadyClaimedSub:
      'Your free sessions are reserved privately for you whenever you are ready.',
    expiredHeading: 'This envelope has rested too long',
    expiredSub:
      'This gift has passed its expiry date and can no longer be redeemed.',
    // Exact supporting text & privacy notice from the reference screenshot / copy
    supportingNotice:
      "Free sessions are with supervised Trainee Counsellors, for adults 18+, and start in January. Availability depends on a short wellbeing check and open places. It's completely private: nobody is told whether you use this gift.",
    privacyPill: '100% private — the sender is never notified',
  },
  share: {
    heading: 'Your hug is ready to travel.',
    subheading:
      'Share this private link however feels warmest. Only the person with this link can open the envelope.',
    emailSubject: 'Someone has sent you a little hug 🦋',
    emailBody:
      "A little something has been sent your way. Open it whenever you're ready.",
    whatsappTemplate: (link) =>
      `Sent you a little hug 🦋 Open it whenever you're ready: ${link}`,
    privacyNote:
      'For their privacy, we never tell you whether or when your gift is opened, claimed, or used.',
  },
};

export function getOccasionMeta(id) {
  return OCCASIONS.find((o) => o.id === id) || OCCASIONS[0];
}

export function getRelationshipMeta(id) {
  return RELATIONSHIPS.find((r) => r.id === id) || RELATIONSHIPS[0];
}
