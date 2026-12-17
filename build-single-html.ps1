$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$cdn = "https://anniewandi26-dev.github.io/solenne-yacht/"

function Get-Text([string]$rel) {
  return [System.IO.File]::ReadAllText((Join-Path $PSScriptRoot $rel))
}

function Fix-Assets([string]$s) {
  # Rewrite only relative asset paths (never double-prefix absolute CDN URLs).
  $s = [regex]::Replace($s, 'url\(\s*(?:\.\./)?images/', ("url(" + $cdn + "images/"))
  $s = [regex]::Replace($s, '(?<!https://anniewandi26-dev\.github\.io/solenne-yacht/)(?<=["''`(])(?:\.\./)?images/', ($cdn + "images/"))
  $s = [regex]::Replace($s, '(?<!https://anniewandi26-dev\.github\.io/solenne-yacht/)(?<=["''])(?:\.\./)?images/', ($cdn + "images/"))
  $s = $s.Replace('href="css/safari-gate.css', ('href="' + $cdn + "css/safari-gate.css"))
  $s = [regex]::Replace($s, '(?<!https://anniewandi26-dev\.github\.io/solenne-yacht/)css/safari-gate\.css\?v=\d+', ($cdn + "css/safari-gate.css?v=67"))
  # Collapse any accidental double CDN prefixes from older builds / partial replaces
  $double = $cdn + "https://anniewandi26-dev.github.io/solenne-yacht/"
  while ($s.Contains($double)) { $s = $s.Replace($double, $cdn) }
  while ($s.Contains($cdn + $cdn)) { $s = $s.Replace($cdn + $cdn, $cdn) }

  # Single-file: keep splash Enter inside this document
  $s = $s.Replace(
    'window.location.assign(base + "app.html#/");',
    'var splash=document.getElementById("splashStage");var appEl=document.getElementById("app");var boot=document.getElementById("boot");if(splash)splash.hidden=true;if(boot)boot.hidden=true;if(appEl)appEl.hidden=false;location.hash="#/";try{window.dispatchEvent(new Event("hashchange"));}catch(e){}'
  )
  # New-tab links should stay on this single HTML file
  $s = $s.Replace(
    'base = base.replace(/[^/]*$/, "") + "app.html";',
    '/* single-html: keep current file */'
  )
  return $s
}

$css = @(
  (Fix-Assets (Get-Text "css/styles.css")),
  (Fix-Assets (Get-Text "css/ad.css")),
  (Fix-Assets (Get-Text "css/safari-gate.css"))
) -join "`n"

$jsFiles = @(
  "d1.js","d2.js","d3.js","d4.js","d5.js","d6.js","d7.js","d8.js","d9.js","d10.js",
  "d11a.js","d11b.js","i18n.js","data.js","safari-gate.js","ad.js","app.js"
)
$jsParts = foreach ($f in $jsFiles) { Fix-Assets (Get-Text ("js/" + $f)) }
$js = $jsParts -join "`n;`n"

$posterCdn = $cdn + "images/ad/solenne-ad-poster.jpg"
$sea = $cdn + "images/ad/solenne-ad-sea.mp4"
$posterBytes = [System.IO.File]::ReadAllBytes((Join-Path $PSScriptRoot "images/ad/solenne-ad-poster.jpg"))
$posterData = "data:image/jpeg;base64," + [Convert]::ToBase64String($posterBytes)

$html = @"
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0a1e30">
<meta name="description" content="VelaMarine — private yacht charter. A week on the water.">
<title>VelaMarine</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Outfit:wght@400;500;600&family=Noto+Sans:wght@400;600&family=Noto+Sans+SC:wght@400;600&family=Noto+Sans+TC:wght@400;600&family=Noto+Sans+JP:wght@400;500&family=Noto+Sans+KR:wght@400;500&family=Noto+Naskh+Arabic:wght@500;600&family=Noto+Sans+Hebrew:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600&family=Noto+Sans+Thai:wght@400;600&family=Noto+Sans+Bengali:wght@400;600&display=swap" rel="stylesheet">
<style>
$css
#splashStage{min-height:100dvh}
#app[hidden],#splashStage[hidden],#boot[hidden]{display:none!important}
.safari-gate-media .safari-gate-still{opacity:1!important;z-index:0}
.safari-gate-media video.is-ready{z-index:1}
</style>
</head>
<body>
<div class="ad-stage" id="splashStage">
  <div class="ad-media" aria-hidden="true">
    <video id="seaVideo" class="ad-video" poster="$posterData" muted loop playsinline webkit-playsinline preload="none"></video>
    <img class="ad-poster" id="seaPoster" src="$posterData" alt="">
    <canvas class="ad-waves" id="waveCanvas"></canvas>
    <div class="ad-haze"></div>
    <div class="ad-vignette"></div>
  </div>
  <main class="ad-copy" id="copy">
    <p class="ad-brand">VelaMarine</p>
    <p class="ad-kicker" data-i18n="ad_kicker">Private charter</p>
    <h1 class="ad-title" data-i18n="ad_title">A week on the water, arranged properly.</h1>
    <p class="ad-sub" data-i18n="ad_sub">Crewed luxury yachts. You choose the coast. We arrange the rest.</p>
    <div class="ad-actions">
      <button type="button" class="ad-enter" id="enterBtn" data-i18n="ad_cta">Enter</button>
      <div class="ad-progress" id="progressWrap" hidden>
        <div class="ad-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="progressBar"><span id="progressFill"></span></div>
        <p class="ad-pct" id="progressPct" aria-live="polite">0%</p>
        <p class="ad-load-label" data-i18n="ad_loading">Opening</p>
      </div>
    </div>
  </main>
</div>
<div id="boot" class="boot" hidden><p>VelaMarine</p></div>
<div id="app" class="app" hidden></div>
<script>
window.__VELA_SINGLE_HTML__ = true;
window.__VELA_ASSET_BASE__ = "$cdn";
window.__VELA_POSTER_DATA__ = "$posterData";
</script>
<script>
$js
</script>
<script>
(function () {
  // Ensure splash video uses CDN source even if ad.js appends a relative one.
  var VIDEO_SRC = "$sea";
  var originalCreateElement = document.createElement.bind(document);
  // After ad.js boot, force video source if needed
  setTimeout(function () {
    var video = document.getElementById("seaVideo");
    if (!video) return;
    var src = video.getAttribute("src") || "";
    var source = video.querySelector("source");
    if (source && source.src && source.src.indexOf("http") !== 0 && source.src.indexOf($cdn.TrimEnd('/')) < 0) {
      source.src = VIDEO_SRC;
      try { video.load(); } catch (e) {}
    }
    if (!source && !src) {
      var s = document.createElement("source");
      s.src = VIDEO_SRC;
      s.type = "video/mp4";
      video.appendChild(s);
    }
  }, 50);

  function showApp(hash) {
    var splash = document.getElementById("splashStage");
    var app = document.getElementById("app");
    var boot = document.getElementById("boot");
    if (splash) splash.hidden = true;
    if (boot) boot.hidden = true;
    if (app) app.hidden = false;
    var next = hash || "#/";
    if (next.charAt(0) !== "#") next = "#" + next;
    if (location.hash !== next) location.hash = next;
    else {
      try { window.dispatchEvent(new Event("hashchange")); } catch (e) {}
    }
    if (typeof window.__velaRefreshSafariGate === "function") window.__velaRefreshSafariGate();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/app\.html/i.test(href)) {
      e.preventDefault();
      var parts = href.split("#");
      showApp("#" + (parts[1] || "/"));
    }
  }, true);

  // Deep link into app routes skips splash
  var h = location.hash || "";
  if (h && h !== "#" && h !== "#/" && h.indexOf("#/") === 0 && h.length > 2) {
    showApp(h);
  }
})();
</script>
</body>
</html>
"@

$outDesktop = Join-Path ([Environment]::GetFolderPath("Desktop")) "VelaMarine.html"
$outRepo = Join-Path $PSScriptRoot "VelaMarine.html"
$utf8 = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($outDesktop, $html, $utf8)
[System.IO.File]::WriteAllText($outRepo, $html, $utf8)

Write-Output ("Wrote " + $outDesktop)
Write-Output ("Wrote " + $outRepo)
Write-Output ("Bytes " + (Get-Item $outDesktop).Length)
# sanity: count CDN image refs
$n = ([regex]::Matches($html, [regex]::Escape($cdn + "images/"))).Count
Write-Output ("CDN image refs: " + $n)
