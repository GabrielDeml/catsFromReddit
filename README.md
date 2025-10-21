# Cats from Reddit - Web Version

A web-based image viewer that displays images from Reddit subreddits in a slideshow format. This is a web port of the original Python/Pygame desktop application.

## Features

- Fetches images from multiple Reddit subreddits
- Automatic slideshow with configurable display time
- Customizable subreddit selection
- Pause/resume and manual navigation controls
- Responsive design that works on desktop and mobile
- Clean, modern UI with dark theme

## How to Use

### Local Usage

1. Simply open `index.html` in your web browser
2. Configure your preferences:
   - **Subreddits**: Enter comma-separated subreddit names (e.g., "cats,aww,eyebleach")
   - **Display time**: How long to show each image (in seconds)
   - **Image limit**: How many posts to fetch from each subreddit
3. Click "Start" to begin the slideshow
4. Use the controls:
   - **Pause/Resume**: Pause or resume the automatic slideshow
   - **Next**: Manually skip to the next image

### Web Server Usage

For better CORS compatibility, you can serve it with a local web server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (with http-server)
npx http-server
```

Then open `http://localhost:8000` in your browser.

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling and layout
- `app.js` - JavaScript logic for fetching and displaying images
- `aww.py` - Original Python desktop version

## Differences from Original

The web version includes several improvements over the original Python version:

1. **No installation required** - runs directly in any modern web browser
2. **Better user controls** - pause/resume, manual navigation, configurable settings
3. **More flexible** - easily change subreddits without editing code
4. **Image information display** - shows post title, subreddit, and author
5. **Responsive design** - works on different screen sizes
6. **Error handling** - gracefully handles failed image loads

## Technical Details

- Uses Reddit's JSON API (no authentication required)
- Filters for direct image links only (.jpg, .jpeg, .png, .gif, .webp)
- Shuffles images for variety
- Automatically refetches when cycling through all images
- Preloads images to prevent flickering

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Notes

- Reddit's API has rate limits - if you make too many requests, you may be temporarily blocked
- Some posts may not load if the image URL is invalid or the host blocks hotlinking
- For best results, use subreddits that primarily contain image posts

## License

Free to use and modify.
