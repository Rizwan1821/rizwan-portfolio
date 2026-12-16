"""Run with Python Playwright and Chromium against a local or hosted build."""
import os
import sys
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def check(browser, base, width):
    page = browser.new_page(viewport={"width": width, "height": 844},
                            reduced_motion="no-preference")
    page.set_default_timeout(6500)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda msg: errors.append(msg.text) if
            "Content Security Policy" in msg.text else None)
    page.on("response", lambda r: errors.append((r.status, r.url))
            if r.url.startswith(base) and r.status >= 400 else None)
    # Test the unavailable and cached public metadata paths deterministically.
    page.route("https://api.github.com/**", lambda route: route.abort())
    el = page.locator
    button = lambda label: page.get_by_role("button", name=label, exact=True)

    def go(route, selector):
        page.evaluate('route => location.hash = "/" + route', route)
        expect(el(selector).first).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route

    page.goto(base)
    expect(el(".splash")).to_be_visible()
    if width < 761:
        el(".skip-intro").click()
    expect(el(".splash")).to_have_count(0)
    page.evaluate("document.fonts.ready")
    cdp = page.context.new_cdp_session(page)
    cdp.send("DOM.enable")
    cdp.send("CSS.enable")
    root = cdp.send("DOM.getDocument")["root"]["nodeId"]
    for selector, expected in [(".hero-sig .signature", "Signaturex Demo"),
                               (".hero-title", "Brunson"), (".lead", None)]:
        node = cdp.send("DOM.querySelector", {"nodeId": root, "selector": selector})
        fonts = cdp.send("CSS.getPlatformFontsForNode", node)["fonts"]
        print(width, selector, [font["familyName"] for font in fonts])
        if expected:
            assert fonts and all(f["familyName"] == expected and f["isCustomFont"] for f in fonts)
    assert page.evaluate("getComputedStyle(document.body).fontFamily.startsWith('Helvetica,')")
    page.emulate_media(reduced_motion="reduce")
    el("#theme").select_option("dark")
    page.reload()
    expect(el("html")).to_have_attribute("data-theme", "dark")
    expect(el(".splash")).to_have_count(0)
    el("#theme").select_option("system")
    for scheme, icon in [("dark", "white"), ("light", "black")]:
        page.emulate_media(color_scheme=scheme)
        expect(el("html")).to_have_attribute("data-theme", scheme)
        expect(el(".brand-logo")).to_have_attribute("src",
            urlsplit(base).path + "assets/riz-one-structured-" + icon + ".svg")
    if width < 761:
        el(".menu-toggle").click()
        el('#mobile-menu a[href="#/projects"]').click()
        expect(el("#mobile-menu")).to_have_count(0)
    else:
        el('.desktop-links a[href="#/projects"]').click()
    expect(el("#catalogue")).to_be_visible()
    for name, count in [("Flagship",3), ("Independent",0), ("All",3)]:
        button(name).click()
        expect(el(".project-card")).to_have_count(count)
    for image in el(".project-logo").all():
        image.scroll_into_view_if_needed()
        image.evaluate("img=>img.decode()")
    for slug, expected in [("firehothram","Review first"), ("rz-guard","Unverified"),
                           ("tracelock","Multiple accounts")]:
        el('.project-card a[href="#/project/'+slug+'"]').click()
        button("Run sample analysis").click()
        expect(el(".demo-results")).to_contain_text(expected)
        expect(el("#case")).to_contain_text("GitHub information unavailable")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        el('#case a[href="#/projects"]').click()
    page.unroute("https://api.github.com/**")
    page.route("https://api.github.com/**", lambda route: route.fulfill(
        json={"language":"Fixture","default_branch":"example","pushed_at":"test"},
        headers={"Access-Control-Allow-Origin":"*"}))
    go("project/tracelock", ".case-hero.trace")
    expect(el("#case")).to_contain_text("Language: Fixture")
    page.unroute("https://api.github.com/**")
    page.route("https://api.github.com/**", lambda route: route.abort())
    button("Refresh public information").click()
    expect(el("#case")).to_contain_text("Cached (refresh failed)")
    go("about","#about")
    expect(el("#about img")).to_have_count(3)
    for image in el("#about img").all():
        image.scroll_into_view_if_needed()
        image.evaluate("img=>img.decode()")
    go("resume","#resume")
    with page.expect_download() as event:
        el("#resume a[download]").click()
    assert event.value.path().read_bytes() == (Path(__file__).parents[1]/"public/assets/resume.pdf").read_bytes()
    with page.expect_response(base+"assets/resume.pdf") as response:
        button("Open PDF viewer").click()
    assert response.value.ok and "application/pdf" in response.value.headers["content-type"]
    button("Close PDF viewer").click()
    go("experience","#experience")
    el("details summary").first.click()
    expect(el("details[open]")).to_have_count(1)
    go("contact","#contact")
    assert el("main a[href^='mailto:']").count()==2
    page.keyboard.press("Alt+Shift+r")
    cmd=el("#terminal-command")
    cmd.fill("<em>literal</em>")
    cmd.press("Enter")
    expect(el(".terminal-log")).to_contain_text("<em>literal</em>")
    expect(el(".terminal-log em")).to_have_count(0)
    cmd.fill("whoami")
    cmd.press("Enter")
    el(".identity-reveal img").evaluate("img=>img.decode()")
    button("Open optional CTF").click()
    for answer, count in [("wrong",0), ("rizone",1)]:
        el("#puzzle-answer").fill(answer)
        button("Check answer").click()
        expect(el(".dialog [role=status]")).to_have_count(count)
    page.keyboard.press("Escape")
    go("missing","#not-found")
    titles=set()
    for _ in range(4):
        titles.add(el("h1").inner_text())
        el("#not-found button").last.click()
    assert len(titles)==4
    go("privacy","#security")
    button("Clear local data").click()
    assert page.evaluate("!localStorage.getItem('r1-local-metrics') && !localStorage.getItem('r1-theme')")
    for route, selector in [("home","#hero"),("resume","#resume"),("education","#experience"),
                            ("project/firehothram",".case-hero.ember"),("about","#about")]:
        assert page.goto(base+route).ok
        expect(el(selector)).to_be_visible()
    assert not errors, errors
    for viewport in (320, 360, 390, 760, 768, 1024, 1440):
        page.set_viewport_size({"width": viewport, "height": 844})
        for route, selector in [("home", "#hero"), ("projects", "#catalogue"), ("about", "#about"),
                                ("experience", "#experience"), ("resume", "#resume"),
                                ("contact", "#contact"), ("security", "#security"),
                                ("project/firehothram", ".case-hero.ember"), ("project/rz-guard", ".case-hero.guard"),
                                ("project/tracelock", ".case-hero.trace"), ("unknown", "#not-found")]:
            go(route, selector)
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            assert page.evaluate("""[...document.querySelectorAll('.about-copy, .hero-sig, .flow, .hero-title')].every(e=>e.scrollWidth<=e.clientWidth+1)"""), (viewport,route)
    assert not errors, errors
    page.close()
    print("PASS",base,width)


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
    print("Chromium",browser.version)
    if not sys.argv[1:]:
        sys.exit("Pass one or more site base URLs.")
    for url in sys.argv[1:]:
        for width in [390,1440]:
            check(browser,url.rstrip("/")+"/",width)
    browser.close()
