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
        buttons.last.click()  # Next is the last button after an answer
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
        buttons.last.click()  # Next is the last button after an answer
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
            # Confirm the in-app question dialog automatically.
            page.add_init_script("new MutationObserver(() => { const d = document.querySelector('#askDialog[open] #askOk'); if (d) d.click(); }).observe(document, {subtree: true, attributes: true, attributeFilter: ['open']});")
            page.goto(url)
            # Regression: boot must finish on a fresh public catalogue before navigation.
            expect(page.locator('#guideToggle')).to_have_text('Getting started')
            assert not errors, errors
            page.locator('#navLibrary').click()
            page.locator('#allLessons').click()
            page.locator('#navPractice').click()
            expect(page.locator('#gamePicker')).to_be_visible()
            expect(page.locator('#categories .activity-category:visible')).to_have_count(7)
            expect(page.locator('#categories [data-group=review] .category-icon')).to_have_css('background-color', 'rgb(198, 233, 232)')
            expect(page.locator('#menu button[data-mode]')).to_have_count(25)
            page.locator('#categories [data-group=review]').click()
            page.locator('#menu [data-mode=review]').click()
            expect(page.locator('#menu [data-mode=review]')).to_contain_text('Not ready')
            expect(page.locator('#eligibility')).to_contain_text('No words are due')
            expect(page.locator('#start')).to_be_hidden()
            page.locator('#categories [data-group=review]').click()
            expect(page.locator('#categories [data-group="vocab"] .category-icon')).to_have_css('background-color', 'rgb(211, 224, 250)')
            expect(page.locator('#menu')).to_be_hidden()
            page.locator('#categories [data-group=vocab]').click()
            expect(page.locator('#menu [data-mode=fa]')).to_be_visible()
            expect(page.locator('#navPractice')).to_have_css('background-color', 'rgb(217, 222, 231)')
            expect(page.locator('#categories [data-group=vocab]')).to_have_css('border-top-color', 'rgb(52, 78, 115)')
            page.locator('#menu [data-mode=fa]').click()
            expect(page.locator('#menu [data-mode=fa]')).to_have_css('background-color', 'rgb(217, 222, 231)')
            expect(page.locator('#menu [data-mode=fa]')).to_have_css('box-shadow', 'none')
            toggle_theme(page)
            expect(page.locator('body')).to_have_class('dark')
            expect(page.locator('#categories [data-group=review] .category-icon')).to_have_css('background-color', 'rgb(31, 80, 79)')
            expect(page.locator('#navPractice')).to_have_css('background-color', 'rgb(53, 77, 109)')
            expect(page.locator('#menu [data-mode=fa]')).to_have_css('background-color', 'rgb(53, 77, 109)')
            expect(page.locator('#categories [data-group=vocab]')).to_have_css('border-top-color', 'rgb(195, 215, 245)')
            toggle_theme(page)
            expect(page.locator('#menu [data-mode=memory]')).to_be_hidden()
            page.locator('#categories [data-group=memory]').click()
            expect(page.locator('#menu [data-mode=memory]')).to_be_visible()
            expect(page.locator('#menu [data-mode=fa]')).to_be_hidden()
            page.locator('#categories [data-group=memory]').click()
            expect(page.locator('#menu')).to_be_hidden()
            assert not errors, errors
            # Ready-made categories; selection is independent of disclosure.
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
            groups = {}
            for pack in sorted(MANIFEST['lessons'], key=lambda p: p['topicOrder']):
                groups.setdefault(pack['title'].split(' · ')[0], []).append(pack)
            expect(topics).to_have_count(len(groups))
            page.locator('#noLessons').click()
            selected_total = 0
            for index, (name, packs) in enumerate(groups.items()):
                topic = topics.nth(index)
                count = sum(p['count'] for p in packs)
                whole = topic.locator('.topicSelect input')
                expect(topic.locator('.topicTitle')).to_have_text('B2 · ' + name)
                expect(topic.locator('.topicChildren')).to_be_hidden()
                whole.check()
                expect(topic.locator('.topicMeta')).to_contain_text(f'{count} / {count}')
                topic.locator('.topicToggle').click()
                expect(topic.locator('.lessonRow')).to_have_count(len(packs))
                topic.locator('.lessonRow input').first.uncheck()
                assert whole.evaluate('(el) => el.indeterminate') == (len(packs) > 1)
                expect(topic.locator('.topicMeta')).to_contain_text(f"{count - packs[0]['count']} / {count}")
                topic.locator('.topicToggle').click()
                whole.check()
                selected_total += count
            expect(page.locator('#selection')).to_contain_text(str(selected_total))
            topic = topics.first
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
            page.locator('#categories [data-group=memory]').click()
            expect(page.locator('#menu [data-mode=memory]')).to_be_visible()
            expect(page.locator('#menu [data-mode=match]')).to_have_attribute('data-available','false')
            page.locator('#menu [data-mode=memory]').click()
            expect(page.locator('#start')).to_be_hidden()
            expect(page.locator('#eligibility')).to_contain_text('two distinct')
            page.locator('#categories [data-group=vocab]').click()
            expect(page.locator('#menu [data-mode=fa]')).to_be_visible()
            expect(page.locator('#menu [data-mode=fa]')).to_have_attribute('data-available','false')
            page.locator('#menu [data-mode=fa]').click()
            expect(page.locator('#start')).to_be_hidden()
            page.locator('#translationLanguage').select_option('en')
            expect(page.locator('#menu [data-mode=fa]')).to_have_attribute('data-available','true')
            page.locator('#menu [data-mode=fa]').click()
            expect(page.locator('#chosenGame')).to_contain_text('German → English')
            expect(page.locator('#start')).to_have_text('Start game (1)')
            page.locator('#start').click()
            expect(page.locator('#question')).to_have_text('die Brücke')
            page.locator('#options input').fill('bridge')
            page.locator('#options input').press('Enter')
            expect(page.locator('#feedback')).to_contain_text('Correct')
            page.locator('#stop').click()
            page.locator('#resultBack').click()
            page.locator('#categories [data-group=vocab]').click()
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
            # A separate browser profile, so the running page cannot overwrite the seeded value.
            old_profile = browser.new_context()
            old_page = old_profile.new_page()
            old_page.add_init_script("""if (!sessionStorage.seeded) { sessionStorage.seeded = 1;
                localStorage.setItem('wq_selected', JSON.stringify(['b2-freundschaft-vertrauen'])); }""")
            old_page.goto(url)
            moved = stored(old_page, 'wq_selected', '[]')
            assert moved and all(key.startswith('wq-') for key in moved), moved
            old_profile.close()
            page.evaluate("() => localStorage.clear()")
            page.goto(url + '#home')
            page.reload()
            # Search, edit, reload and restore the original; then the hardest-words list.
            page.locator('#navLibrary').click()
            page.locator('#searchTitle').click()
            page.locator('#searchInput').fill(json.loads((ROOT/'data/library'/MANIFEST['lessons'][0]['path']).read_text(encoding='utf-8'))[0]['w'])
            row = page.locator('#searchResults .word-row').first
            term = row.locator('strong').inner_text()
            row.locator('button[aria-label^=Edit]').click()
            original = page.locator('#edit_en').input_value()
            page.locator('#edit_en').fill('edited meaning')
            page.locator('#edit_note').fill('my note')
            page.locator('#editSave').click()
            page.reload()
            page.locator('#navLibrary').click()
            if not page.locator('#searchInput').is_visible():
                page.locator('#searchTitle').click()
            page.locator('#searchInput').fill(term)
            expect(page.locator('#searchResults')).to_contain_text('edited meaning')
            page.locator('#searchResults .word-row button[aria-label^=Edit]').first.click()
            page.locator('#editReset').click()
            expect(page.locator('#searchResults')).to_contain_text(original)
            page.evaluate("""() => { const w = words.find(x => x.id);
                studyReviews[studyReviewKey(w, translationLang, 'forward')] = nextStudyReview(null, 'again', Date.now());
                persistStudyReviews(); }""")
            page.locator('#navProgress').click()
            expect(page.locator('#hardList .word-row')).to_have_count(1)
            page.locator('#hardPractise').click()
            expect(page.locator('#learnPanel')).to_be_visible()
            page.locator('#studyClose').click()
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
            assert not errors, errors
            # Independent grammar practice and optional plural article: a fresh learner profile.
            grammar_page = browser.new_page(viewport={'width': 390, 'height': 844})
            grammar_errors = []
            grammar_page.on('pageerror', lambda error: grammar_errors.append(str(error)))
            grammar_page.goto(url)
            grammar_page.locator('#navLibrary').click()
            grammar_page.locator('#allLessons').click()
            grammar_page.locator('#navPractice').click()
            grammar_page.locator('#categories [data-group=grammar]').click()
            expect(grammar_page.locator('#menu [data-mode=adj]')).to_have_text('Adjective endings')
            grammar_page.locator('#menu [data-mode=adj]').click()
            expect(grammar_page.locator('#eligibility')).to_contain_text('Independent grammar examples')
            grammar_page.locator('#start').click()
            expect(grammar_page.locator('#question')).to_contain_text('___')
            grammar_page.locator('#options input').fill(grammar_page.evaluate('queue[i].adjEnding'))
            grammar_page.locator('#options input').press('Enter')
            expect(grammar_page.locator('#feedback')).to_have_attribute('data-ok', 'true')
            expect(grammar_page.locator('#feedback')).to_contain_text(grammar_page.evaluate('queue[i].adjCase'))
            expect(grammar_page.locator('#feedback')).to_contain_text(grammar_page.evaluate('queue[i].ex'))
            grammar_page.locator('#next').click()
            grammar_page.locator('#options input').fill('wrong')
            grammar_page.locator('#options input').press('Enter')
            expect(grammar_page.locator('#feedback')).to_have_attribute('data-ok', 'false')
            grammar_page.locator('#stop').click()
            grammar_page.locator('#resultRetry').click()
            grammar_page.locator('#options input').fill(grammar_page.evaluate('queue[i].adjAnswer'))
            grammar_page.locator('#options input').press('Enter')
            expect(grammar_page.locator('#feedback')).to_have_attribute('data-ok', 'true')
            grammar_page.locator('#stop').click()
            grammar_page.locator('#navPractice').click()
            grammar_page.locator('#categories [data-group=grammar]').click()
            grammar_page.locator('#menu [data-mode=plural]').click()
            grammar_page.locator('#start').click()
            grammar_page.locator('#options input').fill(grammar_page.evaluate(r"'die '+currentQuestion[1].replace(/^die\s+/i,'')"))
            grammar_page.locator('#options input').press('Enter')
            expect(grammar_page.locator('#feedback')).to_have_attribute('data-ok', 'true')
            assert not grammar_errors, grammar_errors
            grammar_page.close()
            browser.close()
            print('PASS: Chromium mobile smoke test')
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    main()
