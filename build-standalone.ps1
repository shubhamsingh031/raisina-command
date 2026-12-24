$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$html = [System.IO.File]::ReadAllText((Join-Path $PWD 'index.html'), $utf8)
$css  = [System.IO.File]::ReadAllText((Join-Path $PWD 'styles.css'), $utf8)
$html = $html.Replace('<link rel="stylesheet" href="styles.css" />', "<style>`n$css`n</style>")
foreach ($scriptFile in @('app.js','expansion.js','expansion_v13.js','expansion_v14.js','expansion_v15.js','expansion_v16.js','engine_v20.js','tutorial_v21.js','realism_v22.js','content_v25.js','data/constituencies_543.js','content_v30.js','features_v35.js','features_v40.js','features_v45.js','features_v50.js','polish_v55.js','features_v60.js','features_v65.js','features_v70.js','features_v75.js','features_v80.js','features_v85.js','features_v90.js','features_v95.js','features_v100.js','features_v105.js','features_v110.js','features_v115.js','features_v120.js','features_v125.js','features_v130.js','features_v135.js','features_v140.js','features_v145.js','engine_core_v150.js','ai_pm_v160.js','ai_cabinet_v165.js','ai_geopolitics_v170.js','ai_parliament_v180.js','ai_federal_v185.js','ai_intelligence_v190.js','ai_sovereign_v200.js','ux_engine_v205.js','ai_live_ops_v210.js','ai_command_v215.js')) {
    if (Test-Path $scriptFile) {
        $code = [System.IO.File]::ReadAllText((Join-Path $PWD $scriptFile), $utf8)
        $html = $html.Replace("<script src=`"$scriptFile`"></script>", "<script>`n$code`n</script>")
    }
}
$out = Join-Path $PWD 'RAISINA_COMMAND_STANDALONE.html'
[System.IO.File]::WriteAllText($out, $html, $utf8)
Write-Host "[OK] Built single-file portable game (46 modules): $out" -ForegroundColor Green