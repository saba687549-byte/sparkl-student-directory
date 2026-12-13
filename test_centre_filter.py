# Browser tests for the centre filter (TS5022). Run: python test_centre_filter.py
# Needs: pip install playwright && playwright install chromium
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

# Optional: python test_centre_filter.py --screenshots evidence/   (saves a PNG per key state)
SHOTS = Path(sys.argv[sys.argv.index("--screenshots") + 1]) if "--screenshots" in sys.argv else None
if SHOTS:
    SHOTS.mkdir(parents=True, exist_ok=True)

def snap(p, name):
    if SHOTS:
        p.screenshot(path=str(SHOTS / f"{name}.png"), full_page=True)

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
    snap(p, "01-all-centres")
    for centre, expected in [("C1", "12"), ("C2", "348"), ("C3", "56")]:
        p.select_option("#centre", centre)
        check(p, f"filter by {centre}", expected)
    snap(p, "02-centre-C3")
    p.select_option("#centre", "")
    check(p, "All centres restores every record", "1234568")
    snap(p, "03-cleared-back-to-all")
    p.select_option("#centre", "C2")
    p.fill("#q", "learner 03")
    check(p, "centre + name search", "3")
    snap(p, "04-centre-C2-plus-name-search")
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
    snap(p, "05-empty-state-search-all-centres")
    p.click("text=Search all centres")
    check(p, "Search all centres button", "1")
    assert p.input_value("#centre") == ""
    print("PASS Search all centres resets the selector")

    # Count text names the centre (also read out by the aria-live region)
    p.fill("#q", "")
    p.select_option("#centre", "C2")
    assert "in Sim Centre East" in p.inner_text("#count"), p.inner_text("#count")
    print("PASS count text names the selected centre")

    # Exited students stay hidden under a centre filter until the checkbox is ticked
    # C1 has exited student 7: hidden by default, shown when included.
    p.select_option("#centre", "C1")
    check(p, "C1 hides exited student 7", "12")
    p.check("#exited")
    check(p, "C1 + include exited shows student 7", "127")
    snap(p, "06-centre-C1-including-exited")
    p.uncheck("#exited")

    # A "Selected <student>" notice is hidden when the centre changes
    p.select_option("#centre", "C2")
    p.locator("#list .open").first.click()
    assert p.locator("#notice").is_visible()
    p.select_option("#centre", "C3")
    assert not p.locator("#notice").is_visible()
    print("PASS notice hides when the centre changes")

    # Accessibility: selector has a label and the count is a polite live region
    assert p.locator("label[for=centre]").count() == 1
    assert p.get_attribute("#count", "aria-live") == "polite"
    print("PASS selector is labelled; count is an aria-live region")
    browser.close()
print("All centre filter tests passed")
