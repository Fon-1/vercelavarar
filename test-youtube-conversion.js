// Test file để kiểm tra function convertYouTubeToEmbed

// Simulate the function (since we can't import TypeScript directly)
function convertYouTubeToEmbed(url) {
  if (!url || (!url.includes('youtube.com') && !url.includes('youtu.be'))) {
    return url;
  }

  let videoId = '';

  try {
    // Handle live stream URLs: https://www.youtube.com/live/VIDEO_ID
    if (url.includes('/live/')) {
      const match = url.match(/\/live\/([\w-]+)/);
      if (match) {
        videoId = match[1];
      }
    } else if (url.includes('watch?v=')) {
    // Handle watch URLs: https://www.youtube.com/watch?v=VIDEO_ID
      const match = url.match(/watch\?v=([\w-]+)/);
      if (match) {
        videoId = match[1];
      }
    } else if (url.includes('youtu.be/')) {
    // Handle youtu.be URLs: https://youtu.be/VIDEO_ID
      const match = url.match(/youtu\.be\/([\w-]+)/);
      if (match) {
        videoId = match[1];
      }
    } else if (url.includes('/embed/')) {
    // Handle embed URLs (already in correct format)
      return url;
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
  } catch (error) {
    console.error('Error converting YouTube URL:', error);
  }

  return url;
}

// Test với URL bạn cung cấp
const testUrl = 'https://www.youtube.com/live/5fFzUeR4sL8?si=b67G1SZZgkVDlY5V';
const convertedUrl = convertYouTubeToEmbed(testUrl);

console.log('=== YouTube URL Conversion Test ===');
console.log('Original URL:', testUrl);
console.log('Converted URL:', convertedUrl);
console.log('Expected URL: https://www.youtube.com/embed/5fFzUeR4sL8');
console.log('Test passed:', convertedUrl === 'https://www.youtube.com/embed/5fFzUeR4sL8');

// Test với các URL khác
const testCases = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://youtu.be/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/dQw4w9WgXcQ',
  'https://www.youtube.com/live/5fFzUeR4sL8?si=b67G1SZZgkVDlY5V'
];

console.log('\n=== Additional Test Cases ===');
testCases.forEach((url, index) => {
  const converted = convertYouTubeToEmbed(url);
  console.log(`${index + 1}. ${url} => ${converted}`);
});
