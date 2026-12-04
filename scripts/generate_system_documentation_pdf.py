#!/usr/bin/env python3
"""
Generate Publication-Grade PDF Documentation for SLVegiPrice
=============================================================
Compiles the complete system architecture, data models, ETL pipeline,
frontend features, and operational guide into a formatted PDF document.
"""

import os
import sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Register TrueType Fonts if available on Windows, else fallback to standard
FONT_REGULAR = "Helvetica"
FONT_BOLD = "Helvetica-Bold"
FONT_ITALIC = "Helvetica-Oblique"
FONT_CODE = "Courier"
FONT_CODE_BOLD = "Courier-Bold"

try:
    if os.path.exists("C:/Windows/Fonts/segoeui.ttf"):
        pdfmetrics.registerFont(TTFont("SegoeUI", "C:/Windows/Fonts/segoeui.ttf"))
        pdfmetrics.registerFont(TTFont("SegoeUI-Bold", "C:/Windows/Fonts/segoeuib.ttf"))
        pdfmetrics.registerFont(TTFont("SegoeUI-Italic", "C:/Windows/Fonts/segoeuii.ttf"))
        FONT_REGULAR = "SegoeUI"
        FONT_BOLD = "SegoeUI-Bold"
        FONT_ITALIC = "SegoeUI-Italic"
    if os.path.exists("C:/Windows/Fonts/consola.ttf"):
        pdfmetrics.registerFont(TTFont("Consolas", "C:/Windows/Fonts/consola.ttf"))
        pdfmetrics.registerFont(TTFont("Consolas-Bold", "C:/Windows/Fonts/consolab.ttf"))
        FONT_CODE = "Consolas"
        FONT_CODE_BOLD = "Consolas-Bold"
except Exception as e:
    print(f"Font registration notice: {e}")


class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and print 'Page X of Y'
    along with running headers and footers.
    """
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        width, height = A4
        margin = 42

        # Suppress running header/footer on Cover Page (Page 1)
        if self._pageNumber > 1:
            self.saveState()
            
            # Running Header
            self.setFont(FONT_REGULAR, 8)
            self.setFillColor(colors.HexColor("#065f46")) # Dark green
            self.drawString(margin, height - 28, "SLVegiPrice (Ada Vegi Mila) -- Technical Architecture & System Manual")
            
            self.setFont(FONT_REGULAR, 8)
            self.setFillColor(colors.HexColor("#64748b"))
            self.drawRightString(width - margin, height - 28, "Version 1.0.0 | October 2026")
            
            # Header line
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.6)
            self.line(margin, height - 32, width - margin, height - 32)

            # Running Footer
            self.setStrokeColor(colors.HexColor("#e2e8f0"))
            self.setLineWidth(0.6)
            self.line(margin, 34, width - margin, 34)

            self.setFont(FONT_REGULAR, 8)
            self.setFillColor(colors.HexColor("#64748b"))
            self.drawString(margin, 22, "Confidential & Open Agricultural Tech Initiative | Sri Lanka Daily Vegetable Price Platform")
            
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(width - margin, 22, page_text)
            
            self.restoreState()


def create_system_documentation_pdf(output_filename="SLVegiPrice_System_Documentation.pdf"):
    doc = SimpleDocTemplate(
        output_filename,
        pagesize=A4,
        leftMargin=42,
        rightMargin=42,
        topMargin=42,
        bottomMargin=42
    )

    page_width, page_height = A4
    content_width = page_width - 84  # 595.27 - 84 = 511.27 pt

    # Base Color Palette
    PRIMARY = colors.HexColor("#064e3b")     # Deep Emerald
    PRIMARY_LIGHT = colors.HexColor("#ecfdf5") # Tinted Emerald
    ACCENT = colors.HexColor("#d97706")      # Amber
    TEXT_DARK = colors.HexColor("#0f172a")   # Slate 900
    TEXT_MUTED = colors.HexColor("#475569")  # Slate 600
    BG_CARD = colors.HexColor("#f8fafc")     # Slate 50
    BORDER_COLOR = colors.HexColor("#cbd5e1")# Slate 300

    styles = getSampleStyleSheet()

    # Custom Typography Styles
    title_style = ParagraphStyle(
        "CoverTitle",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=24,
        leading=30,
        textColor=colors.white,
        spaceAfter=8
    )

    subtitle_style = ParagraphStyle(
        "CoverSubtitle",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=11.5,
        leading=16,
        textColor=colors.HexColor("#d1fae5"),
        spaceAfter=14
    )

    h1_style = ParagraphStyle(
        "SectionHeading1",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=14,
        leading=18,
        textColor=PRIMARY,
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        "SectionHeading2",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=11,
        leading=15,
        textColor=colors.HexColor("#047857"),
        spaceBefore=9,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        "CustomBody",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=9,
        leading=13,
        textColor=TEXT_DARK,
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        "CustomBullet",
        parent=body_style,
        leftIndent=14,
        firstLineIndent=-10,
        spaceAfter=3
    )

    code_style = ParagraphStyle(
        "CodeText",
        parent=styles["Normal"],
        fontName=FONT_CODE,
        fontSize=7.8,
        leading=10.5,
        textColor=colors.HexColor("#0f172a")
    )

    table_header_style = ParagraphStyle(
        "TableHeader",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=8.5,
        leading=11,
        textColor=colors.white
    )

    table_cell_style = ParagraphStyle(
        "TableCell",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=8,
        leading=11,
        textColor=TEXT_DARK
    )

    table_cell_bold = ParagraphStyle(
        "TableCellBold",
        parent=styles["Normal"],
        fontName=FONT_BOLD,
        fontSize=8,
        leading=11,
        textColor=TEXT_DARK
    )

    callout_style = ParagraphStyle(
        "CalloutText",
        parent=styles["Normal"],
        fontName=FONT_REGULAR,
        fontSize=8.6,
        leading=12.2,
        textColor=colors.HexColor("#065f46")
    )

    story = []

    # =========================================================================
    # 1. COVER PAGE / HERO BANNER
    # =========================================================================
    cover_table_data = [
        [
            Paragraph("SLVegiPrice (Ada Vegi Mila)<br/><font size='13'>Sri Lanka Daily Vegetable Price Intelligence Platform</font>", title_style)
        ],
        [
            Paragraph("Comprehensive Technical System Documentation & Architecture Specification Manual<br/><b>Repository:</b> sankethabilas/SLVegiPrice | <b>Classification:</b> Technical Reference", subtitle_style)
        ]
    ]
    cover_table = Table(cover_table_data, colWidths=[content_width])
    cover_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), PRIMARY),
        ('PADDING', (0,0), (-1,-1), 18),
        ('BOTTOMPADDING', (0,0), (-1,-1), 14),
    ]))
    story.append(cover_table)
    story.append(Spacer(1, 12))

    # Document Meta Box
    meta_data = [
        [Paragraph("<b>Document Version:</b>", table_cell_bold), Paragraph("1.0.0 (Release Candidate)", table_cell_style),
         Paragraph("<b>Classification:</b>", table_cell_bold), Paragraph("Technical & Architectural Manual", table_cell_style)],
        [Paragraph("<b>Target Audience:</b>", table_cell_bold), Paragraph("Engineers, DevOps, Data Operators, Stakeholders", table_cell_style),
         Paragraph("<b>Date of Publication:</b>", table_cell_bold), Paragraph("October 2026", table_cell_style)],
        [Paragraph("<b>Core Stack:</b>", table_cell_bold), Paragraph("React 18, Vite 5, TS 5, Python 3.13, MongoDB", table_cell_style),
         Paragraph("<b>Primary Language:</b>", table_cell_bold), Paragraph("Sinhala (with English and Tamil)", table_cell_style)]
    ]
    meta_table = Table(meta_data, colWidths=[110, 145, 110, 146])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), BG_CARD),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 12))

    # Executive Overview Callout
    exec_callout = [
        [
            Paragraph("<b>EXECUTIVE OVERVIEW:</b><br/>"
                      "<b>SLVegiPrice (Ada Vegi Mila)</b> is a mobile-first, tri-lingual market intelligence web platform and automated ETL data ingestion pipeline designed for Sri Lanka's domestic agricultural supply chain. It addresses systemic food price opacity by automatically collecting daily wholesale market bulletins from government economic centres (Dambulla DEC, HARTI, DOA), calculating estimated consumer retail prices, visualizing historical 7-day and 30-day trends, highlighting multi-market price arbitrage opportunities, and facilitating crowdsourced community spot price reporting.",
                      callout_style)
        ]
    ]
    exec_table = Table(exec_callout, colWidths=[content_width])
    exec_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), PRIMARY_LIGHT),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#a7f3d0")),
        ('PADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(exec_table)
    story.append(Spacer(1, 10))

    # Table of Contents Summary
    story.append(Paragraph("DOCUMENT TABLE OF CONTENTS", h2_style))
    toc_data = [
        [Paragraph("<b>1.</b> System Overview & Agricultural Context", table_cell_style), Paragraph("<b>6.</b> Frontend Architecture & Components", table_cell_style)],
        [Paragraph("<b>2.</b> Major Economic Centres Covered", table_cell_style), Paragraph("<b>7.</b> Interactive Features & Shopping Estimator", table_cell_style)],
        [Paragraph("<b>3.</b> High-Level System Architecture & Flow", table_cell_style), Paragraph("<b>8.</b> Crowdsourced Reporting & Outlier Logic", table_cell_style)],
        [Paragraph("<b>4.</b> Automated ETL & Scraping Pipeline", table_cell_style), Paragraph("<b>9.</b> Deployment, Task Scheduling & DevOps", table_cell_style)],
        [Paragraph("<b>5.</b> MongoDB Schema & Data Models", table_cell_style), Paragraph("<b>10.</b> Operational Health & Troubleshooting", table_cell_style)]
    ]
    toc_table = Table(toc_data, colWidths=[255, 256])
    toc_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 0.8, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.4, colors.HexColor("#f1f5f9")),
        ('PADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(toc_table)

    story.append(PageBreak())

    # =========================================================================
    # 2. SYSTEM OVERVIEW & AGRICULTURAL CONTEXT
    # =========================================================================
    story.append(Paragraph("1. System Overview & Agricultural Context", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))
    
    story.append(Paragraph(
        "Vegetable pricing in Sri Lanka is subjected to extreme day-to-day volatility resulting from seasonal monsoon weather, transport and fuel bottlenecks, post-harvest losses exceeding 30%, and fragmented multi-tier middleman supply networks. Until recently, small retail shopkeepers, hotel/restaurant procurement officers, and everyday consumers lacked timely access to daily wholesale market prices.",
        body_style
    ))
    story.append(Paragraph(
        "<b>SLVegiPrice</b> solves this information gap through four key pillars:",
        body_style
    ))
    story.append(Paragraph("&bull; <b>Wholesale & Estimated Retail Discovery:</b> Ingests daily official economic centre bulletins and computes realistic retail benchmark prices using standard trade markup ratios.", bullet_style))
    story.append(Paragraph("&bull; <b>Sinhala-First Localization:</b> Designed natively around natural Sinhala terminology (e.g. Carrot [Carrot / Karat], Green Beans [Bonchi], Brinjal [Wambatu]) with seamless toggling for English and Tamil.", bullet_style))
    story.append(Paragraph("&bull; <b>Multi-Market Arbitrage Matrix:</b> Allows users to place up to 8 regional markets side-by-side to identify the cheapest sourcing center and calculate net rupee differences.", bullet_style))
    story.append(Paragraph("&bull; <b>Low-Bandwidth Mobile Accessibility:</b> Built for high-speed rendering on 3G/4G smartphone connections with offline caching and an Accessibility (Elder) Mode.", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("2. Major Economic Centres Covered in the System", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    market_table_data = [
        [Paragraph("Economic Centre", table_header_style), Paragraph("Local Name", table_header_style), Paragraph("Region / Province", table_header_style), Paragraph("Market Role & Supply Profile", table_header_style)],
        [Paragraph("<b>Dambulla DEC</b>", table_cell_style), Paragraph("Dambulla", table_cell_style), Paragraph("Central / Matale", table_cell_style), Paragraph("National nerve centre aggregating lowcountry and upcountry produce daily.", table_cell_style)],
        [Paragraph("<b>Peliyagoda / Pettah</b>", table_cell_style), Paragraph("Peliyagoda / Pettah", table_cell_style), Paragraph("Western / Colombo", table_cell_style), Paragraph("Primary terminal wholesale hub supplying Western Province urban consumers.", table_cell_style)],
        [Paragraph("<b>Kandy</b>", table_cell_style), Paragraph("Mahanuwara", table_cell_style), Paragraph("Central / Kandy", table_cell_style), Paragraph("Regional wholesale distribution center for the central hill country.", table_cell_style)],
        [Paragraph("<b>Nuwara Eliya</b>", table_cell_style), Paragraph("Nuwara Eliya", table_cell_style), Paragraph("Central Highlands", table_cell_style), Paragraph("Origin assembly market for upcountry crops (Carrots, Leeks, Cabbage, Potatoes).", table_cell_style)],
        [Paragraph("<b>Meegoda</b>", table_cell_style), Paragraph("Meegoda", table_cell_style), Paragraph("Western / Colombo", table_cell_style), Paragraph("Suburban distribution economic center serving Colombo outer zones.", table_cell_style)],
        [Paragraph("<b>Thambuttegama</b>", table_cell_style), Paragraph("Thambuttegama", table_cell_style), Paragraph("North Central", table_cell_style), Paragraph("Major lowcountry assembly point for pumpkins, brinjals, okra, and green chillies.", table_cell_style)],
        [Paragraph("<b>Bandarawela / Keppeti.</b>", table_cell_style), Paragraph("Bandarawela", table_cell_style), Paragraph("Uva Province", table_cell_style), Paragraph("Highland farmgate collection hub supplying beans, potatoes, and exotic veg.", table_cell_style)],
        [Paragraph("<b>Veyangoda</b>", table_cell_style), Paragraph("Veyangoda", table_cell_style), Paragraph("Western / Gampaha", table_cell_style), Paragraph("Intermediate transit hub serving the Gampaha industrial and residential district.", table_cell_style)]
    ]
    market_table = Table(market_table_data, colWidths=[110, 85, 105, 211])
    market_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), PRIMARY),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_CARD]),
        ('PADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(market_table)

    story.append(PageBreak())

    # =========================================================================
    # 3. HIGH-LEVEL SYSTEM ARCHITECTURE
    # =========================================================================
    story.append(Paragraph("3. High-Level System Architecture & Flow", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))
    
    story.append(Paragraph(
        "SLVegiPrice implements a decoupled architecture consisting of an Automated ETL Data Pipeline, dual data persistence (MongoDB Time-Series + Static Edge Cache JSON), and a client-side Reactive Single Page Application (SPA).",
        body_style
    ))

    arch_box_data = [
        [
            Paragraph(
                "<b>SYSTEM TOPOLOGY & DATA PIPELINE</b><br/><br/>"
                "<b>[Tier 1: Government & Institutional Data Sources]</b><br/>"
                "&nbsp;&nbsp;* Dambulla Dedicated Economic Centre REST API (https://api.dambulladec.com/api/prices)<br/>"
                "&nbsp;&nbsp;* HARTI Daily Price Bulletins via GoviSaviya API (https://govisaviya.lk/api/prices/market)<br/>"
                "&nbsp;&nbsp;* Department of Agriculture (DOA) & Dept. of Census and Statistics benchmarks<br/>"
                "<br/>"
                "<b>[Tier 2: Automated Ingestion & ETL Orchestration]</b><br/>"
                "&nbsp;&nbsp;* <b>Background Daemon:</b> <code>scripts/scheduler.py</code> triggers daily at 06:00 AM SLST<br/>"
                "&nbsp;&nbsp;* <b>OS Scheduler:</b> <code>scripts/schedule_task.ps1</code> registers native Windows Task Scheduler service<br/>"
                "&nbsp;&nbsp;* <b>ETL Engine (<code>scripts/scraper.py</code>):</b><br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;- Produce catalog normalization (canonical ID resolution)<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;- Data freshness validation (stale threshold: 3 calendar days)<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;- Wholesale to estimated retail calculation (formula: Wholesale Avg x 1.25)<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;- 24-hour percentage delta calculation against previous day snapshots<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;- Multi-market median computation for aggregated 'All Markets' view<br/>"
                "<br/>"
                "<b>[Tier 3: Dual Persistence Strategy]</b><br/>"
                "&nbsp;&nbsp;* <b>MongoDB Database (<code>sl_vegi_price</code>):</b> Stores historical time-series snapshots, user reports, and alerts<br/>"
                "&nbsp;&nbsp;* <b>Static Edge Cache Artifacts:</b> Serializes <code>public/data/prices.json</code> and <code>meta.json</code><br/>"
                "<br/>"
                "<b>[Tier 4: Client Presentation Layer (SPA)]</b><br/>"
                "&nbsp;&nbsp;* React 18 + Vite 5 + TypeScript 5 + Tailwind CSS 3.4<br/>"
                "&nbsp;&nbsp;* Recharts trend visualization + Lucide icon system + Framer Motion transitions<br/>"
                "&nbsp;&nbsp;* Shopping List Cost Estimator + WhatsApp Card Generator + Elder Mode",
                code_style
            )
        ]
    ]
    arch_table = Table(arch_box_data, colWidths=[content_width])
    arch_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), BG_CARD),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#0284c7")),
        ('PADDING', (0,0), (-1,-1), 9),
    ]))
    story.append(arch_table)

    story.append(Spacer(1, 10))

    # =========================================================================
    # 4. DATA INGESTION & ETL PIPELINE SPECIFICATION
    # =========================================================================
    story.append(Paragraph("4. Automated ETL & Scraping Pipeline", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph(
        "The automated scraping suite in <code>scripts/scraper.py</code> is engineered for high fault tolerance and data fidelity. Because Sri Lankan government agricultural price publications can occasionally experience server downtime or missing days, the pipeline enforces strict safety invariants.",
        body_style
    ))

    story.append(Paragraph("4.1 Ingestion Invariants & Business Logic", h2_style))
    story.append(Paragraph("&bull; <b>Defensive Data Persistence:</b> If neither Dambulla DEC nor GoviSaviya returns valid prices, the ingestion script aborts without modifying published static data files, preventing empty or corrupt datasets from reaching clients.", bullet_style))
    story.append(Paragraph("&bull; <b>Stale Data Pruning (<code>STALE_DAYS = 3</code>):</b> Markets whose latest reported price date is older than 3 days are purged from active feeds to prevent deceptive or outdated information.", bullet_style))
    story.append(Paragraph("&bull; <b>Retail Price Markup (<code>RETAIL_MARKUP = 1.25</code>):</b> Sri Lankan wholesale markets trade in bulk (50kg-100kg sacks). Retail consumers incur transport, packaging, and wastage overhead. The system applies a baseline 25% markup to estimate realistic urban retail rates.", bullet_style))
    story.append(Paragraph("&bull; <b>Canonical Produce Normalization:</b> Variations in naming across Dambulla and HARTI are resolved to unified catalog keys as shown below:", bullet_style))

    etl_mapping_data = [
        [Paragraph("Canonical Vegetable ID", table_header_style), Paragraph("Dambulla API Name", table_header_style), Paragraph("HARTI / GoviSaviya Name", table_header_style), Paragraph("Local Name Reference", table_header_style)],
        [Paragraph("<code>carrot</code>", table_cell_style), Paragraph("Nuwaraeliya Carrot", table_cell_style), Paragraph("Carrot", table_cell_style), Paragraph("Carrot (Karat)", table_cell_style)],
        [Paragraph("<code>beans</code>", table_cell_style), Paragraph("Beans", table_cell_style), Paragraph("Beans", table_cell_style), Paragraph("Green Beans (Bonchi)", table_cell_style)],
        [Paragraph("<code>leeks</code>", table_cell_style), Paragraph("Leeks", table_cell_style), Paragraph("Leeks", table_cell_style), Paragraph("Leeks (Leeks)", table_cell_style)],
        [Paragraph("<code>cabbage</code>", table_cell_style), Paragraph("Cabbage", table_cell_style), Paragraph("Cabbage (N'Eliya), Cabbage (Kandy)", table_cell_style), Paragraph("Cabbage (Gova)", table_cell_style)],
        [Paragraph("<code>brinjal</code>", table_cell_style), Paragraph("Brinjal", table_cell_style), Paragraph("Brinjals", table_cell_style), Paragraph("Brinjal (Wambatu)", table_cell_style)],
        [Paragraph("<code>ladies_finger</code>", table_cell_style), Paragraph("Lady's Fingers", table_cell_style), Paragraph("Ladies Fingers", table_cell_style), Paragraph("Ladies Fingers (Bandakka)", table_cell_style)],
        [Paragraph("<code>tomato</code>", table_cell_style), Paragraph("Tomato", table_cell_style), Paragraph("Tomato", table_cell_style), Paragraph("Tomato (Thakkali)", table_cell_style)],
        [Paragraph("<code>potato_local</code>", table_cell_style), Paragraph("Potatoes - Nuwaraeliya", table_cell_style), Paragraph("Potato (Nuwaraeliya / Welimada)", table_cell_style), Paragraph("Local Potatoes (Deshiya Ala)", table_cell_style)],
        [Paragraph("<code>big_onion</code>", table_cell_style), Paragraph("Big Onion Lanka", table_cell_style), Paragraph("Big-onion Local", table_cell_style), Paragraph("Big Onion (Loku Lunu)", table_cell_style)]
    ]
    etl_table = Table(etl_mapping_data, colWidths=[105, 125, 150, 131])
    etl_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), PRIMARY),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_CARD]),
        ('PADDING', (0,0), (-1,-1), 4.5),
    ]))
    story.append(etl_table)

    story.append(PageBreak())

    # =========================================================================
    # 5. DATABASE ARCHITECTURE & MONGODB SCHEMA
    # =========================================================================
    story.append(Paragraph("5. MongoDB Database Architecture & Schemas", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph(
        "SLVegiPrice connects to MongoDB (database name: <code>sl_vegi_price</code>). The database utilizes time-series optimization for historical tracking alongside specialized collections for community reports and threshold alerts.",
        body_style
    ))

    db_schema_text = [
        [
            Paragraph(
                "// 1. markets collection (Wholesale hubs & economic centres)<br/>"
                "{\n"
                "  _id: ObjectId(\"...\"),\n"
                "  id: \"dambulla\",              // Unique slug key\n"
                "  name_si: \"Dambulla (Sinhala)\", // Localized Sinhala label\n"
                "  name_en: \"Dambulla\",           // English label\n"
                "  name_ta: \"Dambulla (Tamil)\",   // Tamil label\n"
                "  region: \"Central / Matale\",    // Province / District\n"
                "  region_si: \"Madhyama / Matale\",// Sinhala region name\n"
                "  isMajorHub: true,              // True for national aggregation hubs\n"
                "  latitude: 7.8731, longitude: 80.6517\n"
                "}\n\n"
                "// 2. price_snapshots collection (Time-Series Collection)<br/>"
                "{\n"
                "  reported_at: ISODate(\"2026-10-22T00:00:00Z\"),\n"
                "  meta: {\n"
                "    vegetable_id: \"carrot\", market_id: \"dambulla\", source: \"Dambulla DEC\"\n"
                "  },\n"
                "  price_min: 180.0, price_max: 220.0, price_avg: 200.0,\n"
                "  price_retail_avg: 250.0, prev_day_avg: 220.0\n"
                "}\n\n"
                "// 3. spot_reports collection (Crowdsourced Spot Market Prices)<br/>"
                "{\n"
                "  id: \"rep-1729678200\", vegetable_id: \"beans\", market_id: \"pettah\",\n"
                "  price: 320.0, unit: \"1 kg\", reporter_type: \"vendor\", // shopper | vendor | farmer\n"
                "  reporter_name: \"K. D. Nihal\", reporter_streak: 14,\n"
                "  verified: true, upvotes: 8, isOutlier: false\n"
                "}\n\n"
                "// 4. price_alerts collection (Subscription Thresholds)<br/>"
                "{\n"
                "  vegetable_id: \"carrot\", target_price: 180.0, condition: \"below\",\n"
                "  notify_channel: \"whatsapp\", contact: \"+94771234567\", active: true\n"
                "}",
                code_style
            )
        ]
    ]
    db_table = Table(db_schema_text, colWidths=[content_width])
    db_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), BG_CARD),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(db_table)

    story.append(Spacer(1, 6))
    story.append(Paragraph("<b>Database Indexing Strategy:</b>", body_style))
    story.append(Paragraph("&bull; <code>spot_reports</code>: Compound Index on <code>{ vegetable_id: 1, market_id: 1, reported_at: -1 }</code> to support instant spot price queries.", bullet_style))
    story.append(Paragraph("&bull; <code>price_alerts</code>: Index on <code>{ vegetable_id: 1, active: 1 }</code> for rapid trigger matching during morning sync cycles.", bullet_style))

    story.append(Spacer(1, 8))
    story.append(Paragraph("4.2 Scraper CLI Interface", h2_style))
    story.append(Paragraph(
        "The scraper tool provides flexible operational flags for manual runs, testing, and automated orchestration:",
        body_style
    ))
    
    cli_snippet = [
        [
            Paragraph(
                "# Run full auto-scrape against official live APIs (Default Production Mode)<br/>"
                "python scripts/scraper.py --source auto<br/><br/>"
                "# Execute dry-run to test network connectivity and parsing without modifying data<br/>"
                "python scripts/scraper.py --source auto --dry-run<br/><br/>"
                "# Generate randomized local mock data for testing edge UI cases and offline dev<br/>"
                "python scripts/scraper.py --source mock<br/><br/>"
                "# Seed initial historical snapshots and base metadata<br/>"
                "python scripts/scraper.py --seed",
                code_style
            )
        ]
    ]
    cli_table = Table(cli_snippet, colWidths=[content_width])
    cli_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), BG_CARD),
        ('BOX', (0,0), (-1,-1), 0.8, BORDER_COLOR),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(cli_table)

    story.append(PageBreak())

    # =========================================================================
    # 6. FRONTEND ARCHITECTURE & USER EXPERIENCE
    # =========================================================================
    story.append(Paragraph("6. Frontend Architecture & Component Structure", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph(
        "The frontend is developed in React 18, Vite 5, TypeScript 5, and Tailwind CSS 3.4. It is built strictly mobile-first with high responsiveness, smooth micro-animations, and full tri-lingual localization.",
        body_style
    ))

    fe_comp_data = [
        [Paragraph("Component", table_header_style), Paragraph("Source File", table_header_style), Paragraph("Functional Responsibility", table_header_style)],
        [Paragraph("<b>Header Bar</b>", table_cell_style), Paragraph("<code>src/components/Header.tsx</code>", table_cell_style), Paragraph("Persistent top navigation, live sync indicator, economic center dropdown, language switch, accessibility mode toggle, and shopping drawer badge.", table_cell_style)],
        [Paragraph("<b>Top Movers Ticker</b>", table_cell_style), Paragraph("<code>src/components/TopMoversTicker.tsx</code>", table_cell_style), Paragraph("Dynamic marquee/strip highlighting the day's top 3 price drops (emerald) and price spikes (amber) with 24-hour delta indicators.", table_cell_style)],
        [Paragraph("<b>Category Filter</b>", table_cell_style), Paragraph("<code>src/components/CategoryFilter.tsx</code>", table_cell_style), Paragraph("Category chips (Upcountry, Lowcountry, Tubers, Greens, Spices) with real-time Sinhala/English multi-field search input.", table_cell_style)],
        [Paragraph("<b>Price Table & Cards</b>", table_cell_style), Paragraph("<code>src/components/PriceTable.tsx</code>", table_cell_style), Paragraph("Core view switcher: Widescreen tabular view vs. touch-friendly card grid. Displays wholesale ranges, retail estimates, and action buttons.", table_cell_style)],
        [Paragraph("<b>Market Comparison</b>", table_cell_style), Paragraph("<code>src/components/MarketComparison.tsx</code>", table_cell_style), Paragraph("Interactive side-by-side pricing matrix across all 8 economic centres. Computes and highlights the cheapest market automatically.", table_cell_style)],
        [Paragraph("<b>Price Trend Chart</b>", table_cell_style), Paragraph("<code>src/components/PriceTrendChart.tsx</code>", table_cell_style), Paragraph("Interactive area chart powered by Recharts with min, max, and average benchmark lines across historical snapshot records.", table_cell_style)],
        [Paragraph("<b>Shopping Drawer</b>", table_cell_style), Paragraph("<code>src/components/ShoppingListDrawer.tsx</code>", table_cell_style), Paragraph("Slide-over shopping basket calculator. Enables quantity adjustments (kg/units) and calculates real-time total expenditure in Rs.", table_cell_style)],
        [Paragraph("<b>Price Alert Modal</b>", table_cell_style), Paragraph("<code>src/components/PriceAlertModal.tsx</code>", table_cell_style), Paragraph("Threshold subscription modal supporting WhatsApp, SMS, and Email alert dispatch configuration.", table_cell_style)],
        [Paragraph("<b>Spot Report Modal</b>", table_cell_style), Paragraph("<code>src/components/ReportPriceModal.tsx</code>", table_cell_style), Paragraph("Community price reporting dialog equipped with client-side outlier moderation logic (>40% deviation warning).", table_cell_style)],
        [Paragraph("<b>About Data Modal</b>", table_cell_style), Paragraph("<code>src/components/AboutDataModal.tsx</code>", table_cell_style), Paragraph("Transparency modal detailing government data provenance (HARTI, Dambulla DEC), formulas, and update schedules.", table_cell_style)]
    ]
    fe_comp_table = Table(fe_comp_data, colWidths=[105, 145, 261])
    fe_comp_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), PRIMARY),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_CARD]),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(fe_comp_table)

    story.append(PageBreak())

    # =========================================================================
    # 7. KEY FEATURE MODULES & USER WORKFLOWS
    # =========================================================================
    story.append(Paragraph("7. Key Feature Modules & Interactive Capabilities", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph("7.1 Tri-Lingual Localization Engine", h2_style))
    story.append(Paragraph(
        "Language management is centralized in <code>src/utils/translations.ts</code>. Sinhala is the primary default language, structured with natural grammatical phrasing rather than literal machine translation. Users can switch instantly to English (<code>en</code>) or Tamil (<code>ta</code>) via the header dropdown. All currency figures are localized into <b>Rs. (රු. / ரூ.)</b>.",
        body_style
    ))

    story.append(Paragraph("7.2 Market Comparison Matrix (Arbitrage Identification)", h2_style))
    story.append(Paragraph(
        "Commercial vegetable buyers, hoteliers, and bulk consumers frequently save significant expenditure by purchasing from origin hubs. The <b>Market Comparison Matrix</b> allows users to select any vegetable and view side-by-side price cards for all reporting centres. The system automatically computes the <code>cheapestMarket</code> and <code>expensiveMarket</code>, highlighting the difference (e.g. <i>'Dambulla market price is Rs. 65.00 cheaper than Peliyagoda'</i>).",
        body_style
    ))

    story.append(Paragraph("7.3 Shopping List & Real-Time Cost Estimator", h2_style))
    story.append(Paragraph(
        "Consumers can click <b>+ Add to List</b> on any vegetable to add items into the slide-over drawer. Inside the drawer, users can increment/decrement kilograms or units. The estimator automatically multiplies quantities against the chosen market's retail rate and outputs the exact estimated total bill. Includes a 1-click browser print layout formatted for physical shopping trips.",
        body_style
    ))

    story.append(Paragraph("7.4 1-Click WhatsApp Share Card Generator", h2_style))
    story.append(Paragraph(
        "Recognizing that WhatsApp is Sri Lanka's predominant communication channel for trade groups and family circles, every vegetable card has a WhatsApp share button. It generates clean, emoji-formatted text to the system clipboard:",
        body_style
    ))

    wa_text = [
        [
            Paragraph(
                "[WhatsApp Share Card Sample Format]<br/>"
                "*Today's Vegetable Price - Carrot (Nuwara Eliya)*<br/>"
                "Market: Dambulla Dedicated Economic Centre<br/>"
                "Wholesale Average: Rs. 200.00 / kg (Range: Rs. 180.00 - 220.00)<br/>"
                "Estimated Retail Price: Rs. 250.00 / kg<br/>"
                "Explore Live Prices: https://vegi.lk/",
                code_style
            )
        ]
    ]
    wa_table = Table(wa_text, colWidths=[content_width])
    wa_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f0fdf4")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#86efac")),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(wa_table)

    story.append(Spacer(1, 10))

    # =========================================================================
    # 8. CROWDSOURCED REPORTING & OUTLIER MODERATION
    # =========================================================================
    story.append(Paragraph("8. Crowdsourced Spot Price Layer & Moderation", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph(
        "Official government bulletins reflect morning wholesale auctions, but afternoon or localized spot prices can deviate. To solve this, SLVegiPrice includes a community reporting system where shoppers, retail vendors, and farmers can submit real-time observed spot prices.",
        body_style
    ))

    story.append(Paragraph("8.1 Automated Outlier Moderation Algorithm", h2_style))
    story.append(Paragraph(
        "To prevent malicious manipulation or accidental entry errors, <code>ReportPriceModal.tsx</code> features dynamic client and server-side outlier detection:",
        body_style
    ))

    algo_text = [
        [
            Paragraph(
                "<b>OUTLIER DETECTION MATHEMATICAL FORMULATION:</b><br/>"
                "Let P_reported be the user submitted spot price.<br/>"
                "Let P_avg be the official verified market average price for that vegetable.<br/><br/>"
                "<b>Deviation Ratio (D):</b><br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;D = | P_reported - P_avg | / P_avg<br/><br/>"
                "<b>Moderation Decision:</b><br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;if D > 0.40 (40% deviation):<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Status = Flagged as Outlier (isOutlier = True)<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;UI Action = Show alert warning; require manual moderator verification<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;else:<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Status = Verified Community Submission<br/>"
                "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;UI Action = Increment reporter streak count (e.g. '14 verified reports')",
                code_style
            )
        ]
    ]
    algo_table = Table(algo_text, colWidths=[content_width])
    algo_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), BG_CARD),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#f59e0b")),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(algo_table)

    story.append(PageBreak())

    # =========================================================================
    # 9. DEPLOYMENT, AUTOMATION & DEVOPS
    # =========================================================================
    story.append(Paragraph("9. Deployment, Task Scheduling & DevOps Guide", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph("9.1 Environment Configuration", h2_style))
    story.append(Paragraph(
        "Application settings are configured via root <code>.env</code> file:",
        body_style
    ))

    env_data = [
        [Paragraph("Variable Name", table_header_style), Paragraph("Default / Example Value", table_header_style), Paragraph("Description", table_header_style)],
        [Paragraph("<code>MONGODB_URI</code>", table_cell_style), Paragraph("<code>mongodb://localhost:27017</code>", table_cell_style), Paragraph("Connection string for MongoDB Atlas cluster or local instance.", table_cell_style)],
        [Paragraph("<code>MONGODB_DB_NAME</code>", table_cell_style), Paragraph("<code>sl_vegi_price</code>", table_cell_style), Paragraph("Target database name for snapshots, alerts, and user reports.", table_cell_style)],
        [Paragraph("<code>VITE_API_BASE_URL</code>", table_cell_style), Paragraph("<code>/data</code>", table_cell_style), Paragraph("Base URL path for client-side price and metadata JSON fetches.", table_cell_style)],
        [Paragraph("<code>PORT</code>", table_cell_style), Paragraph("<code>5173</code>", table_cell_style), Paragraph("Local development server listening port.", table_cell_style)]
    ]
    env_table = Table(env_data, colWidths=[140, 160, 211])
    env_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), PRIMARY),
        ('BOX', (0,0), (-1,-1), 1, BORDER_COLOR),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, BG_CARD]),
        ('PADDING', (0,0), (-1,-1), 4.5),
    ]))
    story.append(env_table)

    story.append(Spacer(1, 8))
    story.append(Paragraph("9.2 Production Task Automation", h2_style))
    story.append(Paragraph(
        "In production on Windows Server or local host machines, <code>scripts/schedule_task.ps1</code> creates an automated scheduled job:",
        body_style
    ))
    story.append(Paragraph("&bull; <b>Task Identifier:</b> <code>SLVegiPriceDailyScraper</code>", bullet_style))
    story.append(Paragraph("&bull; <b>Trigger Schedule:</b> Daily at 06:00 AM Sri Lanka Standard Time (UTC+05:30)", bullet_style))
    story.append(Paragraph("&bull; <b>Resilience:</b> Configured with <code>-StartWhenAvailable</code> and <code>-AllowStartIfOnBatteries</code> to ensure missed executions during power cuts run immediately upon host boot.", bullet_style))

    story.append(Spacer(1, 10))

    # =========================================================================
    # 10. OPERATIONAL HEALTH, SECURITY & ROADMAP
    # =========================================================================
    story.append(Paragraph("10. Operational Health, Security & Future Roadmap", h1_style))
    story.append(HRFlowable(width="100%", thickness=1, color=PRIMARY, spaceBefore=2, spaceAfter=8))

    story.append(Paragraph("10.1 Health Verification & Stale Detection", h2_style))
    story.append(Paragraph(
        "The web client automatically analyzes the metadata payload (<code>public/data/meta.json</code>). If the latest official report date is older than 2 calendar days (e.g. over holiday weekends), the application displays a prominent amber notification banner informing users of the exact date of the current figures.",
        body_style
    ))

    story.append(Paragraph("10.2 Security & Data Privacy", h2_style))
    story.append(Paragraph("&bull; <b>Read-Only Public Distribution:</b> Client browsers consume static sanitized JSON assets, isolating the core database from direct public write vulnerabilities.", bullet_style))
    story.append(Paragraph("&bull; <b>Privacy-Safe Reporting:</b> User spot submissions do not store phone numbers, IP addresses, or location coordinates publicly.", bullet_style))
    story.append(Paragraph("&bull; <b>Defensive Scraping Headers:</b> Outbound ETL requests utilize compliant User-Agent headers with controlled rate limits to prevent load on government API endpoints.", bullet_style))

    story.append(Paragraph("10.3 Future Engineering Roadmap", h2_style))
    story.append(Paragraph("1. <b>Machine Learning Price Predictor:</b> Integrating an ARIMA/Prophet regression model to forecast next-week prices based on historical weather patterns.", bullet_style))
    story.append(Paragraph("2. <b>Progressive Web App (PWA):</b> Offline Service Worker installation for complete offline access on rural farms.", bullet_style))
    story.append(Paragraph("3. <b>Automated WhatsApp Bot:</b> Direct two-way messaging enabling farmers to request prices via WhatsApp API.", bullet_style))

    story.append(Spacer(1, 14))

    # Concluding Sign-off Box
    signoff_data = [
        [
            Paragraph(
                "<b>END OF TECHNICAL DOCUMENTATION</b><br/>"
                "Compiled for the <b>SLVegiPrice</b> Agricultural Open Intelligence Initiative.<br/>"
                "Designed and developed with care for Sri Lankan farmers, vendors, and households.<br/>"
                "License: MIT Open Source | Documentation Version: 1.0.0",
                callout_style
            )
        ]
    ]
    signoff_table = Table(signoff_data, colWidths=[content_width])
    signoff_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), PRIMARY_LIGHT),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#a7f3d0")),
        ('PADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(signoff_table)

    # Build PDF with dynamic NumberedCanvas
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Documentation PDF successfully created: {output_filename} ({os.path.getsize(output_filename):,} bytes)")


if __name__ == "__main__":
    output_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "SLVegiPrice_System_Documentation.pdf")
    create_system_documentation_pdf(output_path)
