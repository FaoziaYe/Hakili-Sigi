import os
from dotenv import load_dotenv

load_dotenv()
from flask import Flask, render_template, request, jsonify, redirect, url_for
import sqlite3
from datetime import datetime
import requests

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

# YouTube API settings
YOUTUBE_API_KEY = os.getenv('YOUTUBE_API_KEY', '')
YOUTUBE_CHANNEL_ID = os.getenv('YOUTUBE_CHANNEL_ID', '')
YOUTUBE_MAX_RESULTS = 6
#Path to the SQLite database file
DATABASE = 'contact.db'

# sqlite3 functions to create and use the database
def get_db():
    """
    Opens a connection to the SQLite database file.
    Returns the connection object so we can run queries on it.
    """
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """
    Creates the contact submissions table
    """
    conn = get_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS contact_submissions (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            name         TEXT    NOT NULL,
            email        TEXT    NOT NULL,
            reason       TEXT    NOT NULL DEFAULT 'other',
            message      TEXT    NOT NULL,
            submitted_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
            is_read      INTEGER NOT NULL DEFAULT 0
        )
    ''')
    conn.commit()
    conn.close()

# PAGE ROUTES
@app.route('/')
def homepage():
    """Serves the homepage."""
    return render_template('homepage.html')


@app.route('/about')
def about():
    """Serves the About page"""
    return render_template('about.html')


@app.route('/productions')
def productions():
    """Serves the Productions page"""
    return render_template('production.html')


@app.route('/collaborations')
def collaborations():
    """
    Redirects /collaborations to /productions,
    since productions and Collaborations are on the same page.
    """
    return redirect(url_for('productions'))


@app.route('/teaching/workshops')
def workshops():
    """Serves the Workshops & Masterclasses page."""
    return render_template('workshops.html')


@app.route('/teaching/academic')
def academic_teaching():
    """Serves the Academic Teaching page."""
    return render_template('academic.html')


@app.route('/teaching/sigi-ni')
def sigi_ni():
    """Serves the Sigi-Ni page."""
    return render_template('sigini.html')

# API ROUTES
# These return JSON data instead of HTML pages

@app.route('/api/youtube')
def youtube_videos():
    if not YOUTUBE_API_KEY or not YOUTUBE_CHANNEL_ID:
        return jsonify({'videos': [], 'message': 'API key not configured'})

    try:
        # Call the YouTube Data API
        response = requests.get(
            'https://www.googleapis.com/youtube/v3/search',
            params={
                'key':        YOUTUBE_API_KEY,
                'channelId':  YOUTUBE_CHANNEL_ID,
                'part':       'snippet',
                'order':      'date',
                'type':       'video',
                'maxResults': YOUTUBE_MAX_RESULTS
            },
            timeout=10  # stop waiting after 10 seconds
        )
        response.raise_for_status()
        data = response.json()

        # Format each video for the frontend
        videos = []
        for item in data.get('items', []):
            video_id = item['id']['videoId']
            snippet  = item['snippet']
            videos.append({
                'id':        video_id,
                'thumbnail': f'https://img.youtube.com/vi/{video_id}/maxresdefault.jpg',
                'title':     snippet['title'],
                'published': snippet['publishedAt'][:10]  # date only
            })

        return jsonify({'videos': videos})

    except requests.exceptions.RequestException as e:
        print(f'YouTube API error: {e}')
        return jsonify({'videos': [], 'error': 'Could not fetch videos'}), 500


@app.route('/contact', methods=['POST'])
def handle_contact():
    """
    Receives the contact form submission from script.js.
    """
    # Get the JSON data sent by script.js
    data = request.get_json()

    # If no data was received, return an error
    if not data:
        return jsonify({'success': False, 'error': 'No data received'}), 400

    # Extract each field, .strip() removes extra spaces
    name    = data.get('name',    '').strip()
    email   = data.get('email',   '').strip()
    reason  = data.get('reason',  'other').strip()
    message = data.get('message', '').strip()

    # Check required fields are not empty
    if not name or not email or not message:
        return jsonify({'success': False, 'error': 'Missing required fields'}), 400
    try:
        conn = get_db()
        conn.execute(
            '''INSERT INTO contact_submissions (name, email, reason, message)
               VALUES (?, ?, ?, ?)''',
            (name, email, reason, message)   #values replace the ? placeholders
        )
        conn.commit()
        conn.close()
    except Exception as e:
        print(f'Database error: {e}')
        return jsonify({'success': False, 'error': 'Database error'}), 500
    return jsonify({'success': True})

# Initialize the database
init_db()

# Run the application
if __name__ == '__main__':
    app.run(debug=True)