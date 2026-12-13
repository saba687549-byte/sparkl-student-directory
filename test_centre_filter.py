# Browser tests for the centre filter (TS5022). Run: python test_centre_filter.py
# Needs: pip install playwright && playwright install chromium
from pathlib import Path
from playwright.sync_api import sync_playwright

PAGE = (Path(__file__).parent / "index.html").resolve().as_uri()

def shown(p):
    return [t[-1] for t in p.locator("#list .uid").all_inner_texts()]

def check(p, name, expected):
    got = "".join(shown(p))
    assert got == expected, f"{name}: expected {expected!r}, got {got!r}"
    print("PASS", name)

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    p = browser.new_page()
    p.goto(PAGE)
    check(p, "all active students on load", "1234568")
    for centre, expected in [("C1", "12"), ("C2", "348"), ("C3", "56")]:
        p.select_option("#centre", centre)
        check(p, f"filter by {centre}", expected)
    p.select_option("#centre", "")
    check(p, "All centres restores every record", "1234568")
    p.select_option("#centre", "C2")
    p.fill("#q", "learner 03")
    check(p, "centre + name search", "3")
    p.fill("#q", "sim0004")
    check(p, "centre + UID search", "4")
    p.click("#clear")
    assert p.input_value("#centre") == "C2"
    check(p, "clearing search keeps centre", "348")
    p.fill("#q", "04")
    p.select_option("#centre", "")
    assert p.input_value("#q") == "04"
    check(p, "clearing centre keeps search", "4")
    p.select_option("#centre", "C3")
    p.fill("#q", "SIM-0001")
    check(p, "no match in this centre", "")
    p.click("text=Search all centres")
    check(p, "Search all centres button", "1")
    browser.close()
print("All centre filter tests passed")
