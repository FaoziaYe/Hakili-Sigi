================================================================
Hakili'Sigi — Artist Website for Lacina Coulibaly
================================================================

DESCRIPTION
-----------
This is a professional portfolio website I built for Lacina Coulibaly,
dancer, choreographer, and artistic director of Cie Hakili'Sigi.

The website was built using Flask, SQLite3, Bootstrap 5,
and vanilla JavaScript.


REQUIREMENTS
------------
You can install the requirements.txt


PAGES
-----
/                     Home
/about                About (Artist Statement + Biography)
/productions          Productions + Collaborations
/teaching/workshops   Workshops & Masterclasses
/teaching/academic    Academic Teaching
/teaching/sigi-ni     Sigi-Ni Method
/contact              Contact page + form


DATABASE
--------
The contact form automatically saves messages into contact.db.

To view the messages, open contact.db using DB Browser for SQLite.

FILES
-----
app.py                Main Flask application

templates/            HTML templates (Jinja2)
  base.html           Shared navbar + footer
  homepage.html       Home page
  about.html          About page
  production.html     Productions page
  academic.html       Academic Teaching page
  workshops.html      Workshops page
  sigini.html         Sigi-Ni page

static/
  css/style.css       Main styles
  css/about.css       Styles for inner pages
  js/script.js        JavaScript features
  assets/             Images and videos


LANGUAGE
--------
The website supports both English and French using
the Google Translate widget.

No API key or setup is needed.


CONTACT
-------
For any questions about the project, contact the Faozia Coulibaly.

================================================================