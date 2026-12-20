#!/usr/bin/env python3
"""job.aidodo.kr 로컬 QA — 1440×900 / 390×844, KO/EN(+VI/JA/ZH), 사례·리뷰·PII 차단·기업 검색·서랍·로드맵·가로 넘침 0."""
import json, os, sys, subprocess, time, urllib.request
from playwright.sync_api import sync_playwright

ROOT = "/workspace/work/job-aidodo"
SHOTS = os.path.join(ROOT, ".qa", "shots")
os.makedirs(SHOTS, exist_ok=True)
PORT = 8899
BASE = f"http://127.0.0.1:{PORT}"
API_Q = f"?api=http://127.0.0.1:{PORT}"

results = []
def check(name, ok, detail=""):
    results.append({"name": name, "ok": bool(ok), "detail": str(detail)[:300]})
    print(("PASS " if ok else "FAIL ") + name + (" — " + str(detail)[:160] if detail else ""))

def cleanup_test_rows():
    key = os.environ.get("PLATFORM_ADMIN_KEY", "")
    if not key: return
    req = urllib.request.Request("https://api.aidodo.kr/v1/job/admin/test", method="DELETE", headers={"x-admin-key": key})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            print("cleanup:", r.status, r.read().decode()[:120])
    except Exception as e:
        print("cleanup failed:", e)

def main():
    cleanup_test_rows()
    srv = subprocess.Popen(["/workspace/node22/bin/node", os.path.join(ROOT, ".qa", "proxy.mjs"), str(PORT)],
                           stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    time.sleep(1.2)
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path="/workspace/tools/chrome-headless-shell-linux64/chrome-headless-shell", headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
            for (vw, vh, tag) in [(1440, 900, "desktop"), (390, 844, "mobile")]:
                ctx = browser.new_context(viewport={"width": vw, "height": vh}, locale="ko-KR")
                ctx.add_init_script(f"window.AIDODO_API_BASE='http://127.0.0.1:{PORT}';")
                page = ctx.new_page()
                console_errors, page_errors, failed = [], [], []
                page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                page.on("pageerror", lambda e: page_errors.append(str(e)))
                page.on("requestfailed", lambda r: failed.append(r.url + " " + str(r.failure)))

                def add_test_header(route):
                    h = dict(route.request.headers)
                    h["x-job-test"] = "1"
                    route.continue_(headers=h)
                page.route("**/v1/job/reviews", lambda route: add_test_header(route) if route.request.method == "POST" else route.continue_())

                page.goto(f"{BASE}/{API_Q}&lang=ko", wait_until="domcontentloaded")
                page.wait_for_selector("#caseList .case-card", timeout=15000)
                page.wait_for_function("document.querySelectorAll('#stageCards .stage-card').length === 3", timeout=15000)
                page.wait_for_timeout(600)

                # 1) 사례 목록
                n_all = page.locator("#caseList .case-card").count()
                check(f"[{tag}] 사례 25건 로드", n_all == 25, f"cards={n_all}")
                check(f"[{tag}] 국가 칩 7개(전체+6)", page.locator("#countryChips .fchip").count() == 7, page.locator("#countryChips .fchip").count())
                check(f"[{tag}] 상황 칩 6개(전체+5)", page.locator("#situationChips .fchip").count() == 6, page.locator("#situationChips .fchip").count())

                # 2) 가로 넘침 0
                ov = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f"[{tag}] 가로 넘침 0 (초기)", ov <= 0, f"overflow={ov}")

                # 3) ☰ 서랍 (데스크톱 포함)
                check(f"[{tag}] ☰ 버튼 보임", page.locator("#railOpen").is_visible())
                page.click("#railOpen")
                page.wait_for_timeout(250)
                opened = page.evaluate("document.getElementById('jobRail').classList.contains('open') && document.getElementById('jobRail').getBoundingClientRect().right > 100")
                check(f"[{tag}] ☰ 서랍 열림", opened)
                check(f"[{tag}] 서랍에 KAMF·Pay·Pro·Trade 링크", page.locator("#jobRail a[href*='kamf.aidodo.kr']").count() >= 1 and page.locator("#jobRail a[href*='pay.aidodo.kr']").count() >= 1 and page.locator("#jobRail a[href*='pro.aidodo.kr']").count() >= 1 and page.locator("#jobRail a[href*='trade.aidodo.kr']").count() >= 1)
                page.click("#jobRail .rail-x")
                page.wait_for_timeout(200)
                check(f"[{tag}] 서랍 닫힘", page.evaluate("!document.getElementById('jobRail').classList.contains('open')"))

                # 4) 국가 필터 KR → 8건
                page.click("#countryChips .fchip[data-country='KR']")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 8", timeout=10000)
                check(f"[{tag}] 국가 필터 KR = 8건", True)
                # 5) 상황 필터 checklist → 안산 체크리스트
                page.click("#situationChips .fchip[data-situation='checklist']")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 2", timeout=10000)
                title = page.locator("#caseList .case-title").first.inner_text()
                check(f"[{tag}] 상황 필터 checklist → 안산 체크리스트", "안산" in title, title)
                # 6) 자세히 보기 → 공식 링크
                page.locator("#caseList [data-toggle]").first.click()
                page.wait_for_selector("#caseList .case-detail")
                has_hikorea = page.locator("#caseList .case-links a[href*='hikorea.go.kr']").count() >= 1
                has_checked = page.locator("#caseList .case-checked").first.inner_text()
                check(f"[{tag}] 상세 펼침 + 하이코리아 공식 링크 + 기준일", has_hikorea and "2026-12-20" in has_checked, has_checked)
                # 7) 필터 초기화 + 검색(ESTA)
                page.click("#countryChips .fchip[data-country='']")
                page.click("#situationChips .fchip[data-situation='']")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 25", timeout=10000)
                page.fill("#caseSearch", "ESTA")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length >= 1 && document.querySelectorAll('#caseList .case-card').length < 25", timeout=10000)
                t2 = page.locator("#caseList .case-card").first.inner_text()
                check(f"[{tag}] 사례 검색 ESTA", "ESTA" in t2, t2[:60].replace("\n", " "))
                page.fill("#caseSearch", "")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 25", timeout=10000)

                # 8) 빠른 칩 (안산)
                page.click("#quickChips .chip[data-quick='KR|안산']")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length >= 1 && document.querySelectorAll('#caseList .case-card').length < 8", timeout=10000)
                check(f"[{tag}] 빠른 칩 안산 → 안산 사례", "안산" in page.locator("#caseList").inner_text())
                page.click("#countryChips .fchip[data-country='']")
                page.fill("#caseSearch", "")
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 25", timeout=10000)

                # 9) 로드맵·잠금
                check(f"[{tag}] 로드맵 3단계 카드", page.locator("#stageCards .stage-card").count() == 3)
                check(f"[{tag}] 2단계 잠금 카드 문구", "2단계 오픈 예정" in page.locator("#connect").inner_text())
                check(f"[{tag}] 10단계 프로세스", page.locator("#processList li").count() == 10)
                check(f"[{tag}] 연결 신청 폼 없음(1단계 잠금)", page.locator("#connectForm").count() == 0)
                check(f"[{tag}] 5대 원칙 카드", page.locator("#principleList .info").count() == 5)

                # 10) 리뷰 — PII 차단
                page.select_option("#rvCountry", "KR")
                page.fill("#rvVisa", "E-9")
                page.select_option("#rvSituation", "immigration_office")
                page.fill("#rvTitle", f"{tag} 현장 점검 리뷰")
                page.fill("#rvContent", "안산출입국 예약 후 방문했습니다. 연락처 010-1234-5678 여권 M12345678")
                page.check("#rvConsent")
                page.click("#reviewSubmit")
                page.wait_for_selector("#reviewMsg.err", timeout=10000)
                err = page.locator("#reviewMsg").inner_text()
                check(f"[{tag}] 리뷰 PII 자동 차단 오류 표시", "개인정보" in err and "저장할 수 없습니다" in err, err[:90])
                check(f"[{tag}] PII 원문 응답 미노출", "1234-5678" not in err and "M12345678" not in err)

                # 11) 정상 리뷰 등록
                page.fill("#rvContent", f"{tag} 점검: 하이코리아에서 비회원 예약 후 안산출입국 다녀왔습니다. 20분 만에 끝났어요.")
                page.fill("#rvAuthor", "QA 점검")
                page.click("#reviewSubmit")
                page.wait_for_selector("#reviewMsg.ok", timeout=10000)
                page.wait_for_function("document.querySelectorAll('#reviewList .review-item').length >= 1", timeout=10000)
                rv_txt = page.locator("#reviewList .review-item").first.inner_text()
                check(f"[{tag}] 리뷰 등록·목록 표시", "안산출입국" in rv_txt and "QA 점검" in rv_txt, rv_txt[:80].replace("\n", " "))

                # 12) 도움됐어요
                page.locator("#reviewList .helpful-btn").first.click()
                page.wait_for_function("() => { var b=document.querySelector('#reviewList .helpful-btn'); return b && b.disabled && b.innerText.indexOf('1') >= 0; }", timeout=10000)
                check(f"[{tag}] 도움됐어요 +1", True)

                # 13) 기업 검색 (조회만)
                page.fill("#compSearch", "cosmetics")
                page.select_option("#compCountry", "KR")
                page.click("#compSearchBtn")
                page.wait_for_function("document.querySelectorAll('#companyList .company-item').length >= 1", timeout=15000)
                ci = page.locator("#companyList .company-item").first.inner_text()
                pool_line = page.locator("#compPool").inner_text()
                check(f"[{tag}] 기업 검색 결과 + 풀 표기", len(ci) > 2 and "85,008,330" in pool_line, pool_line)

                # 14) OAuth 스트립
                strip = page.locator("#authStrip").inner_text()
                check(f"[{tag}] 통합회원 OAuth 스트립 표시", "Google OAuth" in strip and page.locator("#authLogin").is_visible())

                # 15) 언어 전환
                page.select_option("#langSelect", "en")
                page.wait_for_function("document.querySelector('.hero h1').innerText.indexOf('113M+') >= 0", timeout=10000)
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 25", timeout=10000)
                check(f"[{tag}] EN 전환 (hero + 사례 재로드)", "113M+" in page.locator(".hero h1").inner_text())
                for lang, needle in [("vi", "113"), ("ja", "1.13"), ("zh", "1.13")]:
                    page.select_option("#langSelect", lang)
                    page.wait_for_timeout(900)
                    check(f"[{tag}] {lang.upper()} 전환", page.evaluate("document.documentElement.lang") == lang and needle in page.locator(".hero h1").inner_text())
                page.select_option("#langSelect", "ko")
                page.wait_for_function("document.querySelector('.hero h1').innerText.indexOf('1.13억') >= 0", timeout=10000)
                page.wait_for_function("document.querySelectorAll('#caseList .case-card').length === 25", timeout=10000)

                # 16) 최종 가로 넘침
                ov2 = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f"[{tag}] 가로 넘침 0 (최종)", ov2 <= 0, f"overflow={ov2}")

                # PII 차단 테스트(POST /reviews → 422)는 브라우저가 리소스 오류로 기록하는 것이 정상 동작이다.
                console_errors = [e for e in console_errors if not ("status of 422" in e and "Failed to load resource" in e)]
                check(f"[{tag}] 콘솔 오류 0", len(console_errors) == 0, "; ".join(console_errors)[:240])
                check(f"[{tag}] 페이지 예외 0", len(page_errors) == 0, "; ".join(page_errors)[:200])

                # 스크린샷
                if tag == "desktop":
                    page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-ko-top.png"))
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-ko-full.png"), full_page=True)
                    page.locator("#cases").scroll_into_view_if_needed(); page.wait_for_timeout(300)
                    page.locator("#caseList .case-card").first.locator("[data-toggle]").click(); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-case-open.png"))
                    page.locator("#reviews").scroll_into_view_if_needed(); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-reviews.png"))
                    page.locator("#roadmap").scroll_into_view_if_needed(); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-roadmap.png"))
                    page.select_option("#langSelect", "en"); page.wait_for_timeout(1200)
                    page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-en-top.png"))
                    page.select_option("#langSelect", "ko"); page.wait_for_timeout(600)
                else:
                    page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-ko-top.png"))
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-ko-full.png"), full_page=True)
                    page.locator("#roadmap").scroll_into_view_if_needed(); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-roadmap.png"))
                    page.click("#railOpen"); page.wait_for_timeout(300)
                    page.screenshot(path=os.path.join(SHOTS, f"local-{tag}-drawer.png"))
                    page.click("#jobRail .rail-x")

                failed_bad = [f for f in failed if "api.aidodo.kr" in f or "127.0.0.1" in f]
                check(f"[{tag}] 실패 요청(자사) 0", len(failed_bad) == 0, "; ".join(failed_bad)[:200])
                ctx.close()
            browser.close()
    finally:
        srv.terminate()
        try: srv.wait(timeout=5)
        except Exception: srv.kill()

    out = {"base": BASE, "passed": sum(1 for r in results if r["ok"]), "total": len(results), "results": results}
    with open(os.path.join(ROOT, ".qa", "qa_result.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"\n=== QA {out['passed']}/{out['total']} passed ===")
    if out["passed"] != out["total"]:
        for r in results:
            if not r["ok"]: print("FAILED:", r["name"], r["detail"])
        sys.exit(1)

if __name__ == "__main__":
    main()
