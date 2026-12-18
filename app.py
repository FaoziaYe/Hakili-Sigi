import os
from dotenv import load_dotenv
from flask import Flask, render_template, jsonify, redirect, url_for
import requests

load_dotenv()

app = Flask(
    __name__,
    static_folder="public/static",
    static_url_path="/static"
)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

# YouTube API settings
YOUTUBE_API_KEY = os.getenv('YOUTUBE_API_KEY', '')
YOUTUBE_CHANNEL_ID = os.getenv('YOUTUBE_CHANNEL_ID', '')
YOUTUBE_MAX_RESULTS = 6


# ==========================================
# PAGE ROUTES
# ==========================================

@app.route('/')
def homepage():
    return render_template('homepage.html')


@app.route('/about')
def about():
    return render_template('about.html')


@app.route('/productions')
def productions():
    return render_template('production.html')


@app.route('/collaborations')
def collaborations():
    return redirect(url_for('productions'))


@app.route('/teaching/workshops')
def workshops():
    return render_template('workshops.html')


@app.route('/teaching/academic')
def academic_teaching():
    return render_template('academic.html')


@app.route('/teaching/sigi-ni')
def sigi_ni():
    return render_template('sigini.html')


# ==========================================
# YOUTUBE API
# ==========================================

@app.route('/api/youtube')
def youtube_videos():

    if not YOUTUBE_API_KEY or not YOUTUBE_CHANNEL_ID:
        return jsonify({
            'videos': [],
            'message': 'YouTube API not configured'
        })

    try:
        response = requests.get(
            'https://www.googleapis.com/youtube/v3/search',
            params={
                'key': YOUTUBE_API_KEY,
                'channelId': YOUTUBE_CHANNEL_ID,
                'part': 'snippet',
                'order': 'date',
                'type': 'video',
                'maxResults': YOUTUBE_MAX_RESULTS
            },
            timeout=10
        )

        response.raise_for_status()
        data = response.json()

        videos = []

        for item in data.get('items', []):
            video_id = item['id']['videoId']
            snippet = item['snippet']

            videos.append({
                'id': video_id,
                'thumbnail': f'https://img.youtube.com/vi/{video_id}/maxresdefault.jpg',
                'title': snippet['title'],
                'published': snippet['publishedAt'][:10]
            })

        return jsonify({'videos': videos})

    except requests.exceptions.RequestException:
        app.logger.warning('YouTube API request failed')

        return jsonify({
            'videos': [],
            'error': 'Could not fetch videos'
        }), 500


# ==========================================
# RUN APPLICATION LOCALLY
# ==========================================

if __name__ == '__main__':
    app.run(debug=True)