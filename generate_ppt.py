"""
Générateur de la présentation technique RSU Collecte.
Exécuter : python3 generate_ppt.py

RSU = Registre Social Unique
Ministère de la Famille et de la Solidarité du Burkina Faso
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.oxml.ns import qn
from lxml import etree
import copy
import os

# ─── PALETTE ────────────────────────────────────────────────────────────────
C_BLUE    = RGBColor(0x1B, 0x4F, 0xD8)
C_LBLUE   = RGBColor(0xE8, 0xEE, 0xFB)
C_GREEN   = RGBColor(0x16, 0xA3, 0x4A)
C_LGREEN  = RGBColor(0xDC, 0xFC, 0xE7)
C_ORANGE  = RGBColor(0xD9, 0x77, 0x06)
C_LORANGE = RGBColor(0xFE, 0xF3, 0xC7)
C_RED     = RGBColor(0xDC, 0x26, 0x26)
C_LRED    = RGBColor(0xFE, 0xE2, 0xE2)
C_TEAL    = RGBColor(0x00, 0x96, 0x88)
C_PURPLE  = RGBColor(0x7C, 0x3A, 0xED)
C_LPURPLE = RGBColor(0xED, 0xE9, 0xFE)
C_CYAN    = RGBColor(0x02, 0x84, 0xC7)
C_LCYAN   = RGBColor(0xE0, 0xF2, 0xFE)
C_DARK    = RGBColor(0x0F, 0x17, 0x2A)
C_MED     = RGBColor(0x47, 0x55, 0x69)
C_MUTED   = RGBColor(0x94, 0xA3, 0xB8)
C_BG      = RGBColor(0xF4, 0xF6, 0xFB)
C_BORDER  = RGBColor(0xDD, 0xE3, 0xF0)
C_WHITE   = RGBColor(0xFF, 0xFF, 0xFF)

LOGO_PATH = "src/images/RSU.png"
TOTAL_SLIDES = 14

# ─── PRÉSENTATION ────────────────────────────────────────────────────────────
prs = Presentation()
prs.slide_width  = Inches(13.33)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]

# ─── HELPERS DE BASE ─────────────────────────────────────────────────────────

def rect(slide, x, y, w, h, fill, line_color=None, line_w=None, radius=None):
    """Ajoute un rectangle. Coordonnées en pouces."""
    from pptx.util import Inches, Emu
    from pptx.enum.shapes import MSO_SHAPE_TYPE
    shape = slide.shapes.add_shape(
        1, Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    if line_color:
        shape.line.color.rgb = line_color
        if line_w:
            shape.line.width = Pt(line_w)
    else:
        shape.line.fill.background()
    return shape


def txt(slide, text, x, y, w, h,
        size=13, bold=False, italic=False,
        color=C_DARK, align=PP_ALIGN.LEFT,
        wrap=True, font="Calibri"):
    """Ajoute une zone de texte. Coordonnées en pouces."""
    box = slide.shapes.add_textbox(
        Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = wrap
    p = tf.paragraphs[0]
    p.alignment = align
    r = p.add_run()
    r.text = text
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = color
    r.font.name = font
    return box


def logo(slide, x=0.18, y=0.18, w=0.95, h=0.95):
    if os.path.exists(LOGO_PATH):
        slide.shapes.add_picture(
            LOGO_PATH, Inches(x), Inches(y), Inches(w), Inches(h))


def hline(slide, x, y, w, color=C_BORDER, thickness=0.025):
    rect(slide, x, y, w, thickness, color)


# ─── COMPOSANTS RÉCURRENTS ──────────────────────────────────────────────────

def page_header(slide, title, subtitle=""):
    """Bandeau supérieur bleu + zone de contenu grise."""
    # Fond bleu bandeau
    rect(slide, 0, 0, 13.33, 1.55, C_BLUE)
    # Fond gris contenu
    rect(slide, 0, 1.55, 13.33, 5.6, C_BG)
    # Fond blanc pied
    rect(slide, 0, 7.15, 13.33, 0.35, C_BLUE)
    # Logo
    logo(slide, 0.18, 0.12, 1.25, 1.25)
    # Titre
    txt(slide, title, 1.65, 0.15, 11.3, 0.75,
        size=24, bold=True, color=C_WHITE)
    # Sous-titre
    if subtitle:
        txt(slide, subtitle, 1.65, 0.88, 11.3, 0.5,
            size=13, color=RGBColor(0xC7, 0xD2, 0xFE))


def page_footer(slide, num):
    """Pied de page avec numérotation."""
    txt(slide, "ST/RSU – Documentation Technique – RSU Collecte v2.0",
        0.25, 7.17, 10.0, 0.28, size=9,
        color=RGBColor(0xC7, 0xD2, 0xFE))
    txt(slide, f"{num} / {TOTAL_SLIDES}",
        12.3, 7.17, 0.9, 0.28, size=9,
        color=C_WHITE, align=PP_ALIGN.RIGHT)


def section_label(slide, text, x, y, w=12.8, color=C_BLUE):
    """Petit label de section."""
    rect(slide, x, y, 0.05, 0.35, color)
    txt(slide, text, x + 0.12, y, w, 0.35,
        size=14, bold=True, color=color)


def bullet_list(slide, items, x, y, w, h,
                size=12, color=C_MED, gap=0.04):
    """Liste à puces dans une zone fixe. Pas de textbox multi-paragraphes
    pour éviter les dépassements — une textbox par ligne."""
    line_h = (h - gap * (len(items) - 1)) / max(len(items), 1)
    for i, item in enumerate(items):
        iy = y + i * (line_h + gap)
        # Puce
        rect(slide, x, iy + line_h * 0.35, 0.08, 0.08, color)
        # Texte
        txt(slide, item, x + 0.18, iy, w - 0.18, line_h,
            size=size, color=color)


def info_card(slide, x, y, w, h,
              title, items,
              accent=C_BLUE,
              bg=C_WHITE,
              title_size=12,
              item_size=11):
    """
    Carte avec bande colorée en haut, titre et liste d'items.
    Dimensionnée pour ne jamais déborder de la zone (x,y,w,h).
    """
    # Fond carte
    rect(slide, x, y, w, h, bg, C_BORDER, 0.8)
    # Bande couleur top
    rect(slide, x, y, w, 0.07, accent)
    # Titre (réservé : 0.38 h depuis le top de la carte)
    txt(slide, title,
        x + 0.12, y + 0.1,
        w - 0.24, 0.32,
        size=title_size, bold=True, color=accent, wrap=False)
    # Séparateur léger
    hline(slide, x + 0.1, y + 0.45, w - 0.2, C_BORDER)
    # Items : répartis dans l'espace restant
    area_y = y + 0.52
    area_h = h - 0.55
    bullet_list(slide, items, x + 0.1, area_y, w - 0.15, area_h,
                size=item_size, color=C_MED)


def step_arrow(slide, steps, x_start, y, box_w, box_h, gap=0.18, colors=None):
    """
    Étapes horizontales avec flèches entre elles.
    steps = [(label_ligne1, label_ligne2), ...]
    """
    if colors is None:
        colors = [C_BLUE] * len(steps)
    for i, (label, sublabel) in enumerate(steps):
        bx = x_start + i * (box_w + gap)
        rect(slide, bx, y, box_w, box_h, colors[i % len(colors)])
        txt(slide, label, bx + 0.05, y + 0.06, box_w - 0.1, box_h * 0.48,
            size=10, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
        if sublabel:
            txt(slide, sublabel,
                bx + 0.05, y + box_h * 0.5,
                box_w - 0.1, box_h * 0.48,
                size=9, color=RGBColor(0xC7, 0xD2, 0xFE),
                align=PP_ALIGN.CENTER)
        if i < len(steps) - 1:
            ax = bx + box_w + 0.03
            txt(slide, "▶", ax, y + box_h * 0.25, gap - 0.06, box_h * 0.5,
                size=13, bold=True, color=C_MUTED, align=PP_ALIGN.CENTER)


# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 1 – Page de titre
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
# Fond bleu foncé intégral
rect(sl, 0, 0, 13.33, 7.5, C_BLUE)
# Bande blanche centrale
rect(sl, 0, 2.1, 13.33, 3.3, C_WHITE)
# Bande verte accent basse
rect(sl, 0, 5.4, 13.33, 0.1, C_GREEN)
# Logo centré
logo(sl, 5.6, 0.3, 2.13, 2.13)
# Titre
txt(sl, "RSU Collecte", 1.0, 2.2, 11.33, 0.95,
    size=42, bold=True, color=C_BLUE, align=PP_ALIGN.CENTER)
txt(sl, "Documentation Technique — v2.0",
    1.0, 3.1, 11.33, 0.55,
    size=18, color=C_MED, align=PP_ALIGN.CENTER)
txt(sl, "Application mobile de collecte du Registre Social Unique",
    1.0, 3.7, 11.33, 0.48,
    size=14, italic=True, color=C_MUTED, align=PP_ALIGN.CENTER)
# Encadré institution
rect(sl, 2.0, 5.65, 9.33, 1.1, RGBColor(0x0F, 0x35, 0xA0))
txt(sl, "Ministère de la Famille et de la Solidarité du Burkina Faso",
    2.2, 5.72, 9.0, 0.45,
    size=13, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
txt(sl, "Secrétariat Technique du RSU  —  Avril 2026",
    2.2, 6.18, 9.0, 0.38,
    size=11, color=RGBColor(0xC7, 0xD2, 0xFE), align=PP_ALIGN.CENTER)
page_footer(sl, 1)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 2 – Sommaire
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Sommaire", "Plan de la présentation")
page_footer(sl, 2)

entries = [
    ("03", "Vue d'ensemble — Qu'est-ce que RSU Collecte ?"),
    ("04", "Architecture technique"),
    ("05", "Flux de navigation — Parcours utilisateur"),
    ("06", "Sécurité & Base de données Realm"),
    ("07", "Authentification & Gestion des sessions"),
    ("08", "Les 8 sections du questionnaire d'enquête"),
    ("09", "Photo du chef de ménage — Bug et correction"),
    ("10", "Synchronisation avec le serveur"),
    ("11", "Mode Édition & Reparcours"),
    ("12", "Design System & Interface refaite"),
    ("13", "Guide de maintenance pour développeurs"),
    ("14", "Contacts & Références"),
]

COL_W = 6.3
ROW_H = 0.44
for i, (num, label) in enumerate(entries):
    col = i % 2
    row = i // 2
    bx = 0.35 + col * (COL_W + 0.35)
    by = 1.72 + row * (ROW_H + 0.1)
    # Pastille numéro
    rect(sl, bx, by, 0.46, ROW_H, C_BLUE)
    txt(sl, num, bx, by + 0.06, 0.46, ROW_H - 0.12,
        size=12, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
    # Fond ligne
    rect(sl, bx + 0.46, by, COL_W - 0.46, ROW_H, C_WHITE, C_BORDER, 0.5)
    txt(sl, label, bx + 0.58, by + 0.08, COL_W - 0.65, ROW_H - 0.16,
        size=12, color=C_DARK, wrap=False)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 3 – Vue d'ensemble
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Vue d'ensemble", "Registre Social Unique — Contexte & objectifs")
page_footer(sl, 3)

# Bloc description
rect(sl, 0.35, 1.65, 12.63, 1.05, C_WHITE, C_BORDER, 0.8)
rect(sl, 0.35, 1.65, 0.07, 1.05, C_BLUE)
txt(sl, "Qu'est-ce que RSU Collecte ?",
    0.55, 1.68, 12.0, 0.38, size=14, bold=True, color=C_BLUE)
txt(sl,
    "Application mobile Android utilisée par les agents de collecte du ST/RSU pour "
    "recueillir hors-ligne les données socio-économiques des ménages dans le cadre "
    "du Registre Social Unique du Burkina Faso.",
    0.55, 2.07, 12.0, 0.55, size=12, color=C_MED)

# 4 cartes d'info
cards_data = [
    ("Ministère de tutelle", C_BLUE,
     ["Ministère de la Famille", "et de la Solidarité", "Burkina Faso"]),
    ("Utilisateurs cibles", C_GREEN,
     ["Agents de collecte (terrain)", "Contrôleurs ST/RSU", "Superviseurs"]),
    ("Mode de fonctionnement", C_ORANGE,
     ["100 % hors-ligne (offline)", "Sync différée vers serveur", "Données chiffrées AES-256"]),
    ("Échelle déployée", C_PURPLE,
     ["Centaines d'agents actifs", "Milliers de ménages", "Tablettes Android"]),
]
CW, CH = 3.0, 2.8
for i, (title, color, items) in enumerate(cards_data):
    cx = 0.35 + i * (CW + 0.22)
    info_card(sl, cx, 2.88, CW, CH, title, items,
              accent=color, title_size=12, item_size=11)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 4 – Architecture technique
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Architecture Technique", "Stack technologique — 6 couches")
page_footer(sl, 4)

layers = [
    ("Interface utilisateur",   C_BLUE,   ["React Native 0.71.1 + TypeScript", "React Native Paper (Material)", "Vector Icons + Poppins fonts", "Design System (theme/index.ts)"]),
    ("Navigation",              C_PURPLE, ["React Navigation Native Stack", "14 écrans principaux", "Navigation conditionnelle auth/non-auth"]),
    ("État global (Context)",   C_TEAL,   ["React Context API (AuthContext)", "useAuth() hook personnalisé", "section1…section8, photo, edition…"]),
    ("Base de données locale",  C_CYAN,   ["Realm 11.4.0 (chiffrement AES-256)", "Clé 64 octets dans Keystore Android", "19 collections / schémas"]),
    ("Communication réseau",    C_ORANGE, ["Axios (HTTP Client)", "JWT Bearer Token", "Timeout 180 s", "sig.rsu.gov.bf"]),
    ("Capteurs & médias",       C_GREEN,  ["react-native-image-picker (photo)", "Geolocation (GPS)", "QR Scanner + OCR WURI", "CryptoJS (déchiffrement)"]),
]

CW2, CH2 = 4.05, 2.6
for i, (title, color, items) in enumerate(layers):
    col = i % 3
    row = i // 3
    cx = 0.25 + col * (CW2 + 0.22)
    cy = 1.65 + row * (CH2 + 0.18)
    info_card(sl, cx, cy, CW2, CH2, title, items,
              accent=color, title_size=12, item_size=10)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 5 – Flux de navigation
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Flux de Navigation", "Parcours utilisateur de A à Z")
page_footer(sl, 5)

# Bloc 1 : flux principal (haut)
section_label(sl, "Flux principal d'une session de collecte", 0.35, 1.65)

main_steps = [
    ("Connexion",   "Login.tsx"),
    ("Règles",      "Regle.tsx"),
    ("Accueil",     "Dashboard.tsx"),
    ("Localités",   "List.tsx"),
    ("Ménages",     "menage.tsx"),
    ("Sections",    "sections.tsx"),
    ("Résumé",      "Resume.tsx"),
    ("Envoi",       "Sync serveur"),
]
step_arrow(sl, main_steps,
           x_start=0.35, y=1.95,
           box_w=1.44, box_h=0.88, gap=0.19,
           colors=[C_BLUE, C_PURPLE, C_TEAL, C_CYAN,
                   C_ORANGE, C_GREEN, C_BLUE, C_GREEN])

# Bloc 2 : sous-flux collecte
section_label(sl, "Sous-flux — 8 sections séquentielles dans une collecte", 0.35, 3.0)

sections_steps = [
    ("S1\nIdentification",  "GPS / localité"),
    ("S2\nContrôle",        "Enquêteur"),
    ("S3\nMembres + Photo", "Chef de ménage"),
    ("S4\nLogement",        "Eau / sanitaire"),
    ("S5\nExistence",       "Agriculture"),
    ("S6\nBiens",           "Équipements"),
    ("S7\nServices",        "Santé / Éducation"),
    ("S8\nGénéralités",     "Observations"),
]
alt_colors = [C_BLUE, C_PURPLE, C_GREEN, C_CYAN,
              C_ORANGE, C_TEAL, C_BLUE, C_GREEN]
step_arrow(sl, sections_steps,
           x_start=0.35, y=3.28,
           box_w=1.44, box_h=0.92, gap=0.19,
           colors=alt_colors)

# Bloc 3 : 3 modes d'accès depuis le tableau de bord
section_label(sl, "3 modes d'accès depuis le tableau de bord", 0.35, 4.38)

modes = [
    ("NOUVELLE COLLECTE", C_BLUE,
     ["edition = 'Non'", "Nouveau ménage", "Démarre section S1"]),
    ("ÉDITION", C_ORANGE,
     ["edition = 'Oui'", "Ménage déjà enquêté", "Pré-remplissage Realm"]),
    ("MÉNAGES ENVOYÉS", C_GREEN,
     ["edition = 'Oui'", "Ménage validé/envoyé", "Vue consultation/vérif."]),
]
MW, MH = 4.0, 2.4
for i, (title, color, items) in enumerate(modes):
    mx = 0.35 + i * (MW + 0.22)
    info_card(sl, mx, 4.65, MW, MH, title, items,
              accent=color, title_size=12, item_size=11)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 6 – Sécurité & Realm
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Sécurité & Base de Données Realm",
            "Chiffrement AES-256 et structure des données")
page_footer(sl, 6)

# Colonne gauche — Chiffrement
section_label(sl, "Chiffrement de la base Realm", 0.35, 1.65, w=5.9, color=C_RED)

encrypt_items = [
    "Clé de 64 octets (512 bits)",
    "Générée à l'installation de l'app",
    "Stockée dans le Keystore Android",
    "Via react-native-sensitive-info",
    "Fonction : getRealmKey2()",
    "Sans la clé → base totalement illisible",
    "Toute ouverture Realm utilise cette clé",
]
bullet_list(sl, encrypt_items, 0.38, 2.0, 5.85, 3.5,
            size=12, color=C_MED)

# Avertissement
rect(sl, 0.35, 5.58, 5.95, 0.72, C_LRED, C_RED, 0.8)
txt(sl, "⚠  Ne jamais modifier getRealmKey2() ni supprimer la clé"
    " — perte définitive des données.",
    0.48, 5.65, 5.7, 0.58, size=11, bold=True, color=C_RED)

# Séparateur vertical
rect(sl, 6.45, 1.65, 0.04, 5.6, C_BORDER)

# Colonne droite — Schéma base
section_label(sl, "19 collections dans rsucollecte.realm", 6.55, 1.65,
              w=6.5, color=C_BLUE)

tables = [
    ("enqueteur",           "Infos agent de collecte & contrôleur"),
    ("localites",           "Zones géographiques de collecte"),
    ("menagePreIdentifies", "Ménages pré-ciblés par le ST/RSU"),
    ("section1",            "Identification (GPS, adresse)"),
    ("section2",            "Renseignements de contrôle"),
    ("section3_1",          "Membres — identité de base"),
    ("section3_2",          "Membres — détails + photo base64"),
    ("section4",            "Logement, eau, assainissement"),
    ("section5_1 / 5_2",   "Moyens d'existence, élevage"),
    ("section6_1 / 6_2",   "Possession de biens"),
    ("section7",            "Accès aux services sociaux"),
    ("section8",            "Généralités et observations"),
    ("date_debut / fin",    "Horodatages de l'enquête"),
    ("menage_enquete",      "Codes des ménages enquêtés"),
    ("menage_valide",       "Codes des ménages envoyés"),
]
ROW_H2 = 0.325
for i, (table, desc) in enumerate(tables):
    ry = 2.0 + i * (ROW_H2 + 0.02)
    bg = C_LBLUE if i % 2 == 0 else C_WHITE
    rect(sl, 6.55, ry, 2.9, ROW_H2, bg)
    rect(sl, 9.45, ry, 3.8, ROW_H2, C_WHITE)
    txt(sl, table, 6.62, ry + 0.04, 2.78, ROW_H2 - 0.08,
        size=9, bold=True, color=C_BLUE, wrap=False)
    txt(sl, desc, 9.52, ry + 0.04, 3.68, ROW_H2 - 0.08,
        size=9, color=C_MED, wrap=False)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 7 – Authentification
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Authentification & Sessions",
            "Gestion sécurisée de l'accès aux données")
page_footer(sl, 7)

# Flux auth
section_label(sl, "Flux d'authentification (Login.tsx)", 0.35, 1.65, color=C_BLUE)

auth_steps = [
    ("1. Saisie\nidentifiants",     "Login.tsx"),
    ("2. Vérif.\nlocale Realm",     "checkInSqlLite()"),
    ("3. Appel API\n/authenticate", "JWT Token"),
    ("4. Chargement\ndonnées",      "charger-donnees"),
    ("5. Écriture\nRealm local",    "notExistInSqlLite"),
    ("6. Mise à jour\nContext",     "loadFromSql()"),
]
step_arrow(sl, auth_steps,
           x_start=0.35, y=1.92,
           box_w=1.99, box_h=0.95, gap=0.2,
           colors=[C_BLUE, C_PURPLE, C_CYAN, C_ORANGE, C_GREEN, C_BLUE])

# 3 cas
section_label(sl, "3 cas lors de la connexion", 0.35, 3.07, color=C_DARK)

cases = [
    ("Première connexion\n(aucune donnée locale)", C_BLUE,
     ["bol = 'false'",
      "→ Appel serveur obligatoire",
      "→ Téléchargement localités + ménages",
      "→ Écriture initiale dans Realm"]),
    ("Mot de passe non mis à jour", C_ORANGE,
     ["bol = 'updated'",
      "→ Redirection UpdatePassword",
      "→ Changement obligatoire avant accès",
      "→ Token temporaire 'fggfg'"]),
    ("Connexion normale", C_GREEN,
     ["bol = 'true'",
      "→ Données déjà dans Realm",
      "→ Vérification login + password",
      "→ Accès direct aux Règles & Conditions"]),
]
CW3, CH3 = 4.07, 2.85
for i, (title, color, items) in enumerate(cases):
    cx = 0.35 + i * (CW3 + 0.17)
    info_card(sl, cx, 3.35, CW3, CH3, title, items,
              accent=color, title_size=12, item_size=11)

# Inactivité
rect(sl, 0.35, 6.3, 12.63, 0.65, C_LBLUE, C_BLUE, 0.8)
txt(sl, "Gestion de l'inactivité (Session.tsx)  —  "
    "Timeout 5 min d'inactivité  •  Avertissement 3 min avant  •  "
    "Déconnexion automatique pour protéger les données",
    0.5, 6.37, 12.3, 0.5, size=11, color=C_BLUE)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 8 – 8 sections d'enquête
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Les 8 Sections du Questionnaire",
            "Structure et contenu de chaque section d'enquête")
page_footer(sl, 8)

sections_info = [
    ("S1", "Identification du ménage",
     ["GPS : latitude, longitude, précision",
      "Région, province, commune, localité",
      "Zone de dénombrement, taille ménage"],
     C_BLUE),
    ("S2", "Renseignements de contrôle",
     ["Code et nom de l'agent de collecte",
      "Code et contacts du contrôleur",
      "Date et heure de début d'enquête"],
     C_PURPLE),
    ("S3", "Membres du ménage (1/2 & 2/2)",
     ["Identité : nom, prénom, sexe, âge",
      "Documents : CNIB, WURI (OCR/QR)",
      "Photo chef de ménage (base64)",
      "Scolarité, handicap, état matrimonial"],
     C_GREEN),
    ("S4", "Logement, eau et assainissement",
     ["Type de logement, nature des murs",
      "Sources d'eau (saison sèche/pluies)",
      "Éclairage, toilettes, énergie cuisine"],
     C_CYAN),
    ("S5", "Moyens d'existence (1/2 & 2/2)",
     ["Superficie agricole exploitée",
      "Nombre de repas/jour, aide alimentaire",
      "Élevage : bovins, caprins, volailles…"],
     C_ORANGE),
    ("S6", "Possession de biens (1/2 & 2/2)",
     ["Véhicules : auto, moto, vélo",
      "Équipements : TV, radio, frigo…",
      "Matériels agricoles : tracteur, semoir…"],
     RGBColor(0xDB, 0x27, 0x77)),
    ("S7", "Accès aux services sociaux",
     ["Santé : recours médical, assurance",
      "Éducation : accès et satisfaction",
      "Mutuelle de santé : nom et adhésion"],
     C_TEAL),
    ("S8", "Généralités sur le ménage",
     ["Taille pré-identifiée vs collectée",
      "Nom du chef pré-identifié vs actuel",
      "Observations et explication des écarts"],
     C_RED),
]

CW4 = 6.3
CH4 = 2.45
for i, (num, title, items, color) in enumerate(sections_info):
    col = i % 2
    row = i // 2
    cx = 0.35 + col * (CW4 + 0.33)
    cy = 1.65 + row * (CH4 + 0.12)
    # Pastille numéro
    rect(sl, cx, cy, 0.55, CH4, color)
    txt(sl, num, cx, cy + CH4 / 2 - 0.22, 0.55, 0.44,
        size=14, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
    # Corps de la carte
    rect(sl, cx + 0.55, cy, CW4 - 0.55, CH4, C_WHITE, C_BORDER, 0.8)
    txt(sl, title, cx + 0.68, cy + 0.08, CW4 - 0.75, 0.35,
        size=12, bold=True, color=color, wrap=False)
    hline(sl, cx + 0.65, cy + 0.46, CW4 - 0.75, C_BORDER)
    bullet_list(sl, items, cx + 0.65, cy + 0.52, CW4 - 0.72, CH4 - 0.57,
                size=10, color=C_MED)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 9 – Photo chef de ménage
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Photo du Chef de Ménage",
            "Composant Photo.tsx — Bug identifié et correction appliquée")
page_footer(sl, 9)

# Flux de fonctionnement
section_label(sl, "Flux de gestion de la photo (Photo.tsx)", 0.35, 1.65, color=C_BLUE)

photo_steps = [
    ("Montage\ncomposant", "useEffect([])"),
    ("Résolution\nclé Realm", "await getRealmKey2()"),
    ("Ouverture\nbase Realm", "new Realm({key})"),
    ("Requête\nfiltée", "section3_2\n.filtered()"),
    ("Photo\nexistante ?", "photo.length > 0"),
    ("Affichage\nImage", "data:image/jpeg;\nbase64,…"),
]
step_arrow(sl, photo_steps,
           x_start=0.35, y=1.92,
           box_w=1.98, box_h=0.95, gap=0.16,
           colors=[C_BLUE, C_ORANGE, C_CYAN, C_PURPLE, C_GREEN, C_GREEN])

# Comparaison Bug / Correction
section_label(sl, "Bug identifié et correction", 0.35, 3.07, color=C_DARK)

# Colonne gauche — BUG
rect(sl, 0.35, 3.38, 6.1, 3.25, C_LRED, C_RED, 1)
rect(sl, 0.35, 3.38, 6.1, 0.4, C_RED)
txt(sl, "AVANT — Bugué  ✗", 0.5, 3.41, 5.8, 0.34,
    size=13, bold=True, color=C_WHITE)

bug_code = [
    "useEffect(() => {",
    "   getKey()       ← async, non attendu",
    "   getImage()     ← key = undefined !",
    "}, [saved])",
]
bug_explain = [
    "Race condition : getImage() s'exécute",
    "avant que la clé soit disponible.",
    "→ Realm ne peut pas ouvrir la base.",
    "→ La photo n'apparaît pas en édition.",
]
for i, line in enumerate(bug_code):
    bold = (i == 1 or i == 2)
    col = C_RED if bold else C_DARK
    txt(sl, line, 0.5, 3.88 + i * 0.37, 5.8, 0.35,
        size=11, bold=bold, color=col)
hline(sl, 0.45, 5.42, 5.9, C_RED)
for i, line in enumerate(bug_explain):
    txt(sl, line, 0.5, 5.52 + i * 0.27, 5.8, 0.26,
        size=10, color=C_RED)

# Colonne droite — CORRECTION
rect(sl, 6.88, 3.38, 6.1, 3.25, C_LGREEN, C_GREEN, 1)
rect(sl, 6.88, 3.38, 6.1, 0.4, C_GREEN)
txt(sl, "APRÈS — Corrigé  ✓", 7.03, 3.41, 5.8, 0.34,
    size=13, bold=True, color=C_WHITE)

fix_code = [
    "const loadExistingPhoto = async () => {",
    "   const key = await getRealmKey2()",
    "   const realm = new Realm({key})",
    "   // photo chargée avec la bonne clé",
    "}",
]
fix_explain = [
    "La clé est résolue AVANT d'ouvrir Realm.",
    "→ Photo chargée dès le montage.",
    "→ Affichage correct en édition/reparcours.",
]
for i, line in enumerate(fix_code):
    bold = (i == 1 or i == 2)
    col = C_GREEN if bold else C_DARK
    txt(sl, line, 7.03, 3.88 + i * 0.37, 5.8, 0.35,
        size=11, bold=bold, color=col)
hline(sl, 6.95, 5.42, 5.9, C_GREEN)
for i, line in enumerate(fix_explain):
    txt(sl, line, 7.03, 5.52 + i * 0.27, 5.8, 0.26,
        size=10, color=C_GREEN)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 10 – Synchronisation serveur
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Synchronisation avec le Serveur",
            "Échange de données — sig.rsu.gov.bf")
page_footer(sl, 10)

# API endpoints
section_label(sl, "Endpoints API utilisés", 0.35, 1.65, color=C_BLUE)

endpoints = [
    ("POST", "/api/authenticate",
     "Authentification technique (credentials internes). Retourne un JWT Bearer Token.",
     C_BLUE),
    ("POST", "/services/ciblagegeo/api/charger-donnees-enqueteur-urbain",
     "Chargement : localités, ménages pré-ciblés, infos agent/contrôleur, date de validation.",
     C_GREEN),
]
for i, (method, ep, desc, color) in enumerate(endpoints):
    ey = 1.95 + i * 1.05
    rect(sl, 0.35, ey, 0.9, 0.85, color)
    txt(sl, method, 0.35, ey + 0.2, 0.9, 0.45,
        size=12, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
    rect(sl, 1.25, ey, 11.73, 0.85, C_WHITE, C_BORDER, 0.8)
    txt(sl, ep, 1.38, ey + 0.06, 11.5, 0.32,
        size=12, bold=True, color=color, wrap=False)
    txt(sl, desc, 1.38, ey + 0.42, 11.5, 0.38,
        size=11, color=C_MED)

# Processus rechargement depuis l'accueil
section_label(sl, "Processus de rechargement des données (Dashboard.tsx)",
              0.35, 4.12, color=C_DARK)

reload_steps = [
    ("Bouton\nRecharger", "Dashboard.tsx"),
    ("Saisie\nidentifiants", "TextInput"),
    ("callServer()\nAuth JWT", "Axios POST"),
    ("Récupération\ndonnées serveur", "response2.data"),
    ("Filtrage\nnouveautés", "notExistInSqlLite"),
    ("Écriture\nRealm", "realm.write()"),
    ("Mise à jour\nContext", "loadFromSql()"),
]
step_arrow(sl, reload_steps,
           x_start=0.35, y=4.4,
           box_w=1.72, box_h=1.05, gap=0.16,
           colors=[C_BLUE, C_PURPLE, C_CYAN, C_ORANGE,
                   C_TEAL, C_GREEN, C_BLUE])

# Note réseau
rect(sl, 0.35, 5.65, 12.63, 0.75, C_LCYAN, C_CYAN, 0.8)
txt(sl, "Note : le timeout Axios est de 180 secondes pour accommoder les connexions lentes "
    "sur le terrain. Les credentials internes (username:'collecte') sont obfusqués dans "
    "le code natif. Le JWT expire à chaque session.",
    0.5, 5.72, 12.3, 0.6, size=11, color=C_CYAN)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 11 – Mode Édition & Reparcours
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Mode Édition & Reparcours",
            "Modification des données déjà collectées")
page_footer(sl, 11)

# Explication
rect(sl, 0.35, 1.65, 12.63, 0.9, C_WHITE, C_BORDER, 0.8)
rect(sl, 0.35, 1.65, 0.07, 0.9, C_ORANGE)
txt(sl, "Principe", 0.55, 1.68, 3.0, 0.38, size=14, bold=True, color=C_ORANGE)
txt(sl,
    "Le mode édition permet de revenir sur un ménage déjà enquêté pour corriger ou compléter "
    "les données. Il est contrôlé par le flag edition dans l'AuthContext (valeurs : 'Oui' / 'Non'). "
    "Toutes les sections se pré-remplissent depuis Realm. La photo du chef est rechargée automatiquement.",
    0.55, 2.07, 12.2, 0.42, size=11, color=C_MED)

# 3 colonnes
col_data = [
    ("Déclenchement", C_ORANGE, [
        "Bouton ÉDITION sur Dashboard",
        "edition = 'Oui' dans AuthContext",
        "Navigation vers écran 'Edition'",
        "Liste ménages enquêtés (menage2.tsx)",
        "Sélection → Identification du ménage",
    ]),
    ("Comportement spécifique", C_PURPLE, [
        "Données pré-remplies depuis Realm",
        "Photo chef chargée (Photo.tsx corrigé)",
        "Modifications écrasent l'existant",
        "Bouton Résumé toujours accessible",
        "Pas de doublon dans Realm",
    ]),
    ("Fichiers concernés", C_BLUE, [
        "Dashboard.tsx → setEdition('Oui')",
        "todo2.tsx + List2.tsx",
        "menage2.tsx + ItemMenage2.tsx",
        "Photo.tsx → loadExistingPhoto()",
        "Section*.tsx → pré-remplissage",
    ]),
]
CW5, CH5 = 4.07, 3.8
for i, (title, color, items) in enumerate(col_data):
    cx = 0.35 + i * (CW5 + 0.17)
    info_card(sl, cx, 2.72, CW5, CH5, title, items,
              accent=color, title_size=12, item_size=11)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 12 – Design System
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Design System & Interface Refaite",
            "src/theme/index.ts — Cohérence visuelle sur tous les écrans")
page_footer(sl, 12)

# Palette
section_label(sl, "Palette de couleurs", 0.35, 1.65, color=C_BLUE)

palette = [
    ("Primary",    "#1B4FD8", C_BLUE),
    ("Accent",     "#00C48C", C_GREEN),
    ("Success",    "#16A34A", C_GREEN),
    ("Warning",    "#D97706", C_ORANGE),
    ("Error",      "#DC2626", C_RED),
    ("Info",       "#0284C7", C_CYAN),
    ("Text Dark",  "#0F172A", C_DARK),
    ("Background", "#F4F6FB", C_BG),
]
SW = 1.54
for i, (name, hx, color) in enumerate(palette):
    sx = 0.35 + i * (SW + 0.05)
    rect(sl, sx, 1.95, SW, 0.55, color, C_BORDER, 0.5)
    txt(sl, name, sx, 2.53, SW, 0.28,
        size=10, bold=True, color=C_DARK, align=PP_ALIGN.CENTER)
    txt(sl, hx, sx, 2.83, SW, 0.25,
        size=9, color=C_MUTED, align=PP_ALIGN.CENTER)

hline(sl, 0.35, 3.15, 12.63, C_BORDER)

# Typo + Composants redesignés
section_label(sl, "Typographie — Police Poppins", 0.35, 3.22, color=C_PURPLE)

fonts_data = [
    ("Poppins-Bold",     "Titres principaux, valeurs clés"),
    ("Poppins-SemiBold", "Titres sections, texte boutons"),
    ("Poppins-Medium",   "Labels, sous-titres, badges"),
    ("Poppins-Regular",  "Corps du texte, descriptions"),
    ("Poppins-Light",    "Textes secondaires, légendes"),
]
for i, (fname, usage) in enumerate(fonts_data):
    fy = 3.5 + i * 0.42
    bg = C_LBLUE if i % 2 == 0 else C_WHITE
    rect(sl, 0.35, fy, 3.5, 0.38, bg)
    rect(sl, 3.85, fy, 2.9, 0.38, C_WHITE)
    txt(sl, fname, 0.45, fy + 0.06, 3.35, 0.26,
        size=11, bold=True, color=C_PURPLE, wrap=False)
    txt(sl, usage, 3.95, fy + 0.06, 2.75, 0.26,
        size=11, color=C_MED, wrap=False)

# Écrans redesignés
section_label(sl, "Écrans refondus", 6.9, 3.22, color=C_TEAL)

redesigned = [
    ("Login",       "Header bleu dégradé, champs avec icônes, bouton actif/inactif"),
    ("Dashboard",   "Top bar RSU, grille 2×2 de cartes action colorées"),
    ("Localités",   "Cards avec icône map-marker, tags géo, chevron"),
    ("Ménages",     "Cards avec avatar initiale, badge statut, infos structurées"),
    ("Membres",     "Cards numérotées, badge Chef, suppression explicite"),
    ("Sections",    "Numérotées, icônes thématiques colorées par section"),
    ("Navigation",  "Header bleu RSU uniforme, titre SemiBold, retour stylé"),
]
for i, (screen, desc) in enumerate(redesigned):
    ry = 3.5 + i * 0.42
    bg = C_LCYAN if i % 2 == 0 else C_WHITE
    rect(sl, 6.9, ry, 2.0, 0.38, bg)
    rect(sl, 8.9, ry, 4.35, 0.38, C_WHITE)
    txt(sl, screen, 7.0, ry + 0.06, 1.85, 0.26,
        size=11, bold=True, color=C_TEAL, wrap=False)
    txt(sl, desc, 9.0, ry + 0.06, 4.2, 0.26,
        size=10, color=C_MED, wrap=False)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 13 – Guide de maintenance
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
page_header(sl, "Guide de Maintenance",
            "Points critiques pour assurer la maintenance de l'application")
page_footer(sl, 13)

maintenance = [
    ("Clé Realm — Priorité absolue", C_RED, [
        "Ne JAMAIS modifier getRealmKey2() ni getRealmKeyFromSinfo()",
        "La clé est liée à l'appareil — sa perte = données inaccessibles",
        "Toujours utiliser await avant d'ouvrir une instance Realm",
        "Tester sur appareil physique (pas d'émulateur Android)",
    ]),
    ("Schémas Realm — Migrations", C_ORANGE, [
        "Toute nouvelle propriété nécessite une migration Realm",
        "Incrémenter schemaVersion dans utilities.tsx",
        "Tester la migration sur des données existantes réelles",
        "Ne jamais supprimer une propriété sans migration explicite",
    ]),
    ("Context AuthContext — État central", C_PURPLE, [
        "Toute modification impacte TOUS les écrans simultanément",
        "Tester les deux modes : edition='Oui' ET edition='Non'",
        "photo, menageCourant, numeroOdreCourant sont critiques",
        "Session.tsx gère le timeout — ne pas modifier le délai",
    ]),
    ("API & Communication réseau", C_CYAN, [
        "URL de base : https://sig.rsu.gov.bf/",
        "Timeout 180 s — ne pas réduire (réseau terrain lent)",
        "JWT expire à chaque session — gérer les erreurs 401",
        "Credentials internes dans Dashboard.tsx (callServer)",
    ]),
    ("Build & Déploiement APK", C_GREEN, [
        "Build : cd android && ./gradlew assembleRelease",
        "APK : android/app/build/outputs/apk/release/",
        "Signer le keystore avant distribution",
        "Tester le build release sur tablette réelle",
    ]),
    ("Reprise du code — Commande git", C_BLUE, [
        "Revenir avant refonte UI :",
        "git checkout f6e3b25fe5dd587c82ba8609bb983bbaa7aac38c",
        "Revenir à la version actuelle :",
        "git checkout security",
    ]),
]

CW6, CH6 = 4.07, 2.58
for i, (title, color, items) in enumerate(maintenance):
    col = i % 3
    row = i // 3
    cx = 0.28 + col * (CW6 + 0.15)
    cy = 1.65 + row * (CH6 + 0.12)
    info_card(sl, cx, cy, CW6, CH6, title, items,
              accent=color, title_size=11, item_size=10)

# ═══════════════════════════════════════════════════════════════════════════
# DIAPO 14 – Page de fin
# ═══════════════════════════════════════════════════════════════════════════
sl = prs.slides.add_slide(BLANK)
rect(sl, 0, 0, 13.33, 7.5, C_BLUE)
# Bande verte accent
rect(sl, 0, 6.8, 13.33, 0.7, C_GREEN)
# Logo
logo(sl, 5.6, 0.35, 2.13, 2.13)
# Titre
txt(sl, "RSU Collecte", 1.0, 2.6, 11.33, 0.9,
    size=38, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
txt(sl, "Registre Social Unique — Documentation Technique v2.0",
    1.0, 3.5, 11.33, 0.5,
    size=16, color=RGBColor(0xC7, 0xD2, 0xFE), align=PP_ALIGN.CENTER)

# Encadré institution
rect(sl, 1.5, 4.2, 10.33, 1.6, RGBColor(0x0F, 0x35, 0xA0))
txt(sl, "Ministère de la Famille et de la Solidarité du Burkina Faso",
    1.7, 4.28, 10.0, 0.48,
    size=14, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
txt(sl, "Secrétariat Technique du RSU",
    1.7, 4.74, 10.0, 0.38,
    size=12, color=RGBColor(0xC7, 0xD2, 0xFE), align=PP_ALIGN.CENTER)
txt(sl, "Dépôt GitLab : https://gitlab.com/st-rsu/rsucollecte  —  Branche : security",
    1.7, 5.12, 10.0, 0.34,
    size=11, color=RGBColor(0x99, 0xB8, 0xFF), align=PP_ALIGN.CENTER)
txt(sl, "Revenir avant refonte UI : git checkout f6e3b25fe5dd587c82ba8609bb983bbaa7aac38c",
    1.7, 5.5, 10.0, 0.34,
    size=11, color=RGBColor(0x99, 0xB8, 0xFF), align=PP_ALIGN.CENTER)

txt(sl, "ST/RSU  •  Avril 2026  •  RSU Collecte Documentation Technique",
    0.5, 6.86, 12.33, 0.35,
    size=11, color=C_WHITE, align=PP_ALIGN.CENTER)

# ─── SAUVEGARDE ──────────────────────────────────────────────────────────────
OUTPUT = "RSU_Collecte_Documentation_Technique.pptx"
prs.save(OUTPUT)
print(f"Présentation générée : {OUTPUT}  ({TOTAL_SLIDES} slides)")
