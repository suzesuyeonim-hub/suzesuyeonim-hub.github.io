#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# 공유용 한 파일 빌드
#
#   여러 파일로 나뉜 사이트를 HTML 한 장으로 합칩니다.
#   링크로 남한테 보내거나 휴대폰으로 볼 때 씁니다.
#
#   실행:  bash build-preview.sh [출력파일]
#   기본값: _preview/index.html
#
#   사진과 영상은 이 한 장에 넣지 않습니다. Claude 공유 링크에 올릴 때
#   assets/img/ 의 파일을 페이지 옆에 같이 올려서 보이게 합니다.
#   이 파일만 따로 열면 사진이 안 보입니다. 진짜 사이트는 폴더째 배포하세요.
# ---------------------------------------------------------------------------
set -e
cd "$(dirname "$0")"

OUT="${1:-_preview/index.html}"
mkdir -p "$(dirname "$OUT")"

# 서체를 파일 안에 심습니다.
# 공유용 한 장짜리는 assets/fonts/ 를 못 불러오기 때문에 base64 로 넣어야 합니다.
# (외부 서체는 쓰지 않습니다 — 한국어 Pretendard 까지 전부 assets/fonts/ 에 있습니다.)
#
# 어떤 서체를 심을지는 style.css 의 @font-face 에서 그대로 읽어 옵니다.
# (목록을 여기에 따로 적어 두면 서체를 추가했을 때 빠뜨리게 됩니다.)
# unicode-range 같은 나머지 설정도 그대로 옮깁니다 — 빠뜨리면 한글 서체가
# 영문 자리까지 차지할 수 있습니다.
read_faces () {
  awk '
    /^@font-face\{/ { fam=""; file=""; fmt=""; wt="400"; extra=""; blk=1; next }
    blk && /font-family:/ { if (match($0, /"[^"]+"/)) fam = substr($0, RSTART+1, RLENGTH-2) }
    blk && /src:[ ]*url\(/ {
      if (match($0, /fonts\/[^"]+/)) file = substr($0, RSTART+6, RLENGTH-6)
      if (match($0, /format\("[^"]+"\)/)) fmt = substr($0, RSTART+8, RLENGTH-10)
    }
    blk && /font-weight:/ { if (match($0, /font-weight:[0-9]+/)) wt = substr($0, RSTART+12, RLENGTH-12) }
    blk && /^[ ]*(unicode-range|size-adjust|ascent-override|descent-override|line-gap-override):/ {
      line = $0; sub(/^[ ]+/, "", line); extra = extra line
    }
    blk && /^\}/ { if (fam && file) print fam "\t" wt "\t" file "\t" fmt "\t" extra; blk=0 }
  ' assets/css/style.css
}

mime_for () {
  case "$1" in
    *.otf)   echo "font/otf" ;;
    *.ttf)   echo "font/ttf" ;;
    *.woff2) echo "font/woff2" ;;
    *.woff)  echo "font/woff" ;;
    *)       echo "application/octet-stream" ;;
  esac
}

embed_all_fonts () {
  local n=0
  while IFS=$'\t' read -r fam wt file fmt extra; do
    [ -z "$fam" ] && continue
    if [ ! -f "assets/fonts/$file" ]; then
      echo "!! 서체 파일이 없습니다: assets/fonts/$file" >&2
      exit 1
    fi
    printf '@font-face{font-family:"%s";font-weight:%s;font-style:normal;font-display:swap;%ssrc:url(data:%s;base64,' \
      "$fam" "$wt" "$extra" "$(mime_for "$file")"
    base64 -w0 < "assets/fonts/$file"
    printf ') format("%s");}\n' "$fmt"
    n=$((n+1))
  done < <(read_faces)
  echo "심은 서체: $n 개" >&2
}

{
  echo '<title>Suyeon Im</title>'
  echo '<style>'
  # 파일 경로로 된 @font-face 는 한 장짜리에서 불러올 수 없으니 빼고 넣습니다
  awk '/^@font-face\{/{skip=1} skip&&/^\}/{skip=0;next} !skip' assets/css/style.css
  echo '</style>'

  # 대신 서체를 파일 안에 심어 다시 선언합니다
  echo '<style>'
  embed_all_fonts
  echo '</style>'

  echo '<main id="main"></main>'

  echo '<script>'
  cat assets/js/data.js
  echo '</script>'

  # 라우터 (앞) — main.js 가 읽을 data-page 를 주소의 # 뒤에서 정합니다
  cat <<'PRE'
<script>
function __setRoute() {
  var h = (location.hash || "").replace(/^#\/?/, "");
  var b = document.body;
  b.removeAttribute("data-slug");
  if (h.indexOf("work/") === 0) {
    b.setAttribute("data-page", "work");
    b.setAttribute("data-slug", h.slice(5));
  } else if (h === "projects" || h === "about") {
    b.setAttribute("data-page", h);
  } else {
    b.setAttribute("data-page", "home");
  }
}
__setRoute();
</script>
PRE

  echo '<script>'
  cat assets/js/main.js
  echo '</script>'

  # 라우터 (뒤) — 페이지 링크를 # 주소로 바꾸고, 이동하면 다시 그립니다
  cat <<'POST'
<script>
(function () {
  /* 사이트 안쪽 주소를 # 주소로 바꿉니다. 못 바꾸면 null. */
  function toRoute(h) {
    if (!h || /^(https?:|mailto:|tel:)/.test(h)) return null;
    if (h.indexOf("#/") === 0) return h;
    h = h.replace(/^\.\.\//, "").replace(/^\.\//, "").replace(/^\//, "");
    if (h === "" || h === "index.html") return "#/home";
    if (h === "projects.html") return "#/projects";
    if (h === "about.html") return "#/about";
    var m = h.match(/^work\/(.+)\.html$/);
    return m ? "#/work/" + m[1] : null;
  }

  function rewrite() {
    var as = document.querySelectorAll("a[href]");
    for (var i = 0; i < as.length; i++) {
      var r = toRoute(as[i].getAttribute("href"));
      if (r) as[i].setAttribute("href", r);
    }
  }

  /* 페이지를 옮기면 main.js 가 지우고 다시 그립니다.
     (타이머 · 애니메이션 · 스크롤 감지 정리도 main.js 가 맡습니다) */
  function render() {
    __setRoute();
    window.Portfolio.rerender();
    window.scrollTo(0, 0);
  }

  /* main.js 가 새로 그릴 때마다 (페이지 이동, EN · KO 바꾸기) 링크를 # 주소로 고칩니다 */
  document.addEventListener("portfolio:render", rewrite);

  /* 링크를 직접 가로챕니다.
     주소 바꾸기가 늦거나 실패해도 이동은 항상 동작합니다. */
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var r = toRoute(a.getAttribute("href"));
    if (!r) return;
    e.preventDefault();
    if (location.hash === r) render();
    else location.hash = r;
  }, true);

  /* main.js 가 화면을 다 그린 뒤에 링크를 바꿉니다 */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(rewrite, 0); });
  } else {
    setTimeout(rewrite, 0);
  }
  window.addEventListener("hashchange", render);
})();
</script>
POST
} > "$OUT"

echo "built: $OUT  ($(wc -c < "$OUT") bytes)"
