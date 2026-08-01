/**
 * PERSONALIZE YOUR GIFT HERE
 * Change her name, music, photos, and messages in one place.
 */

export const giftConfig = {
  // Her name (appears throughout the experience)
  herName: 'Sandraa',

  // Optional nickname for softer moments
  nickname: 'My Love',

  // Background music
  // Place an mp3 in /public/music/ and set the path below.
  // Leave empty string to hide the music player.
  musicUrl: `${import.meta.env.BASE_URL}music/background.mp3`,
  musicTitle: 'Our Song',

  // Optional photos (place files in /public/photos/)
  // Use: { src: `${import.meta.env.BASE_URL}photos/1.jpg`, caption: '...' }
  photos: [
    // { src: `${import.meta.env.BASE_URL}photos/1.jpg`, caption: 'One of my favorite moments' },
  ],

  // Relationship start
  startedMonth: 'January',
  startedYear: '2026',

  // Appreciation cards
  specialCards: [
    {
      title: 'Your Smile',
      text: 'You have a way of making normal moments feel special.',
    },
    {
      title: 'Your Presence',
      text: 'Even simple conversations with you mean something to me.',
    },
    {
      title: 'Your Heart',
      text: 'I appreciate the kindness and care you show.',
    },
    {
      title: 'Your Support',
      text: 'Thank you for being someone I can share my days with.',
    },
  ],

  // Appreciation messages (appear one by one)
  appreciations: [
    'I appreciate your time.',
    'I appreciate your patience.',
    'I appreciate your laughter.',
    'I appreciate the little things you do.',
    'I appreciate the happiness you bring.',
    'I appreciate how you listen.',
    'I appreciate your honesty.',
    'I appreciate your warmth.',
    'I appreciate the way you care.',
    'I appreciate your soft strength.',
    'I appreciate every message you send.',
    'I appreciate how you make ordinary days brighter.',
    'I appreciate your presence in quiet moments.',
    'I appreciate your kindness.',
    'I appreciate the comfort of talking to you.',
    'I appreciate your smile when I need it most.',
    'I appreciate how real you are with me.',
    'I appreciate the space you give me to be myself.',
    'I appreciate that you chose to stay.',
    'I appreciate that you are here.',
  ],

  // Future possibilities
  futureMoments: [
    { label: 'More laughs', detail: 'The kind that linger long after.' },
    { label: 'More conversations', detail: 'Late nights and quiet mornings.' },
    { label: 'More adventures', detail: 'Places we have not seen yet.' },
    { label: 'More pictures', detail: 'Moments worth keeping forever.' },
    { label: 'More moments together', detail: 'Small and meaningful ones.' },
  ],

  // Love letter
  letter: {
    greeting: 'Dear My Love,',
    paragraphs: [
      "Today is Girlfriend's Day, and I wanted to create something different.",
      'I know our story is still young, but I want you to know that your presence already means a lot to me.',
      'Thank you for your time, your kindness, your smile, and for being part of my life.',
      'This website is just a small reminder that you are appreciated.',
    ],
    closing: "Happy Girlfriend's Day",
    signature: 'Built with love, just for you.',
  },
}
