#!/usr/bin/env python3
"""job.aidodo.kr 라이브 QA — https://job.aidodo.kr (1440×900 · 390×844, KO/EN)."""
import json, os, sys, urllib.request
from playwright.sync_api import sync_playwright

ROOT = "/workspace/work/job-aidodo"
SHOTS = os.path.join(ROOT, ".qa", "shots")
DL = "/workspace/downloads/job-aidodo"
os.makedirs(SHOTS, exist_ok=True)
os.makedirs(DL, exist_ok=True)
BASE = "https://job.aidodo.kr"
results = []

def check(name, ok, detail=""):
    results.append({"name": name, "ok": bool(ok), "detail": str(detail)[:300]})
    print(("PASS " if ok else "FAIL ") + name + (" — " + str(detail)[:150] if detail else ""))

def admin_cleanup():
    key = os.environ.get("PLATFORM_ADMIN_KEY", "")
    if not key: return
    req = urllib.request.Request("https://api.aidodo.kr/v1/job/admin/test", method="DELETE", headers={"x-admin-key": key})
    try:
        with urllib.request.urlopen(req, timeout=20) as r: print("cleanup:", r.status, r.read().decode()[:100])
    except Exception as e: print("cleanup failed:", e)

def main():
    admin_cleanup()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path="/workspace/tools/chrome-headless-shell-linux64/chrome-headless-shell",
            headless=True,
            args=["--no-sandbox", "--disable-dev-shm-usage", "--host-resolver-rules=MAP job.aidodo.kr 185.199.109.153"],
        )
        for (vw, vh, tag) in [(1440, 900, "desktop"), (390, 844, "mobile")]:
            ctx = browser.new_context(viewport={"width": vw, "height": vh}, locale="ko-KR")
            page = ctx.new_page()
            errs, perrs, failed = [], [], []
            page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: perrs.append(str(e)))
            page.on("requestfailed", lambda r: failed.append(r.url + " " + str(r.failure)))
            def add_test_header(route):
                h = dict(route.request.headers); h["x-job-test"] = "1"
                route.continue_(headers=h)
            page.route("**/v1/job/reviews", lambda route: add_test_header(route) if route.request.method == "POST" else route.continue_())

            resp = page.goto(f"{BASE}/?lang=ko", wait_until="domcontentloaded")
            check(f"[live {tag}] HTTP 200", resp is not None and resp.status == 200, resp.status if resp else None)
            page.wait_for_selector("#caseList .case-card", timeout=20000)
            page.wait_for_function("document.querySelectorAll('#stageCards .stage-card').length === 3", timeout=15000)
            page.wait_for_timeout(1200)
            check(f"[live {tag}] 사례 27건", page.locator("#caseList .case-card").count() == 27, page.locator("#caseList .case-card").count())
            check(f"[live {tag}] 가로 넘침 0(초기)", page.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0)
            # drawer
            page.click("#railOpen"); page.wait_for_timeout(300)
            check(f"[live {tag}] ☰ 서랍 5그룹", page.locator("#jobRail .rail-grp").count() == 5)
            page.click("#jobRail a[href='#interview']"); page.wait_for_timeout(1600)
            check(f"[live {tag}] ☰ 앵커 #interview 이동", page.evaluate("location.hash === '#interview' && !document.getElementById('jobRail').classList.contains('open')"))
            page.evaluate("window.scrollTo(0,0)")
            # cases
            page.locator("#cases").scroll_into_view_if_needed(); page.wait_for_timeout(500)
            page.click("#countryChips .fchip[data-country='KR']")
            page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 8", timeout=10000)
            page.click("#situationChips .fchip[data-situation='checklist']")
            page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 2", timeout=10000)
            page.locator("#caseList [data-toggle]").first.click()
            page.wait_for_selector("#caseList .case-detail")
            check(f"[live {tag}] 사례 필터·상세·하이코리아 링크", page.locator("#caseList .case-links a[href*='hikorea.go.kr']").count() >= 1)
            page.click("#countryChips .fchip[data-country='']"); page.click("#situationChips .fchip[data-situation='']")
            page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 27", timeout=10000)
            # reviews: PII + valid
            page.locator("#reviews").scroll_into_view_if_needed()
            page.select_option("#rvCountry", "KR"); page.fill("#rvVisa", "E-9"); page.select_option("#rvSituation", "immigration_office")
            page.fill("#rvTitle", f"라이브 점검 {tag}"); page.fill("#rvContent", "안산출입국 다녀왔습니다 연락처 010-1234-5678")
            page.check("#rvConsent"); page.click("#reviewSubmit")
            page.wait_for_selector("#reviewMsg.err", timeout=10000)
            check(f"[live {tag}] 리뷰 PII 422 차단 오류", "개인정보" in page.locator("#reviewMsg").inner_text())
            page.fill("#rvContent", f"라이브 점검 {tag}: 하이코리아 예약 후 안산출입국에서 20분 만에 외국인등록을 마쳤습니다.")
            page.fill("#rvAuthor", "QA 라이브"); page.click("#reviewSubmit")
            page.wait_for_selector("#reviewMsg.ok", timeout=10000)
            page.wait_for_function("document.querySelectorAll('#reviewList .review-item').length >= 1", timeout=10000)
            check(f"[live {tag}] 리뷰 등록·목록 표시", "안산출입국" in page.locator("#reviewList .review-item").first.inner_text())
            page.locator("#reviewList .helpful-btn").first.click()
            page.wait_for_function("() => { var b=document.querySelector('#reviewList .helpful-btn'); return b && b.disabled && b.innerText.indexOf('1') >= 0; }", timeout=10000)
            check(f"[live {tag}] 도움됐어요 +1", True)
            # companies
            page.locator("#companies").scroll_into_view_if_needed()
            page.fill("#compSearch", "cosmetics"); page.select_option("#compCountry", "KR"); page.click("#compSearchBtn")
            page.wait_for_function("document.querySelectorAll('#companyList .company-item').length >= 1", timeout=15000)
            check(f"[live {tag}] 기업 검색·연락처 미노출", "85,008,330" in page.locator("#compPool").inner_text() and "@" not in page.locator("#companyList").inner_text())
            # youth + interview
            page.locator("#youth").scroll_into_view_if_needed(); page.wait_for_timeout(300)
            check(f"[live {tag}] 공식 채널 13개·지역 필터", page.locator("#channelList .channel-card").count() == 13 and page.locator("#youthRegionChips .fchip").count() == 8)
            page.click("#youthRegionChips .fchip[data-region='JP']")
            page.wait_for_function("document.querySelectorAll('#channelList .channel-card').length === 1", timeout=6000)
            check(f"[live {tag}] JP 필터 → HelloWork", "mhlw.go.jp" in page.locator("#channelList").inner_text())
            page.click("#youthRegionChips .fchip[data-region='']")
            page.wait_for_function("document.querySelectorAll('#channelList .channel-card').length === 13", timeout=6000)
            page.click("#youthPresets .preset[data-country='US'][data-q='technology']"); page.wait_for_timeout(1000)
            check(f"[live {tag}] 기업 프리셋(미국 tech) → 검색창 반영", page.input_value("#compCountry") == "US" and page.input_value("#compSearch") == "technology")
            page.select_option("#ivCountry", "JP"); page.select_option("#ivTrack", "it"); page.click("#ivBtn")
            page.wait_for_function("document.querySelectorAll('#ivResult .iv-q').length === 5", timeout=10000)
            check(f"[live {tag}] AI 모의면접 질문 5 + 비자 확인 포인트", page.locator("#ivResult .iv-visa").count() == 1 and page.locator("#ivResult .iv-q input[type=checkbox]").count() >= 10)
            check(f"[live {tag}] 모의면접 개인 연습·2단계 안내문", "2단계" in page.locator("#interview .iv-notice").inner_text())
            # roadmap
            check(f"[live {tag}] 2단계 잠금 카드·10단계", "2단계 오픈 예정" in page.locator("#connect").inner_text() and page.locator("#processList li").count() == 10)
            # EN
            page.select_option("#langSelect", "en")
            page.wait_for_function("document.querySelector('.hero h1').innerText.indexOf('113M+') >= 0", timeout=10000)
            page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 27", timeout=10000)
            check(f"[live {tag}] EN 전환", "113M+" in page.locator(".hero h1").inner_text())
            page.select_option("#langSelect", "ko")
            page.wait_for_function("document.querySelector('.hero h1').innerText.indexOf('1.13억') >= 0", timeout=10000)
            page.wait_for_timeout(600)
            check(f"[live {tag}] 가로 넘침 0(최종)", page.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0)
            ce = [e for e in errs if not ("status of 422" in e and "Failed to load resource" in e)]
            check(f"[live {tag}] 콘솔 오류 0", len(ce) == 0, "; ".join(ce)[:220])
            check(f"[live {tag}] 페이지 예외 0", len(perrs) == 0, "; ".join(perrs)[:200])
            fb = [f for f in failed if "job.aidodo.kr" in f or "api.aidodo.kr" in f]
            check(f"[live {tag}] 자사 실패 요청 0", len(fb) == 0, "; ".join(fb)[:200])

            # 스크린샷 (downloads 대표본)
            page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(400)
            p1 = os.path.join(SHOTS, f"live-{tag}-ko-top.png"); page.screenshot(path=p1)
            p2 = os.path.join(SHOTS, f"live-{tag}-ko-full.png"); page.screenshot(path=p2, full_page=True)
            page.locator("#youth").scroll_into_view_if_needed(); page.wait_for_timeout(400)
            p3 = os.path.join(SHOTS, f"live-{tag}-youth.png"); page.screenshot(path=p3)
            page.locator("#interview").scroll_into_view_if_needed(); page.wait_for_timeout(400)
            p4 = os.path.join(SHOTS, f"live-{tag}-interview.png"); page.screenshot(path=p4)
            page.locator("#roadmap").scroll_into_view_if_needed(); page.wait_for_timeout(400)
            p5 = os.path.join(SHOTS, f"live-{tag}-roadmap.png"); page.screenshot(path=p5)
            if tag == "desktop":
                page.evaluate("window.scrollTo(0,0)"); page.click("#railOpen"); page.wait_for_timeout(350)
                p6 = os.path.join(SHOTS, f"live-{tag}-drawer.png"); page.screenshot(path=p6)
                page.click("#jobRail .rail-x")
                page.select_option("#langSelect", "en"); page.wait_for_timeout(1200); page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(300)
                p7 = os.path.join(SHOTS, f"live-{tag}-en-top.png"); page.screenshot(path=p7)
                page.select_option("#langSelect", "ko"); page.wait_for_timeout(600)
            for f in [p for p in [p1, p2, p3, p4, p5] if os.path.exists(p)]:
                dst = os.path.join(DL, os.path.basename(f)); open(dst, "wb").write(open(f, "rb").read())
            ctx.close()
        browser.close()
    admin_cleanup()
    out = {"base": BASE, "passed": sum(1 for r in results if r["ok"]), "total": len(results), "results": results}
    with open(os.path.join(ROOT, ".qa", "qa_live_result.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"\n=== LIVE QA {out['passed']}/{out['total']} passed ===")
    if out["passed"] != out["total"]:
        for r in results:
            if not r["ok"]: print("FAILED:", r["name"], r["detail"])
        sys.exit(1)

if __name__ == "__main__":
    main()
