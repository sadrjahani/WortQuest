"""Optional Chromium smoke test using only synthetic learner vocabulary.

Run from repository root after installing Playwright and its Chromium:
    uv run --with playwright python -m playwright install chromium
    uv run --with playwright python scripts/browser_smoke.py
Set CHROMIUM_EXECUTABLE for an existing browser.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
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
            # Three ready-made topics; selection is independent of disclosure.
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
            page.locator('#language').select_option('fa')
            expect(page.locator('#importPrompt')).to_have_attribute('dir','rtl')
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
            page.locator('#language').select_option('de')
            expect(page.locator('#importGuideTitle')).to_have_text('Eigene Wortschatzdatei erstellen')
            with page.expect_download() as prompt_download:
                page.locator('#downloadImportPrompt').click()
            assert prompt_download.value.suggested_filename == 'WortQuest-Excel-Prompt-de.txt'
            page.locator('#language').select_option('en')
            page.locator('#importGuideTitle').click()
            expect(page.locator('#importGuideBody')).to_be_hidden()
            topics = page.locator('#lessonList .lessonTopic')
            expect(topics).to_have_count(3)
            expect(topics.first.locator(".topicTitle")).to_have_text("B2 · Freundschaft & soziale Kontakte")
            expect(topics.nth(1).locator(".topicTitle")).to_have_text("B2 · Beruf & Arbeitswelt")
            expect(topics.nth(2).locator(".topicTitle")).to_have_text("B2 · An der Uni")
            topic = topics.filter(has=page.locator('.topicTitle', has_text='B2 · An der Uni'))
            expect(topic.locator('.topicTitle')).to_have_text('B2 · An der Uni')
            expect(topic.locator('.topicChildren')).to_be_hidden()
            whole = topic.locator('.topicSelect input')
            assert whole.evaluate('(el) => el.indeterminate')
            whole.click()
            expect(whole).to_be_checked()
            expect(topic.locator('.topicMeta')).to_contain_text('56 / 56')
            topic.locator('.topicToggle').click()
            expect(topic.locator('.topicChildren')).to_be_visible()
            expect(topic.locator('.lessonRow')).to_have_count(7)
            topic.locator('.lessonRow input').first.uncheck()
            assert whole.evaluate('(el) => el.indeterminate')
            expect(topic.locator('.topicMeta')).to_contain_text('48 / 56')
            expect(page.locator('#selection')).to_contain_text('48')
            topic.locator('.topicToggle').click()
            expect(topic.locator('.topicChildren')).to_be_hidden()
            whole.click()
            expect(whole).to_be_checked()
            friendship = topics.filter(has=page.locator('.topicTitle', has_text='B2 · Freundschaft & soziale Kontakte'))
            expect(friendship.locator('.topicChildren')).to_be_hidden()
            friend_select = friendship.locator('.topicSelect input')
            expect(friend_select).not_to_be_checked()
            friend_select.check()
            expect(friendship.locator('.topicMeta')).to_contain_text('189 / 189')
            friendship.locator('.topicToggle').click()
            expect(friendship.locator('.lessonRow')).to_have_count(5)
            friendship.locator('.lessonRow input').first.uncheck()
            assert friend_select.evaluate('(el) => el.indeterminate')
            expect(friendship.locator('.topicMeta')).to_contain_text('153 / 189')
            expect(topic.locator('.topicMeta')).to_contain_text('56 / 56')
            friendship.locator('.topicToggle').click()
            friend_select.check()
            expect(page.locator('#selection')).to_contain_text('245')
            work = topics.nth(1)
            work_select = work.locator('.topicSelect input')
            expect(work_select).not_to_be_checked()
            work_select.check()
            expect(work.locator('.topicMeta')).to_contain_text('209 / 209')
            work.locator('.topicToggle').click()
            expect(work.locator('.lessonRow')).to_have_count(5)
            work.locator('.lessonRow input').first.uncheck()
            assert work_select.evaluate('(el) => el.indeterminate')
            expect(work.locator('.topicMeta')).to_contain_text('159 / 209')
            expect(friendship.locator('.topicMeta')).to_contain_text('189 / 189')
            work.locator('.topicToggle').click()
            work_select.check()
            expect(page.locator('#selection')).to_contain_text('454')
            page.locator('#language').select_option('fa')
            expect(topic.locator('.topicSelect')).to_contain_text('کل مبحث')
            expect(page.locator('html')).to_have_attribute('dir','rtl')
            page.locator('#theme').click()
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
            page.evaluate("""({words,lesson})=>{
                localStorage.clear();
                localStorage.setItem('wq_words', JSON.stringify(words));
                localStorage.setItem('wq_source', JSON.stringify('personal'));
                localStorage.setItem('wq_selected', JSON.stringify([lesson]));
                localStorage.setItem('wq_guide_seen','true');
            }""", {'words': WORDS, 'lesson': LESSON})
            page.reload()
            expect(page.locator('html')).to_have_attribute('lang','en')
            expect(page.locator('#homeView')).to_be_visible()
            expect(page.locator('#setup')).to_be_hidden()
            expect(page.locator('#welcomeGuide')).to_be_hidden()
            page.locator('#homeQuick').click()
            expect(page.locator('#learnPanel')).to_be_visible()
            expect(page.locator('#learnMeta')).to_contain_text('1 / 10')
            expect(page.locator('#studyRating')).to_be_hidden()
            page.locator('#studyFlip').click()
            expect(page.locator('#studyRating')).to_be_visible()
            page.locator('#rateGood').click()
            expect(page.locator('#learnMeta')).to_contain_text('2 / 10')
            assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('wq_study_reviews_v1')||'{}')).length") == 1
            assert page.evaluate("JSON.parse(localStorage.getItem('wq_hist')||'{}')") == {}
            page.locator('#studyClose').click()
            page.locator('#navHome').click()
            page.locator('#homeChoose').click()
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
            page.locator('#language').select_option('fa')
            expect(page.locator('html')).to_have_attribute('dir','rtl')
            expect(page.locator('#studyMark')).to_have_attribute('aria-pressed','true')
            page.locator('#theme').click()
            expect(page.locator('body')).to_have_class('dark')
            page.locator('#language').select_option('en')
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
            page.locator('#language').select_option('de')
            expect(page.locator('#translationLanguage')).to_have_value('en')
            page.reload()
            expect(page.locator('#translationLanguage')).to_have_value('en')
            expect(page.locator('#studyDirection')).to_have_value('reverse')
            assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('wq_study_reviews_v1')||'{}')).length") >= 2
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
