class RedditImageViewer {
    constructor() {
        this.images = [];
        this.currentIndex = 0;
        this.isPlaying = false;
        this.intervalId = null;
        this.displayTime = 2000; // milliseconds
        this.imageLimit = 100;
        this.subreddits = ['cats', 'aww'];

        this.initElements();
        this.attachEventListeners();
    }

    initElements() {
        this.mainImage = document.getElementById('mainImage');
        this.loading = document.getElementById('loading');
        this.imageInfo = document.getElementById('imageInfo');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.subredditInput = document.getElementById('subreddits');
        this.displayTimeInput = document.getElementById('displayTime');
        this.imageLimitInput = document.getElementById('imageLimit');
    }

    attachEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.nextBtn.addEventListener('click', () => this.showNext());
    }

    async start() {
        this.subreddits = this.subredditInput.value.split(',').map(s => s.trim());
        this.displayTime = parseInt(this.displayTimeInput.value) * 1000;
        this.imageLimit = parseInt(this.imageLimitInput.value);

        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        this.nextBtn.disabled = false;
        this.loading.textContent = 'Loading images from Reddit...';
        this.loading.classList.remove('hidden');

        await this.fetchImages();

        if (this.images.length > 0) {
            this.isPlaying = true;
            this.currentIndex = 0;
            this.showCurrent();
            this.startAutoPlay();
        } else {
            this.loading.textContent = 'No images found. Try different subreddits.';
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            this.nextBtn.disabled = true;
        }
    }

    pause() {
        if (this.isPlaying) {
            this.isPlaying = false;
            this.pauseBtn.textContent = 'Resume';
            this.stopAutoPlay();
        } else {
            this.isPlaying = true;
            this.pauseBtn.textContent = 'Pause';
            this.startAutoPlay();
        }
    }

    async fetchImages() {
        this.images = [];

        for (const subreddit of this.subreddits) {
            try {
                const url = `https://www.reddit.com/r/${subreddit}.json?limit=${this.imageLimit}`;
                const response = await fetch(url);

                if (!response.ok) {
                    console.error(`Error fetching r/${subreddit}:`, response.status);
                    continue;
                }

                const data = await response.json();
                const posts = data.data.children;

                posts.forEach(post => {
                    const postData = post.data;
                    const url = postData.url;

                    // Check if URL is a direct image link
                    if (this.isImageUrl(url)) {
                        this.images.push({
                            url: url,
                            title: postData.title,
                            subreddit: postData.subreddit,
                            author: postData.author
                        });
                    }
                });
            } catch (error) {
                console.error(`Error fetching r/${subreddit}:`, error);
            }
        }

        // Shuffle images
        this.shuffleArray(this.images);
    }

    isImageUrl(url) {
        return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    showCurrent() {
        if (this.images.length === 0) return;

        const image = this.images[this.currentIndex];

        // Hide current image while loading
        this.mainImage.classList.remove('visible');
        this.loading.textContent = 'Loading image...';
        this.loading.classList.remove('hidden');

        // Create a new image to preload
        const img = new Image();
        img.onload = () => {
            this.mainImage.src = image.url;
            this.mainImage.classList.add('visible');
            this.loading.classList.add('hidden');
            this.updateImageInfo(image);
        };
        img.onerror = () => {
            console.error('Failed to load image:', image.url);
            this.showNext(); // Skip to next image
        };
        img.src = image.url;
    }

    updateImageInfo(image) {
        this.imageInfo.innerHTML = `
            <strong>${image.title}</strong><br>
            r/${image.subreddit} | by u/${image.author} | ${this.currentIndex + 1}/${this.images.length}
        `;
        this.imageInfo.classList.remove('hidden');
    }

    showNext() {
        if (this.images.length === 0) return;

        this.currentIndex = (this.currentIndex + 1) % this.images.length;

        // Refetch images if we've looped through all
        if (this.currentIndex === 0) {
            this.loading.textContent = 'Fetching more images...';
            this.loading.classList.remove('hidden');
            this.fetchImages().then(() => {
                if (this.images.length > 0) {
                    this.currentIndex = 0;
                    this.showCurrent();
                }
            });
        } else {
            this.showCurrent();
        }
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.intervalId = setInterval(() => {
            this.showNext();
        }, this.displayTime);
    }

    stopAutoPlay() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}

// Initialize the viewer when the page loads
window.addEventListener('DOMContentLoaded', () => {
    new RedditImageViewer();
});
