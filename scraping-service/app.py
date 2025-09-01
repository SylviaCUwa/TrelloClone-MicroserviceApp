from flask import Flask, jsonify
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
import os

app = Flask(__name__)
CORS(app)  # Allow requests from your .NET backend

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy'})

@app.route('/scrape', methods=['GET'])
def scrape_images():
    try:
        url = 'https://trello.com/'
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        response = requests.get(url, headers=headers)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        images = []
        for img in soup.find_all('img'):
            img_url = img.get('src')
            if img_url:
                # Handle relative URLs
                if img_url.startswith('//'):
                    images.append('https:' + img_url)
                elif img_url.startswith('/'):
                    images.append('https://trello.com' + img_url)
                elif img_url.startswith('http'):
                    images.append(img_url)
        
        return jsonify({
            'images': images, 
            'count': len(images),
            'source': 'trello.com'
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=True)