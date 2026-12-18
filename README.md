
<div align="center">

<img src="./public/static/assets/logo.webp" width="100" alt="Hakili'Sigi Logo"/>

# Hakili'Sigi

### 𝑨𝒓𝒕 · 𝑴𝒐𝒗𝒆𝒎𝒆𝒏𝒕 · 𝑪𝒖𝒍𝒕𝒖𝒓𝒆

A professional bilingual artist portfolio website designed and developed for Lacina Coulibaly, dancer, choreographer, and artistic director of Cie Hakili'Sigi.

![Python](https://img.shields.io/badge/Python-754458?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-B87D91?style=for-the-badge&logo=flask&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-B87D91?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-EAC8D3?style=for-the-badge&logo=javascript&logoColor=754458)
![WebP](https://img.shields.io/badge/WebP-EAC8D3?style=for-the-badge&logoColor=754458)

<img src="./screenshots/homepage-dark.webp" width="95%" alt="Hakili'Sigi Homepage"/>

</div>

---

## <img src="https://api.iconify.design/lucide/flower-2.svg?color=%23B87D91" width="24"/> About the Project

Hakili'Sigi is an artist portfolio website created to showcase the artistic journey, choreographic productions, international collaborations, and educational initiatives of Lacina Coulibaly.

The platform combines an elegant visual identity with responsive web design and backend functionality, providing visitors with an immersive experience centered on contemporary dance and African cultural heritage.

The project was independently designed and developed by Faozia Coulibaly.

---

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23B87D91" width="24"/> Key Features

| Feature | Description |
|---|---|
| Artist Portfolio | Professional biography and artistic statement |
| Productions | Choreographic works and international collaborations |
| Teaching & Pedagogy | Workshops, masterclasses, academic teaching, and the Sigi-Ni method |
| Responsive Design | Layout adapted to desktop, tablet, and mobile devices |
| Dark & Light Modes | Theme switching with persistent user preferences |
| Bilingual Support | English and French through Google Translate |
| Dynamic Navigation | Dropdown menus and active-page indicators |
| YouTube Integration | Dynamic video retrieval using the YouTube Data API |
| Direct Email Contact | Clickable email address for direct communication |
| Social Media | Integration with Instagram and Facebook |
| Media Optimization | Compressed WebP photographs |
| Secure Configuration | Environment variables for application credentials |

---

## <img src="https://api.iconify.design/lucide/monitor.svg?color=%23B87D91" width="24"/> Website Gallery

<div align="center">

### Homepage

<img src="./screenshots/homepage-dark.webp" width="95%" alt="Homepage"/>

<br/>

<table>
<tr>
<td width="50%" align="center">
<b>Artist Biography</b><br/><br/>
<img src="./screenshots/about.webp" width="100%" alt="About Page"/>
</td>
<td width="50%" align="center">
<b>Productions</b><br/><br/>
<img src="./screenshots/productions.webp" width="100%" alt="Productions Page"/>
</td>
</tr>
<tr>
<td width="50%" align="center">
<b>Workshops & Masterclasses</b><br/><br/>
<img src="./screenshots/workshops.webp" width="100%" alt="Workshops Page"/>
</td>
<td width="50%" align="center">
<b>Contact</b><br/><br/>
<img src="./screenshots/contact.webp" width="100%" alt="Direct Email Contact Section"/>
</td>
</tr>
</table>

</div>

---

## <img src="https://api.iconify.design/lucide/code-2.svg?color=%23B87D91" width="24"/> Technology Stack

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-B87D91?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-B87D91?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-B87D91?style=flat-square&logo=javascript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-B87D91?style=flat-square&logo=bootstrap&logoColor=white)
![Jinja2](https://img.shields.io/badge/Jinja2-B87D91?style=flat-square&logo=jinja&logoColor=white)

### Backend

![Python](https://img.shields.io/badge/Python-754458?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-754458?style=flat-square&logo=flask&logoColor=white)
![Requests](https://img.shields.io/badge/Requests-754458?style=flat-square&logoColor=white)
![Python Dotenv](https://img.shields.io/badge/Python_Dotenv-754458?style=flat-square&logoColor=white)

### APIs & Integrations

![YouTube](https://img.shields.io/badge/YouTube_Data_API-EAC8D3?style=flat-square&logo=youtube&logoColor=754458)
![Google Translate](https://img.shields.io/badge/Google_Translate-EAC8D3?style=flat-square&logo=googletranslate&logoColor=754458)
![REST API](https://img.shields.io/badge/REST_API-EAC8D3?style=flat-square&logoColor=754458)

### Development & Deployment

![Git](https://img.shields.io/badge/Git-B87D91?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-B87D91?style=flat-square&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-B87D91?style=flat-square&logoColor=white)
![Pillow](https://img.shields.io/badge/Pillow-B87D91?style=flat-square&logo=python&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-754458?style=flat-square&logo=vercel&logoColor=white)

---

## <img src="https://api.iconify.design/lucide/layers.svg?color=%23B87D91" width="24"/> Application Architecture

```mermaid
flowchart TD
    A["Visitor / Web Browser"] --> B["HTML · CSS · JavaScript"]
    B --> C["Flask Application"]
    C --> D["Jinja2 Templates"]
    C --> E["YouTube Data API"]
    F["Private Environment Variables"] --> C
    B --> G["Google Translate"]
    B --> H["Direct Email Contact"]
    I["Static Media and Assets"] --> B

    style A fill:#EAC8D3,color:#754458,stroke:#B87D91
    style B fill:#FAF7F2,color:#754458,stroke:#B87D91
    style C fill:#B87D91,color:#ffffff,stroke:#754458
    style D fill:#FAF7F2,color:#754458,stroke:#B87D91
    style E fill:#EAC8D3,color:#754458,stroke:#B87D91
    style F fill:#EAC8D3,color:#754458,stroke:#B87D91
    style G fill:#EAC8D3,color:#754458,stroke:#B87D91
    style H fill:#FAF7F2,color:#754458,stroke:#B87D91
    style I fill:#FAF7F2,color:#754458,stroke:#B87D91
```

The application uses Flask for server-side routing and dynamic video retrieval. Static assets are organized within the public directory to support CDN-based delivery.

The website does not require a persistent database.

---

## <img src="https://api.iconify.design/lucide/map.svg?color=%23B87D91" width="24"/> Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/about` | Artist statement and biography |
| `/productions` | Productions and collaborations |
| `/collaborations` | Redirect to productions |
| `/teaching/workshops` | Workshops and masterclasses |
| `/teaching/academic` | Academic teaching |
| `/teaching/sigi-ni` | Sigi-Ni method |
| `/api/youtube` | YouTube video retrieval |
| `/#contact` | Direct email contact section |

---

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%23B87D91" width="24"/> Project Structure

```text
Hakili-Sigi/
│
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
│
├── design/
│
├── templates/
│   ├── base.html
│   ├── homepage.html
│   ├── about.html
│   ├── production.html
│   ├── workshops.html
│   ├── academic.html
│   └── sigini.html
│
├── public/
│   └── static/
│       ├── css/
│       │   ├── style.css
│       │   └── about.css
│       ├── js/
│       │   └── script.js
│       └── assets/
│
└── screenshots/
    ├── homepage-dark.webp
    ├── about.webp
    ├── productions.webp
    ├── workshops.webp
    └── contact.webp
```

---

## <img src="https://api.iconify.design/lucide/zap.svg?color=%23B87D91" width="24"/> Performance Optimization

The website uses optimized WebP photographs to reduce image transfer sizes while preserving the artistic quality of the original media.

### Image Optimization Results

| Metric | Result |
|---|---:|
| Images processed | 38 |
| Original image size | 121.31 MiB |
| Generated WebP image size | 8.95 MiB |
| Potential storage savings | 112.37 MiB |
| Image compression reduction | 92.6% |
| Optimized versions selected | 36 |

These measurements represent the image conversion results, not the total website size or measured page loading speed.

### Optimization Techniques

- WebP image conversion using Python and Pillow.
- Image compression with a quality setting of 90.
- Maximum image dimensions of 2400 pixels.
- Preservation of image aspect ratios.
- Correction of image orientation using EXIF metadata.
- Selection of optimized images when smaller than their originals.
- Static asset organization for CDN delivery.

---

## <img src="https://api.iconify.design/lucide/mail.svg?color=%23B87D91" width="24"/> Contact & Communication

Visitors can contact the artist directly through a clickable email address.

The contact section uses a standard `mailto:` link that opens the visitor's preferred email application.

This approach eliminates the need for:

- Contact form submission endpoints.
- Persistent contact databases.
- SMTP credentials.
- Third-party email delivery services.
- Server-side storage of visitor inquiries.

---

## <img src="https://api.iconify.design/lucide/terminal.svg?color=%23B87D91" width="24"/> Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/FaoziaYe/Hakili-Sigi.git
cd Hakili-Sigi
```

Repository access is required while the project remains private.

### 2. Create a virtual environment

```bash
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

macOS / Linux:

```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file using `.env.example` as a template.

```env
YOUTUBE_API_KEY=
YOUTUBE_CHANNEL_ID=
SECRET_KEY=
```

Generate a Flask secret key:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Add the generated value to your private `.env` file.

YouTube credentials are required for dynamic video retrieval.

Never commit private credentials to version control.

### 5. Run the application

```bash
python app.py
```

Open the application at:

```text
http://127.0.0.1:5000
```

---

## <img src="https://api.iconify.design/lucide/cloud.svg?color=%23B87D91" width="24"/> Deployment

The application is configured for deployment on Vercel using its Flask framework support.

### Deployment Configuration

| Setting | Configuration |
|---|---|
| Hosting Platform | Vercel |
| Framework | Flask |
| Root Directory | `./` |
| Entry Point | `app.py` |
| Install Command | `pip install -r requirements.txt` |
| Static Assets | `public/static/` |
| Database | Not required |

### Production Environment Variables

| Variable | Purpose |
|---|---|
| `YOUTUBE_API_KEY` | Server-side YouTube API authentication |
| `YOUTUBE_CHANNEL_ID` | Artist's YouTube channel identifier |
| `SECRET_KEY` | Flask application secret |

Sensitive values must be configured privately through the hosting platform's environment variable settings.

**Deployment Status:** Production deployment pending verification.

---

## <img src="https://api.iconify.design/lucide/shield-check.svg?color=%23B87D91" width="24"/> Security & Privacy

Security measures implemented in this project include:

- Environment-based credential configuration.
- Server-side YouTube API authentication.
- Exclusion of private environment files.
- Exclusion of legacy contact databases from version control.
- API request timeouts and error handling.
- Removal of contact form data collection.
- Removal of identified sensitive files and credentials from the transferred Git history.
- Separation of application configuration from public static assets.

Production security verification, credential rotation, and API restrictions remain important before public deployment.

---

## <img src="https://api.iconify.design/lucide/user-round.svg?color=%23B87D91" width="24"/> Developer Contributions

As the independent developer of this project, I was responsible for:

- Full-stack application development.
- UI/UX design and visual identity implementation.
- Responsive website layouts.
- Flask backend development and routing.
- YouTube Data API integration.
- English and French language support.
- Dark and light theme implementation.
- Responsive dropdown navigation.
- Active-page navigation indicators.
- Direct email contact integration.
- Image optimization using Python and Pillow.
- WebP conversion and image path automation.
- Environment variable configuration.
- Static asset organization for deployment.
- Git version control and repository maintenance.
- Website testing and troubleshooting.

---

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23B87D91" width="24"/> Future Improvements

- [ ] Production deployment and verification.
- [ ] Custom domain integration.
- [ ] Additional accessibility improvements.
- [ ] Further video and media optimization.
- [ ] Search engine optimization.
- [ ] YouTube API response caching.
- [ ] Additional production security hardening.

---

## <img src="https://api.iconify.design/lucide/heart.svg?color=%23B87D91" width="24"/> Artist & Developer Credits

**Artist**

Lacina Coulibaly  
Dancer · Choreographer · Artistic Director  
Cie Hakili'Sigi

**Developer**

Faozia Coulibaly  
Information Technology & Cybersecurity

[![GitHub](https://img.shields.io/badge/GitHub-FaoziaYe-B87D91?style=for-the-badge&logo=github&logoColor=white)](https://github.com/FaoziaYe)

---

## <img src="https://api.iconify.design/lucide/copyright.svg?color=%23B87D91" width="24"/> Content & Usage

This website was developed to showcase the artistic work of Lacina Coulibaly.

Photographs, videos, choreographic works, and artistic content remain subject to the rights of their respective owners.

Permission is required before reproducing or redistributing protected artistic content.

---

<div align="center">

<img src="https://api.iconify.design/lucide/flower-2.svg?color=%23B87D91" width="30"/>

### Designed with creativity, purpose, and attention to detail.

Developed by [Faozia Coulibaly](https://github.com/FaoziaYe)

*Where technology meets artistic expression.*

</div>
