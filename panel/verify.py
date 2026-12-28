import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True, executable_path=os.getenv('CHROMIUM_PATH'))
    for width in (320,390,480):
        page=browser.new_page(viewport=dict(width=width,height=800))
        page.set_default_timeout(2500)
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(Path('dist/index.html').resolve().as_uri())
        def click(label):
            page.get_by_role('button',name=label,exact=True).first.click()
        def check(i):
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll("main,article,section")].every(x=>x.scrollWidth<=x.clientWidth+1)')
            if width==390:page.screenshot(path=f'view{i}.png')
        assert page.locator('input:disabled').count()==1
        page.get_by_placeholder('Alice Watson').fill('Alice Watson')
        check(0)
        click('Create New Account')
        check(1)
        q=page.get_by_placeholder('Search cards')
        q.fill('flights')
        assert page.locator('article').count()==1
        q.fill('nothing')
        click('Clear search')
        click('Play Script')
        click('Stop preview')
        click('Wallet')
        check(2)
        click('Withdraw Balance')
        click('Close')
        click('Settings')
        check(3)
        switch=page.get_by_role('switch').first
        switch.click()
        assert switch.get_attribute('aria-checked')=='false'
        click('Reset preferences')
        click('Close')
        assert switch.get_attribute('aria-checked')=='true'
        click('Sign out')
        click('Import Account')
        assert page.locator('article').count()==4 and not errors
        print(width,'OK')
        page.close()
    browser.close()
