"""Run from the repository root with Playwright and Chromium installed.
Optional MAP_FIXTURES points to downloaded upstream GeoJSON and Leaflet assets."""
import os, threading, shutil
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%s/'%server.server_port
maps=os.environ.get('MAP_FIXTURES')
def route(r):
    if r.request.url.startswith(url): return r.continue_()
    if maps:
        path=Path(maps)/r.request.url.split('/')[-1]
        if path.suffix in ['.geojson','.js','.css'] and path.is_file():
            return r.fulfill(path=path,headers={'Access-Control-Allow-Origin':'*'})
    r.abort()
with sync_playwright() as pw:
    engine=os.environ.get('BROWSER_ENGINE','local')
    browser=pw.webkit.launch(executable_path=pw.webkit.executable_path) if engine=='webkit' else pw.chromium.launch(executable_path=shutil.which('google-chrome' if engine=='chrome' else 'chromium'))
    errors=[]
    for device in [None,'iPhone 13','Pixel 5']:
        opts=dict(pw.devices[device]) if device else {}
        opts.pop('default_browser_type',None)
        page=browser.new_page(**opts)
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.route('**/*',route)
        page.goto(url)
        page.locator('#onlineButton').click()
        assert page.evaluate('phase==="menu" && $("notice").textContent===t("unavailable")')
        modes=['world','party','full','italy','france','spain','japan','mexico','india'] if not device else ['world','italy']
        for mode in modes:
            page.evaluate("""m=>{
              if(m==='party'){setMode('party');$('names').value='Ada,Leo';start()}
              else if(['world','full'].includes(m)){ $('completeRounds').checked=m==='full';setMode('solo') }
              else { $('completeRounds').checked=false;selectCountryChallenge(m) }
            }""",mode)
            assert page.evaluate('phase==="playing" && order.length===5 && remaining>0 && remaining<=60'),mode
            page.wait_for_function('mapReady || mapFailed')
            if maps:
                assert page.evaluate('mapReady'), mode
                missing=page.evaluate("""()=>{
                  const choices=new Set(countryLayer.getLayers().map(l=>l.getTooltip().getContent()));
                  return (challenge==="world"?questionPool('country'):questionPool('region',challengeCountry))
                    .map(f=>challenge==="world"?f.origin:f.region).filter(x=>!choices.has(x));
                }""")
                assert not missing,(mode,missing)
            result=page.evaluate("""useMap=>{
              const expected=order.reduce((n,f)=>n+roundMaximum(f),0);
              for(let i=0;i<5;i++){
                for(let j=0;j<players.length;j++){
                  const f=order[round],place=challenge==='world'?f.origin:f.region;
                  setLanguage(LANGS[i]);
                  if(!!$('century')!==f.questions.century)throw Error('century');
                  for(const [k] of specs)if(!!$(k)!==f.questions[k])throw Error(k);
                  if(useMap)countryLayer.getLayers().find(l=>l.getTooltip().getContent()===place).fire('click');
                  else {$('origin').value=place;$('origin').dispatchEvent(new Event('change'))}
                  if(selectedCountry!==place)throw Error('Map '+place);
                  if($('century'))$('century').value=f.centuries[0];
                  for(const [k] of roundSpecs(f))$(k).value=Math.round(f[k]);
                  submitGuess();beginNextPlayer();
                }
                if(phase!=='results'||/NaN|undefined|null/.test($('results').textContent))throw Error('results');
                advance();
              }
              const ok=phase==='finished'&&Object.values(scores).every(n=>n===expected);
              returnToMenu();return [ok,expected]
            }""",bool(maps))
            assert result[0] and (mode!='full' or result[1]==225),result
            print(device,mode,result[1],flush=True)
        page.goto(url+'recipes/#italia--pizza-margherita')
        page.wait_for_function("document.querySelector('#dishDetail img')?.naturalWidth>0")
        assert page.locator('#dishName').inner_text()=='Pizza Margherita'
        page.locator('#servings').select_option('8')
        page.locator('#dishDetail .favorite').click()
        page.evaluate("location.hash='dishup:mv:mas-huni'")
        page.wait_for_function("document.querySelector('#dishName')?.textContent==='Mas huni'")
        page.goto(url)
        page.clock.install()
        page.evaluate('setMode("solo")')
        page.clock.run_for(61000)
        assert page.evaluate('phase==="handoff" && guesses[0].timedOut && remaining===0')
        page.close()
    assert not errors,errors[:5]
    browser.close()
server.shutdown()
