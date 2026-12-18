<div align="center">

<img src="./static/assets/logo.jpeg" width="100" alt="Hakili'Sigi Logo"/>

# Hakili'Sigi

### 𝑨𝒓𝒕 · 𝑴𝒐𝒗𝒆𝒎𝒆𝒏𝒕 · 𝑪𝒖𝒍𝒕𝒖𝒓𝒆

A professional bilingual artist portfolio website designed and developed for Lacina Coulibaly, dancer, choreographer, and artistic director of Cie Hakili'Sigi.

![Python](https://img.shields.io/badge/Python-754458?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-B87D91?style=for-the-badge&logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-EAC8D3?style=for-the-badge&logo=sqlite&logoColor=754458)
![Bootstrap](https://img.shields.io/badge/Bootstrap-B87D91?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-EAC8D3?style=for-the-badge&logo=javascript&logoColor=754458)

<img src="./screenshots/homepage-dark.webp" width="95%" alt="Hakili'Sigi Homepage"/>

</div>

---

## <img src="https://api.iconify.design/lucide/flower-2.svg?color=%23B87D91" width="24"/> About the Project

Hakili'Sigi is a full-stack artist portfolio website created to showcase the artistic journey, choreographic productions, international collaborations, and educational initiatives of Lacina Coulibaly.

The platform combines an elegant visual identity with responsive web design and backend functionality, providing visitors with an immersive experience centered on contemporary dance and African cultural heritage.

The project was independently designed and developed by Faozia Coulibaly.

---

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23B87D91" width="24"/> Key Features

| Feature              | Description                                                         |
| -------------------- | ------------------------------------------------------------------- |
| Artist Portfolio     | Professional biography and artistic statement                       |
| Productions          | Choreographic works and international collaborations                |
| Teaching & Pedagogy  | Workshops, masterclasses, academic teaching, and the Sigi-Ni method |
| Responsive Design    | Layout adapted to desktop, tablet, and mobile devices               |
| Dark & Light Modes   | Theme switching with persistent user preferences                    |
| Bilingual Support    | English and French through Google Translate                         |
| Dynamic Navigation   | Dropdown menus and active-page indicators                           |
| YouTube Integration  | Dynamic video retrieval using the YouTube Data API                  |
| Direct Contact       | Clickable email address and social media links                      |
| Social Media         | Integration with Instagram and Facebook                             |
| Secure Configuration | Environment variables for application credentials                   |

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
<img src="./screenshots/contact.webp" width="100%" alt="Contact"/>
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

### Backend & Database

![Python](https://img.shields.io/badge/Python-754458?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-754458?style=flat-square&logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-754458?style=flat-square&logo=sqlite&logoColor=white)

### APIs & Integrations

![YouTube](https://img.shields.io/badge/YouTube_Data_API-EAC8D3?style=flat-square&logo=youtube&logoColor=754458)
![Google Translate](https://img.shields.io/badge/Google_Translate-EAC8D3?style=flat-square&logo=googletranslate&logoColor=754458)
![REST API](https://img.shields.io/badge/REST_API-EAC8D3?style=flat-square&logoColor=754458)

### Development Tools

![Git](https://img.shields.io/badge/Git-B87D91?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-B87D91?style=flat-square&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-B87D91?style=flat-square&logoColor=white)

---

## <img src="https://api.iconify.design/lucide/layers.svg?color=%23B87D91" width="24"/> Application Architecture

```mermaid

flowchart TD

    A["Visitor / Web Browser"] --> B["HTML · CSS · JavaScript"]

    B --> C["Flask Application"]

    C --> D["Jinja2 Templates"]

    B --> E["Email application (mailto)"]

    C --> F["YouTube Data API"]

    B --> G["Google Translate"]

    style A fill:#EAC8D3,color:#754458,stroke:#B87D91

    style B fill:#FAF7F2,color:#754458,stroke:#B87D91

    style C fill:#B87D91,color:#ffffff,stroke:#754458

    style D fill:#FAF7F2,color:#754458,stroke:#B87D91

    style E fill:#EAC8D3,color:#754458,stroke:#B87D91

    style F fill:#EAC8D3,color:#754458,stroke:#B87D91

    style G fill:#EAC8D3,color:#754458,stroke:#B87D91

```

---

## <img src="https://api.iconify.design/lucide/map.svg?color=%23B87D91" width="24"/> Application Routes

| Route                 | Description                            |
| --------------------- | -------------------------------------- |
| `/`                   | Homepage                               |
| `/about`              | Artist statement and biography         |
| `/productions`        | Productions and collaborations         |
| `/collaborations`     | Redirect to productions                |
| `/teaching/workshops` | Workshops and masterclasses            |
| `/teaching/academic`  | Academic teaching                      |
| `/teaching/sigi-ni`   | Sigi-Ni method                         |
| `/api/youtube`        | YouTube video retrieval                |
| `/contact`            | Direct contact section on the homepage |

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
├── static/
│   ├── css/
│   │   ├── style.css
│   │   └── about.css
│   ├── js/
│   │   └── script.js
│   └── assets/
│
└── screenshots/
    ├── homepage-dark.webp
    ├── about.webp
    ├── productions.webp
    ├── workshops.webp
    └── contact.webp
```

---

## <img src="https://api.iconify.design/lucide/database.svg?color=%23B87D91" width="24"/> Database Design

The application uses SQLite to store contact form submissions.

### Contact Submissions Table

| Field        | Data Type | Description           |
| ------------ | --------- | --------------------- |
| id           | INTEGER   | Primary key           |
| name         | TEXT      | Visitor name          |
| email        | TEXT      | Visitor email address |
| reason       | TEXT      | Reason for contacting |
| message      | TEXT      | Submitted message     |
| submitted_at | TEXT      | Submission timestamp  |
| is_read      | INTEGER   | Message read status   |

The database is automatically initialized when the application starts.

Private contact databases are excluded from version control.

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

YouTube credentials are required to retrieve videos dynamically.

### 5. Run the application

```bash
python app.py
```

Open the application at:

```text
http://127.0.0.1:5000
```

---

## <img src="https://api.iconify.design/lucide/shield-check.svg?color=%23B87D91" width="24"/> Security & Privacy

Security measures implemented in this project include:

- Environment-based credential configuration.
- Exclusion of private environment files.
- Exclusion of contact databases from version control.
- Parameterized SQL queries.
- Server-side validation of required contact form fields.
- API request timeout and error handling.
- Removal of identified sensitive files and credentials from the transferred Git history.

The current configuration is intended for local development. Additional security hardening is required before production deployment.

---

## <img src="https://api.iconify.design/lucide/user-round.svg?color=%23B87D91" width="24"/> Developer Contributions

As the independent developer of this project, I was responsible for:

- Environment-based credential configuration.
- Exclusion of private environment files.
- Exclusion of contact databases from version control.
- Direct email contact without server-side storage of visitor messages.
- YouTube API errors logged without including credential-bearing request URLs.
- API request timeout and error handling.
- Removal of identified sensitive files and credentials from the transferred Git history.

---

## <img src="https://api.iconify.design/lucide/lightbulb.svg?color=%23B87D91" width="24"/> Future Improvements

- [ ] Automatic email notifications for contact submissions.
- [ ] Administrative dashboard for managing inquiries.
- [ ] Content management functionality.
- [ ] Performance and media optimization.
- [ ] Additional accessibility improvements.
- [ ] Production security hardening.
- [ ] Production deployment and custom domain.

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

_Where technology meets artistic expression._

</div>
