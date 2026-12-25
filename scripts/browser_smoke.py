"""Optional Chromium smoke test using only synthetic learner vocabulary.

Run from repository root after installing Playwright and its Chromium:
    uv run --with playwright python -m playwright install chromium
    uv run --with playwright python scripts/browser_smoke.py
Set CHROMIUM_EXECUTABLE for an existing browser.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
LESSON = 'Starten wir B1+ L02 · Synthetic'
EN_ONLY = 'Synthetic English vocabulary'
WORDS = [
    dict(w=f'der Test {i}', fa=f'معنی {i}', en=f'Test {i}',
         def_=f'Eine Übung {i}', ex=f'Das ist Test {i}.', l=LESSON,
         sourceType='personal')
    for i in range(1, 26)
]
for word in WORDS:
    word['def'] = word.pop('def_')
WORDS.append(dict(w='die Brücke',en='bridge',fa='',l=EN_ONLY,sourceType='personal'))

MANIFEST = json.loads((ROOT/'data/library/manifest.json').read_text(encoding='utf-8'))


def total(order, without_first=False):
    # Catalogue counts come from the manifest, so data edits do not break this test.
    packs = [pack for pack in MANIFEST['lessons'] if pack['topicOrder'] == order]
    return sum(pack['count'] for pack in packs) - (packs[0]['count'] if without_first else 0)


def open_settings(page):
    page.locator('#settings').evaluate('(el) => el.open = true')


def set_language(page, value):
    open_settings(page)
    page.locator('#language').select_option(value)
    page.locator('#settings').evaluate('(el) => el.open = false')


def toggle_theme(page):
    open_settings(page)
    page.locator('#theme').click()
    page.locator('#settings').evaluate('(el) => el.open = false')


def stored(page, key, fallback):
    return page.evaluate('([k, f]) => JSON.parse(localStorage.getItem(k) || f)', [key, fallback])


def daily_practice(page):
    # First session introduces words and checks them by choice.
    page.locator('#homeQuick').click()
    expect(page.locator('#today')).to_be_visible()
    for _ in range(80):
        buttons = page.locator('#todayCard button:enabled')
        if not buttons.count():
            break
        buttons.first.click()
    assert page.locator('#todayCard button').count() == 0
    # A later day: recall is typed, or blanked out in the example after two recalls.
    page.evaluate("""() => {
        const memory = JSON.parse(localStorage.getItem('wq_memory_v1'));
        for (const [id, r] of Object.entries(memory)) {
            r.due = Date.now() + 9 * 864e5; r.last = Date.now() - 2 * 864e5; r.state = 2;
            const [target, direction, term, context] = JSON.parse(id);
            memory[JSON.stringify([target, 'reverse', term, context])] = {...r, reps: 2, due: Date.now() - 1000};
        }
        localStorage.setItem('wq_memory_v1', JSON.stringify(memory));
    }""")
    page.reload()
    page.locator('#homeQuick').click()
    blanks = 0
    for _ in range(80):
        field = page.locator('#todayCard input:enabled')
        if field.count():
            blanks += page.locator('#todayCard .term', has_text='_____').count()
            field.fill(page.evaluate('today.queue[today.index].word.w'))
            field.press('Enter')
            page.wait_for_timeout(300)
            expect(page.locator('#todayCard')).to_contain_text('✓')
        buttons = page.locator('#todayCard button:enabled')
        if not buttons.count():
            break
        buttons.first.click()
    assert blanks > 0, 'no cloze exercise appeared'
    page.locator('#todayExit').click()


def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0),
                                 partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as playwright:
            kwargs = {'headless': True}
            if os.environ.get('CHROMIUM_EXECUTABLE'):
                kwargs['executable_path'] = os.environ['CHROMIUM_EXECUTABLE']
            browser = playwright.chromium.launch(**kwargs)
            page = browser.new_page(viewport={'width': 390, 'height': 844})
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            url = f'http://127.0.0.1:{server.server_port}/'
            page.goto(url)
            # Ten ready-made topics; selection is independent of disclosure.
            page.locator('#navLibrary').click()
            # Guide must remain optional and usable at a mobile viewport.
            expect(page.locator('#importGuideTitle')).to_have_text('Create your own vocabulary file')
            expect(page.locator('#importGuideBody')).to_be_hidden()
            page.locator('#importGuideTitle').click()
            expect(page.locator('#importGuideBody')).to_be_visible()
            assert 'Deutsch Wort | Definition | Synonym' in page.locator('#importPrompt').input_value()
            with page.expect_download() as template_download:
                page.locator('#downloadVocabularyTemplate').click()
            assert template_download.value.suggested_filename == 'WortQuest-Vocabulary-Template.xlsx'
            assert Path(template_download.value.path()).read_bytes() == (ROOT/'examples/WortQuest-Vocabulary-Template.xlsx').read_bytes()
            set_language(page, 'fa')
            expect(page.locator('#importPrompt')).to_have_attribute('dir','rtl')
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
            set_language(page, 'de')
            expect(page.locator('#importGuideTitle')).to_have_text('Eigene Wortschatzdatei erstellen')
            with page.expect_download() as prompt_download:
                page.locator('#downloadImportPrompt').click()
            assert prompt_download.value.suggested_filename == 'WortQuest-Excel-Prompt-de.txt'
            set_language(page, 'en')
            page.locator('#importGuideTitle').click()
            expect(page.locator('#importGuideBody')).to_be_hidden()
            topics = page.locator('#lessonList .lessonTopic')
            expect(topics).to_have_count(10)
            expect(topics.first.locator(".topicTitle")).to_have_text("B2 · Freundschaft & soziale Kontakte")
            expect(topics.nth(1).locator(".topicTitle")).to_have_text("B2 · Beruf & Arbeitswelt")
            expect(topics.nth(2).locator(".topicTitle")).to_have_text("B2 · Medien & Kommunikation")
            expect(topics.nth(3).locator(".topicTitle")).to_have_text("B2 · Bildung & Berufsorientierung")
            expect(topics.nth(4).locator(".topicTitle")).to_have_text("B2 · Körperbewusstsein & Wohlbefinden")
            expect(topics.nth(5).locator(".topicTitle")).to_have_text("B2 · Stadtleben & Mobilität")
            expect(topics.nth(6).locator(".topicTitle")).to_have_text("B2 · Partnerschaft & Familie")
            expect(topics.nth(7).locator(".topicTitle")).to_have_text("B2 · Ernährung & Lebensstil")
            expect(topics.nth(8).locator(".topicTitle")).to_have_text("B2 · Studium & Hochschule")
            expect(topics.nth(9).locator(".topicTitle")).to_have_text("B2 · Service & Dienstleistungen")
            topic = topics.filter(has=page.locator('.topicTitle', has_text='B2 · Studium & Hochschule'))
            expect(topic.locator('.topicTitle')).to_have_text('B2 · Studium & Hochschule')
            expect(topic.locator('.topicChildren')).to_be_hidden()
            whole = topic.locator('.topicSelect input')
            assert whole.evaluate('(el) => el.indeterminate')
            whole.click()
            expect(whole).to_be_checked()
            expect(topic.locator('.topicMeta')).to_contain_text(f'{total(9)} / {total(9)}')
            topic.locator('.topicToggle').click()
            expect(topic.locator('.topicChildren')).to_be_visible()
            expect(topic.locator('.lessonRow')).to_have_count(12)
            topic.locator('.lessonRow input').first.uncheck()
            assert whole.evaluate('(el) => el.indeterminate')
            expect(topic.locator('.topicMeta')).to_contain_text(f'{total(9, True)} / {total(9)}')
            expect(page.locator('#selection')).to_contain_text(str(total(9, True)))
            topic.locator('.topicToggle').click()
            expect(topic.locator('.topicChildren')).to_be_hidden()
            whole.click()
            expect(whole).to_be_checked()
            friendship = topics.filter(has=page.locator('.topicTitle', has_text='B2 · Freundschaft & soziale Kontakte'))
            expect(friendship.locator('.topicChildren')).to_be_hidden()
            friend_select = friendship.locator('.topicSelect input')
            expect(friend_select).not_to_be_checked()
            friend_select.check()
            expect(friendship.locator('.topicMeta')).to_contain_text(f'{total(1)} / {total(1)}')
            friendship.locator('.topicToggle').click()
            expect(friendship.locator('.lessonRow')).to_have_count(5)
            friendship.locator('.lessonRow input').first.uncheck()
            assert friend_select.evaluate('(el) => el.indeterminate')
            expect(friendship.locator('.topicMeta')).to_contain_text(f'{total(1, True)} / {total(1)}')
            expect(topic.locator('.topicMeta')).to_contain_text(f'{total(9)} / {total(9)}')
            friendship.locator('.topicToggle').click()
            friend_select.check()
            expect(page.locator('#selection')).to_contain_text(str(total(1) + total(9)))
            work = topics.nth(1)
            work_select = work.locator('.topicSelect input')
            expect(work_select).not_to_be_checked()
            work_select.check()
            expect(work.locator('.topicMeta')).to_contain_text(f'{total(2)} / {total(2)}')
            work.locator('.topicToggle').click()
            expect(work.locator('.lessonRow')).to_have_count(5)
            work.locator('.lessonRow input').first.uncheck()
            assert work_select.evaluate('(el) => el.indeterminate')
            expect(work.locator('.topicMeta')).to_contain_text(f'{total(2, True)} / {total(2)}')
            expect(friendship.locator('.topicMeta')).to_contain_text(f'{total(1)} / {total(1)}')
            work.locator('.topicToggle').click()
            work_select.check()
            expect(page.locator('#selection')).to_contain_text(str(total(1) + total(2) + total(9)))
            for index in (2, 3, 4, 5, 6, 7, 9):
                count, remaining = total(index + 1), total(index + 1, True)
                new_topic = topics.nth(index)
                new_select = new_topic.locator('.topicSelect input')
                expect(new_select).not_to_be_checked()
                new_select.check()
                expect(new_topic.locator('.topicMeta')).to_contain_text(f'{count} / {count}')
                new_topic.locator('.topicToggle').click()
                expect(new_topic.locator('.lessonRow')).to_have_count(5)
                new_topic.locator('.lessonRow input').first.uncheck()
                assert new_select.evaluate('(el) => el.indeterminate')
                expect(new_topic.locator('.topicMeta')).to_contain_text(f'{remaining} / {count}')
                new_topic.locator('.topicToggle').click()
                new_select.check()
            expect(page.locator('#selection')).to_contain_text(str(sum(p['count'] for p in MANIFEST['lessons'])))
            set_language(page, 'fa')
            expect(topic.locator('.topicSelect')).to_contain_text('کل مبحث')
            expect(page.locator('html')).to_have_attribute('dir','rtl')
            toggle_theme(page)
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
            page.evaluate("""({words,lesson})=>{
                localStorage.clear();
                localStorage.setItem('wq_words', JSON.stringify(words));
                localStorage.setItem('wq_source', JSON.stringify('personal'));
                localStorage.setItem('wq_selected', JSON.stringify([lesson]));
                localStorage.setItem('wq_guide_seen','true');
            }""", {'words': WORDS, 'lesson': LESSON})
            page.goto(url + '#home')
            page.reload()
            expect(page.locator('html')).to_have_attribute('lang','en')
            expect(page.locator('#homeView')).to_be_visible()
            expect(page.locator('#setup')).to_be_hidden()
            expect(page.locator('#welcomeGuide')).to_be_hidden()
            daily_practice(page)
            assert not errors, errors
            # Restart from clean data for the flashcard and game checks.
            page.evaluate("() => ['wq_memory_v1','wq_hist','wq_today','wq_activity'].forEach(k => localStorage.removeItem(k))")
            page.reload()
            page.locator('#navLibrary').click()
            expect(page.locator('#setup')).to_be_visible()
            expect(page.locator('#gamePicker')).to_be_hidden()
            expect(page.locator('#lessonList')).to_contain_text('B1+ · Vocabulary 1')
            page.locator('#libraryContinue').click()
            expect(page.locator('#activityChoice')).to_be_visible()
            expect(page.locator('#setup')).to_be_hidden()
            page.locator('#chooseLearn').click()
            expect(page.locator('#gamePicker')).to_be_visible()
            expect(page.locator('#practiceConfig')).to_be_hidden()
            page.locator('#translationLanguage').select_option('fa')
            page.locator('#count').select_option('5')
            expect(page.locator('#learnStart')).to_have_text('Start studying (5)')
            page.locator('#learnStart').click()
            expect(page.locator('#learnPanel')).to_be_visible()
            expect(page.locator('#mainNav')).to_be_hidden()
            expect(page.locator('#gamePicker')).to_be_hidden()
            expect(page.locator('#studyFields')).to_be_hidden()
            page.locator('#studyFlip').click()
            expect(page.locator('#studyFields')).to_be_visible()
            expect(page.locator('#studyFields')).to_contain_text('English')
            expect(page.locator('#studyFields')).to_contain_text('فارسی')
            page.locator('#studyMark').click()
            expect(page.locator('#studyMark')).to_have_attribute('aria-pressed','true')
            page.locator('#studyNext').click()
            expect(page.locator('#studyFields')).to_be_hidden()
            page.locator('#studyPrev').click()
            expect(page.locator('#studyMark')).to_have_attribute('aria-pressed','true')
            set_language(page, 'fa')
            expect(page.locator('html')).to_have_attribute('dir','rtl')
            expect(page.locator('#studyMark')).to_have_attribute('aria-pressed','true')
            toggle_theme(page)
            expect(page.locator('body')).to_have_class('dark')
            set_language(page, 'en')
            for _ in range(5):
                page.locator('#studyNext').click()
            expect(page.locator('#studyDone')).to_be_visible()
            expect(page.locator('#learnPanel')).to_be_hidden()
            expect(page.locator('#mainNav')).to_be_visible()
            page.locator('#studyRetry').click()
            expect(page.locator('#learnMeta')).to_contain_text('1 / 1')
            assert page.evaluate("JSON.parse(localStorage.getItem('wq_hist')||'{}')") == {}
            assert page.evaluate("JSON.parse(localStorage.getItem('wq_journal_v1')||'[]')") == []
            page.locator('#studyClose').click()
            expect(page.locator('#studyDone')).to_be_visible()
            page.locator('#studyToPractice').click()
            expect(page.locator('#learnLaunch')).to_be_hidden()
            expect(page.locator('#practiceConfig')).to_be_visible()
            page.locator('#count').select_option('100')
            page.locator('#categories [data-group=memory]').click()
            page.locator('#menu [data-mode=memory]').click()
            expect(page.locator('#start')).to_have_text('Start game (8)')
            page.locator('#start').click()
            expect(page.locator('#game')).to_be_visible()
            expect(page.locator('#mainNav')).to_be_hidden()
            expect(page.locator('.pair-grid button')).to_have_count(16)
            # Browser Back should not silently abandon a session if canceled.
            page.once('dialog',lambda dialog:dialog.dismiss())
            page.go_back()
            expect(page.locator('#game')).to_be_visible()
            page.locator('#stop').click()
            expect(page.locator('#resultsView')).to_be_visible()
            expect(page.locator('#game')).to_be_hidden()
            page.locator('#resultBack').click()
            page.locator('#categories [data-group=vocab]').click()
            page.locator('#menu [data-mode=fa]').click()
            expect(page.locator('#start')).to_have_text('Start game (25)')
            page.locator('#start').click()
            page.locator('#options .option').first.click()
            assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('wq_hist')||'{}')).length") == 1
            page.locator('#stop').click()
            expect(page.locator('#resultsView')).to_be_visible()
            page.locator('#resultToggle').click()
            expect(page.locator('#resultList .review-card')).to_have_count(1)
            page.locator('#resultBack').click()
            expect(page.locator('#count')).to_have_value('100')
            page.locator('#navProgress').click()
            expect(page.locator('#progressView')).to_be_visible()
            expect(page.locator('#gamePicker')).to_be_hidden()
            page.locator('#navLibrary').click()
            expect(page.locator('#lessonList')).to_contain_text('B1+ · Vocabulary 1')
            page.locator('#noLessons').click()
            expect(page.locator('#libraryContinue')).to_be_disabled()
            page.reload()
            expect(page.locator('#libraryContinue')).to_be_disabled()
            page.locator('#navLearn').click()
            expect(page.locator('#setup')).to_be_visible()
            page.locator('#allLessons').click()
            page.locator('#libraryContinue').click()
            expect(page.locator('#gamePicker')).to_be_visible()
            expect(page.locator('#learnLaunch')).to_be_visible()
            expect(page.locator('#count')).to_have_value('100')
            assert page.evaluate("JSON.parse(localStorage.getItem('wq_words')).every(w=>w.sourceType!=='library')")
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
            # A reload/deep link never tries to restore an in-memory game.
            page.goto(url+'#game')
            page.reload()
            expect(page.locator('#game')).to_be_hidden()
            expect(page.locator('#gamePicker')).to_be_visible()
            expect(page.locator('#practiceConfig')).to_be_visible()
            # Select an English-only lesson and verify both directions and no Persian dependency.
            page.locator('#navLibrary').click()
            page.locator('#noLessons').click()
            page.locator('#lessonList .lessonRow').filter(has_text='Vocabulary 2').locator('input').check()
            page.locator('#libraryContinue').click()
            page.locator('#choosePractice').click()
            page.locator('#translationLanguage').select_option('fa')
            if not page.locator('#menu [data-mode=fa]').is_visible():
                page.locator('#categories [data-group=vocab]').click()
            page.locator('#menu [data-mode=fa]').click()
            expect(page.locator('#start')).to_be_disabled()
            page.locator('#translationLanguage').select_option('en')
            expect(page.locator('#chosenGame')).to_contain_text('German → English')
            expect(page.locator('#start')).to_have_text('Start game (1)')
            page.locator('#start').click()
            expect(page.locator('#question')).to_have_text('die Brücke')
            page.locator('#options input').fill('bridge')
            page.locator('#options input').press('Enter')
            expect(page.locator('#feedback')).to_contain_text('Correct')
            page.locator('#stop').click()
            page.locator('#resultBack').click()
            page.locator('#menu [data-mode=de]').click()
            expect(page.locator('#chosenGame')).to_contain_text('English → German')
            page.locator('#start').click()
            expect(page.locator('#question')).to_have_text('bridge')
            page.locator('#options input').fill('die Brücke')
            page.locator('#options input').press('Enter')
            page.locator('#stop').click()
            page.locator('#navLearn').click()
            page.locator('#learnStart').click()
            page.locator('#studyFlip').click()
            expect(page.locator('#studyFields')).to_contain_text('bridge')
            expect(page.locator('#studyFields')).not_to_contain_text('فارسی')
            page.locator('#studyClose').click()
            page.locator('#studyResultBack').click()
            page.locator('#studyDirection').select_option('reverse')
            page.locator('#learnStart').click()
            expect(page.locator('#studyTerm')).to_have_text('bridge')
            expect(page.locator('#studySpeak')).to_be_hidden()
            page.locator('#studyFlip').click()
            expect(page.locator('#studyFields')).to_contain_text('die Brücke')
            expect(page.locator('#studySpeak')).to_be_visible()
            page.locator('#rateHard').click()
            expect(page.locator('#studyDone')).to_be_visible()
            expect(page.locator('#studyRetry')).to_be_visible()
            page.locator('#studyResultBack').click()
            set_language(page, 'de')
            expect(page.locator('#translationLanguage')).to_have_value('en')
            page.reload()
            expect(page.locator('#translationLanguage')).to_have_value('en')
            expect(page.locator('#studyDirection')).to_have_value('reverse')
            assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('wq_memory_v1')||'{}')).length") >= 2
            # Data-only import: no history replacement, reserved demo IDs untouched.
            page.locator('#navLibrary').click()
            previous_hist = page.evaluate("localStorage.getItem('wq_hist')")
            payload = '{"format":"wortquest-private-library-v1","labels":{"synthetic-private":"B2 · Synthetic private set"},"words":[{"w":"die Probe","l":"synthetic-private","en":"sample"}]}'
            page.once('dialog', lambda dialog: dialog.accept())
            page.locator('#file').set_input_files({'name':'test.private-library.json','mimeType':'application/json','buffer':payload.encode()})
            expect(page.locator('#lessonList')).to_contain_text('B2 · Synthetic private set')
            assert page.evaluate("localStorage.getItem('wq_hist')") == previous_hist
            page.reload()
            expect(page.locator('#lessonList')).to_contain_text('B2 · Synthetic private set')
            assert not errors, errors
            browser.close()
            print('PASS: Chromium mobile smoke test')
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    main()
