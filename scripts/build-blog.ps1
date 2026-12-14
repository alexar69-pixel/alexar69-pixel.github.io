$ErrorActionPreference = 'Stop'

$repo = Split-Path -Parent $PSScriptRoot
$postsJsonPath = Join-Path $repo 'blog\data\posts.json'
$postsSrcDir = Join-Path $repo 'blog\posts-src'
$postsDestDir = Join-Path $repo 'blog\posts'
$templatePath = Join-Path $repo 'blog\post.html'

if (-not (Test-Path $postsJsonPath)) {
    Write-Error "No se encuentra posts.json en $postsJsonPath"
}
if (-not (Test-Path $templatePath)) {
    Write-Error "No se encuentra la plantilla post.html en $templatePath"
}

# Leer con encoding UTF-8 explícito
$utf8 = [System.Text.Encoding]::UTF8
$posts = [System.IO.File]::ReadAllText($postsJsonPath, $utf8) | ConvertFrom-Json
$template = [System.IO.File]::ReadAllText($templatePath, $utf8)

# Crear directorio de destino si no existe
if (-not (Test-Path $postsDestDir)) {
    New-Item -ItemType Directory -Path $postsDestDir -Force
}

$fmt = New-Object System.Globalization.CultureInfo("es-ES")

foreach ($post in $posts) {
    $slug = $post.slug
    $srcFile = Join-Path $postsSrcDir "$slug.html"
    $destFile = Join-Path $postsDestDir "$slug.html"
    
    if (-not (Test-Path $srcFile)) {
        Write-Warning "No se encuentra el fragmento de contenido para $slug en $srcFile. Saltando..."
        continue
    }
    
    $contentFragment = [System.IO.File]::ReadAllText($srcFile, $utf8)
    
    # Determinar imagen Open Graph
    $imageName = "$slug.png"
    if ($slug -eq "openclaw-desarrollo-agntico-en-el-workspace-local") {
        $imageName = "openclaw-infografia.jpg"
    }
    $imageUrl = "https://alexanderarmentia.com/blog/assets/$imageName"
    
    # Formatear la fecha
    $dateObj = [DateTime]::Parse($post.date)
    $formattedDate = $dateObj.ToString("d 'de' MMMM 'de' yyyy", $fmt)
    
    # FAQ Schema opcional para artículos con Q&A rico
    $faqSchema = ""
    if ($slug -eq "el-poder-del-incident-manager-war-room-liderazgo") {
        $faqSchema = @'
        ,{
          "@type": "FAQPage",
          "@id": "https://alexanderarmentia.com/blog/posts/el-poder-del-incident-manager-war-room-liderazgo.html#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "¿Qué diferencia a un Incident Commander de un gestor de tickets ITIL ordinario?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Un gestor de tickets tradicional se limita a registrar eventos y actualizar campos. Un Incident Commander lidera activamente la resolución técnica: impone orden táctico en la War Room, aplica timeboxing a las hipótesis, protege el foco cognitivo de los ingenieros aislando el ruido directivo y toma decisiones críticas de mitigación para minimizar el MTTR."
              }
            },
            {
              "@type": "Question",
              "name": "¿Por qué el Incident Manager debe tener supremacía operativa sobre directores de área?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Durante una caída crítica P1, una War Room no puede funcionar como una asamblea parlamentaria. El Incident Manager ostenta mando único delegado por el C-Level: nadie, independientemente de su rango en el organigrama, puede ordenar cambios en producción sin su visto bueno explícito."
              }
            },
            {
              "@type": "Question",
              "name": "¿Qué exige el marco regulatorio DORA sobre la gestión de incidentes mayores en banca?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "El reglamento europeo DORA (Digital Operational Resilience Act) exige a las entidades financieras y proveedores de servicios TIC protocolos rigurosos de clasificación, reporte inmediato a autoridades supervisoras (BCE, EBA) y planes de continuidad demostrables. El Incident Manager es la figura clave que garantiza que los tiempos de mitigación y las evidencias de auditoría cumplan con los estándares regulatorios exigidos."
              }
            },
            {
              "@type": "Question",
              "name": "¿Qué es un Emergency CAB y por qué debe autorizarlo el Incident Manager?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "El Emergency Change Advisory Board es el mecanismo de aprobación ultrarrápido para cambios en caliente, despliegues de parches de seguridad o conmutaciones de tráfico durante una emergencia. En lugar de convocar comités burocráticos, el Incident Manager tiene la prerrogativa legal y corporativa de autorizar la acción en segundos."
              }
            }
          ]
        }
'@
    }

    # Generar etiquetas Open Graph, Twitter y Schema.org BlogPosting
    $escapedExcerpt = $post.excerpt -replace '"', '\"'
    $escapedTitle = $post.title -replace '"', '\"'
    $tagKeywords = ($post.tags -join ', ')
    $tagsJson = ($post.tags | ForEach-Object { "`"$_`"" }) -join ', '
    
    $ogMeta = @"
    <meta name="description" content="$($post.excerpt)" />
    <meta name="keywords" content="$tagKeywords, Alexander Armentia, SRE, Resiliencia, Incident Management, BBVA, Alta Disponibilidad" />
    <meta name="author" content="Alexander Armentia Bravo" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="https://alexanderarmentia.com/blog/posts/$slug.html" />
    <meta property="og:title" content="$($post.title) | Alexander Armentia" />
    <meta property="og:description" content="$($post.excerpt)" />
    <meta property="og:image" content="$imageUrl" />
    <meta property="og:image:width" content="1376" />
    <meta property="og:image:height" content="768" />
    <meta property="og:image:alt" content="$escapedTitle" />
    <meta property="og:url" content="https://alexanderarmentia.com/blog/posts/$slug.html" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Alexander Armentia — Resilience &amp; SRE" />
    <meta property="article:author" content="https://www.linkedin.com/in/alexander-armentia-bravo-30205515/" />
    <meta property="article:published_time" content="$($post.date)T00:00:00Z" />
    <meta property="article:modified_time" content="$($post.date)T00:00:00Z" />
    <meta property="article:section" content="Technology &amp; Resilience" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="$($post.title) | Alexander Armentia" />
    <meta name="twitter:description" content="$($post.excerpt)" />
    <meta name="twitter:image" content="$imageUrl" />
    <meta name="twitter:label1" content="Escrito por" />
    <meta name="twitter:data1" content="Alexander Armentia" />
    <meta name="twitter:label2" content="Especialidad" />
    <meta name="twitter:data2" content="Reliability &amp; Resilience Manager" />
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": "https://alexanderarmentia.com/blog/posts/$slug.html#article",
          "isPartOf": {
            "@id": "https://alexanderarmentia.com/blog/#blog"
          },
          "headline": "$escapedTitle",
          "description": "$escapedExcerpt",
          "image": {
            "@type": "ImageObject",
            "url": "$imageUrl",
            "width": 1376,
            "height": 768
          },
          "datePublished": "$($post.date)T00:00:00Z",
          "dateModified": "$($post.date)T00:00:00Z",
          "mainEntityOfPage": "https://alexanderarmentia.com/blog/posts/$slug.html",
          "keywords": [$tagsJson],
          "inLanguage": "es",
          "author": {
            "@type": "Person",
            "name": "Alexander Armentia",
            "jobTitle": "Reliability & Resilience Manager",
            "worksFor": {
              "@type": "Organization",
              "name": "BBVA",
              "url": "https://www.bbva.es"
            },
            "url": "https://alexanderarmentia.com/#alexander-armentia",
            "sameAs": [
              "https://www.linkedin.com/in/alexander-armentia-bravo-30205515/",
              "https://github.com/alexar69-pixel"
            ]
          },
          "publisher": {
            "@type": "Person",
            "name": "Alexander Armentia",
            "url": "https://alexanderarmentia.com/"
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://alexanderarmentia.com/blog/posts/$slug.html#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Inicio",
              "item": "https://alexanderarmentia.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Blog",
              "item": "https://alexanderarmentia.com/blog/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "$escapedTitle",
              "item": "https://alexanderarmentia.com/blog/posts/$slug.html"
            }
          ]
        }$faqSchema
      ]
    }
    </script>
"@
    
    # Realizar reemplazos en la plantilla
    $html = $template
    
    # 1. Título
    $html = [regex]::Replace($html, '(?i)<title>.*?</title>', "<title>$($post.title) | Blog | Alexander Armentia</title>")
    
    # 2. Inyectar metatags debajo de </head>
    $html = $html.Replace("</head>", "$ogMeta`n</head>")
    
    # 3. Terminal slug cmd
    $html = $html.Replace('<span class="term-cmd" id="terminal-post-slug">loading.md</span>', "<span class='term-cmd' id='terminal-post-slug'>$slug.md</span>")
    
    # 4. Inyectar artículo
    $articleHtml = @"
<span class="mono" style="color: var(--a); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">// Publicado el $formattedDate</span>
                    <h1 class="post-title" style="margin-top: 0.25rem; margin-bottom: 1.5rem; color: var(--t); font-weight: 800; font-size: clamp(1.8rem, 3.5vw, 2.8rem); line-height: 1.15;">$($post.title)</h1>
                    <div class="content">$contentFragment</div>
"@
    
    $targetArticle = '<article id="post" class="post">
                    <div class="mono" style="color: var(--a);">Descifrando archivo...</div>
                </article>'
                
    $replacementArticle = "<article id=`"post`" class=`"post`">$articleHtml</article>"
    
    if (-not $html.Contains($targetArticle)) {
        $targetArticleRegex = '(?s)<article id="post" class="post">.*?</article>'
        $html = [regex]::Replace($html, $targetArticleRegex, $replacementArticle)
    } else {
        $html = $html.Replace($targetArticle, $replacementArticle)
    }

    # 5. Reemplazar el panel de compartir dinámico por uno 100% estático
    $postUrlEncoded = [Uri]::EscapeDataString("https://alexanderarmentia.com/blog/posts/$slug.html")
    $postTitleString = "$($post.title) - por Alexander Armentia"
    $postTitleEncoded = [Uri]::EscapeDataString($postTitleString)
    
    $staticSharePanel = @"
                <div class="share-panel">
                    <span class="mono share-hdr">// compartir_articulo.sh</span>
                    <div class="share-btns">
                        <a id="share-linkedin" href="https://www.linkedin.com/sharing/share-offsite/?url=$postUrlEncoded" class="btn btn-ghost mag-btn" target="_blank" rel="noopener">
                            <span>LinkedIn</span>
                        </a>
                        <a id="share-twitter" href="https://twitter.com/intent/tweet?url=$postUrlEncoded&text=$postTitleEncoded" class="btn btn-ghost mag-btn" target="_blank" rel="noopener">
                            <span>Compartir en X</span>
                        </a>
                        <button id="share-copy" class="btn btn-ghost mag-btn" onclick="navigator.clipboard.writeText(window.location.href); document.getElementById('copy-btn-text').textContent='Copiar Enlace'; alert('Enlace copiado al portapapeles');">
                            <span id="copy-btn-text">Copiar Enlace</span>
                        </button>
                    </div>
                </div>
"@

    $targetSharePanelRegex = '(?s)<div class="share-panel">.*?</div>\s*</div>\s*</div>\s*</section>'
    $replacementSharePanel = "$staticSharePanel`n            </div>`n        </div>`n    </section>"
    $html = [regex]::Replace($html, $targetSharePanelRegex, $replacementSharePanel)

    # 6. Eliminar la inclusión de post.js
    $html = $html.Replace('<script src="/blog/post.js" defer></script>', '<!-- Script dinámico removido para renderizado estático nativo -->')

    # Escribir el archivo final en UTF-8 sin BOM
    [System.IO.File]::WriteAllText($destFile, $html, $utf8)
    Write-Output "Generado estatico: $destFile"
}

# Regenerar blog/rss.xml automaticamente para mantener sincronizados los extractos largos
$rssPath = Join-Path $repo 'blog\rss.xml'
$buildDate = (Get-Date).ToUniversalTime().ToString("r")

$xmlItems = ""
foreach ($p in $posts) {
  $pDate = [DateTime]::Parse($p.date).ToString("r")
  $xmlItems += "    <item>`n"
  $xmlItems += "      <title>$($p.title)</title>`n"
  $xmlItems += "      <link>https://alexanderarmentia.com/blog/posts/$($p.slug).html</link>`n"
  $xmlItems += "      <guid>https://alexanderarmentia.com/blog/posts/$($p.slug).html</guid>`n"
  $xmlItems += "      <pubDate>$pDate</pubDate>`n"
  $xmlItems += "      <description>$($p.excerpt)</description>`n"
  $xmlItems += "    </item>`n"
}

$rssContent = @"
<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Blog de Alexander Armentia</title>
    <link>https://alexanderarmentia.com/blog/</link>
    <description>Resiliencia, tecnologia y liderazgo tecnico</description>
    <language>es-es</language>
    <lastBuildDate>$buildDate</lastBuildDate>
$xmlItems  </channel>
</rss>
"@

[System.IO.File]::WriteAllText($rssPath, $rssContent, $utf8)
Write-Output "RSS Feed actualizado: $rssPath"

# Generar páginas estáticas de Series Editoriales en blog/series/
$seriesJsonPath = Join-Path $repo 'blog\data\series.json'
$seriesDir = Join-Path $repo 'blog\series'
if (Test-Path $seriesJsonPath) {
    if (-not (Test-Path $seriesDir)) {
        New-Item -ItemType Directory -Path $seriesDir -Force | Out-Null
    }
    $seriesList = Get-Content -Raw -LiteralPath $seriesJsonPath -Encoding UTF8 | ConvertFrom-Json

    function Get-PostSeriesId($p) {
        if ($p.series) { return $p.series }
        $s = $p.slug
        if ($s -match 'incident-manager|war-room') { return 'HF' }
        if ($s -match 'nginx|java4shell|microsoft-365') { return 'AF' }
        if ($s -match 'monocultura') { return 'DSR' }
        if ($s -match 'agentes-ia|ia-y-resiliencia') { return 'AO' }
        if ($s -match 'gamedays|openclaw') { return 'RL' }
        if ($s -match 'adamuz|mttr|scorecard') { return 'BR' }
        return 'ARCHIVE'
    }

    foreach ($ser in $seriesList) {
        $serSlug = $ser.slug
        $serId = $ser.id
        $serColor = $ser.color
        $serFile = Join-Path $seriesDir "$serSlug.html"
        $serPosts = @($posts | Where-Object { (Get-PostSeriesId $_) -eq $serId })

        $cardsHtml = ""
        if ($serPosts.Count -eq 0) {
            $cardsHtml = "<div class='glass-card' style='padding:2rem; border-left:3px solid $serColor;'><p style='margin:0; color:var(--tm);'>Próximamente se publicará el primer episodio de esta serie tras completar su fase de investigación y revisión editorial.</p></div>"
        } else {
            foreach ($sp in $serPosts) {
                $spDate = [DateTime]::Parse($sp.date).ToString("d 'de' MMMM 'de' yyyy", $fmt)
                $spImg = if ($sp.image) { $sp.image } else { "/blog/assets/$($sp.slug).png" }
                $epLabel = if ($sp.episode) { "$($sp.episode) · " } else { "" }
                $cardsHtml += @"
                <a class="post-thumb-card glass-card vis" href="/blog/posts/$($sp.slug).html" style="border-color: rgba(255,255,255,0.1);">
                    <div class="post-thumb-wrap"><img class="post-thumb-img" src="$spImg" alt="$($sp.title)" loading="lazy" /></div>
                    <div class="post-thumb-body">
                        <span class="mono" style="color:$serColor; font-size:0.72rem; font-weight:700;">$epLabel// $spDate</span>
                        <h3>$($sp.title)</h3>
                        <p>$($sp.excerpt)</p>
                    </div>
                </a>
"@
            }
        }

        $otherSeriesNav = ""
        foreach ($os in $seriesList) {
            $activeStyle = if ($os.id -eq $serId) { "border-color:$($os.color); color:#fff; background:rgba(255,255,255,0.06);" } else { "border-color:rgba(255,255,255,0.12); color:var(--tm);" }
            $otherSeriesNav += "<a href='/blog/series/$($os.slug).html' class='mono' style='padding:0.4rem 0.75rem; border:1px solid; border-radius:8px; font-size:0.75rem; text-decoration:none; $activeStyle'>$($os.id) · $($os.name)</a>"
        }

        $seriesHtml = @"
<!DOCTYPE html>
<html lang="es" prefix="og: https://ogp.me/ns#">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>$($ser.name) ($serId) | Reliability, Resilience &amp; AI | Alexander Armentia</title>
    <meta name="description" content="$($ser.name) — $($ser.lema) $($ser.description)" />
    <meta name="author" content="Alexander Armentia" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://alexanderarmentia.com/blog/series/$serSlug.html" />
    <meta property="og:title" content="$($ser.name) ($serId) | Alexander Armentia" />
    <meta property="og:description" content="$($ser.lema) $($ser.description)" />
    <meta property="og:image" content="https://alexanderarmentia.com$($ser.image)" />
    <meta property="og:url" content="https://alexanderarmentia.com/blog/series/$serSlug.html" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/style.css" />
    <link rel="stylesheet" href="/blog/blog.css" />
    <meta name="theme-color" content="#0d0d14" />
    <link rel="icon" type="image/png" href="/favicon.png" />
</head>
<body>
    <div class="noise-overlay"></div>
    <div class="grid-overlay"></div>
    <canvas id="bgCanvas"></canvas>
    <nav class="navbar" id="navbar">
        <div class="nav-inner">
            <a href="/" class="nav-logo" id="nav-logo"><span class="logo-bracket">[</span><span class="logo-text" data-scramble="ALEX">ALEX</span><span class="logo-bracket">]</span></a>
            <ul class="nav-links" id="nav-links">
                <li><a href="/#yo" class="nav-link"><span class="nl-num">01.</span> Yo</a></li>
                <li><a href="/#skills" class="nav-link"><span class="nl-num">02.</span> Skills</a></li>
                <li><a href="/#vida" class="nav-link"><span class="nl-num">03.</span> Historia</a></li>
                <li><a href="/#gustos" class="nav-link"><span class="nl-num">04.</span> Intereses</a></li>
                <li><a href="/blog/" class="nav-link"><span class="nl-num">05.</span> Blog</a></li>
                <li><a href="/#contacto" class="nav-link"><span class="nl-num">06.</span> Contacto</a></li>
            </ul>
            <button class="hamburger" id="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
        </div>
    </nav>
    <section class="section blog-section">
        <div class="section-inner">
            <a class="home mono" href="/blog/" style="color:$serColor; font-size:0.8rem; display:inline-block; margin-bottom:1.5rem;">&larr; [ volver_al_blog.sh ]</a>
            <div style="padding:2rem; border-radius:14px; background:rgba(15,23,42,0.75); border:1px solid rgba(255,255,255,0.1); border-left:4px solid $serColor; margin-bottom:2rem;">
                <span class="mono" style="color:$serColor; font-size:0.8rem; font-weight:700;">SERIE EDITORIAL · $serId</span>
                <h1 class="section-title" style="margin:0.35rem 0 0.5rem;">$($ser.name)</h1>
                <p style="font-size:1.15rem; color:#fff; font-weight:600; margin:0 0 0.5rem;">$($ser.lema)</p>
                <p style="color:var(--tm); margin:0; max-width:720px;">$($ser.description)</p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:2rem;">$otherSeriesNav</div>
            <div class="gustos-grid" id="post-list">$cardsHtml</div>
        </div>
    </section>
    <footer class="footer" role="contentinfo">
        <div class="footer-inner">
            <span class="mono" style="font-size:0.8rem; color:var(--td);">// alexander.armentia &middot; $($ser.name) &middot; 2026</span>
            <a href="/blog/" class="back-top mono" style="font-size:0.8rem; color:$serColor;">[blog] &rarr;</a>
        </div>
    </footer>
    <script src="/alx_v7.js" defer></script>
</body>
</html>
"@
        [System.IO.File]::WriteAllText($serFile, $seriesHtml, $utf8)
        Write-Output "Serie generada: $serFile"
    }
}

Write-Output "Compilacion de blog completada con exito"
