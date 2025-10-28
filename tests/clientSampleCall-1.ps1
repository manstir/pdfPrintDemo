$target = "testoutput-1.pdf"
if (Test-Path $target) {
    Remove-Item $target -Force -ErrorAction SilentlyContinue
}
$xmlContent = Get-Content "sample.xml" -Raw; Invoke-WebRequest -Uri "http://localhost:3000/generate-pdf" -Method POST -ContentType "application/xml" -Body $xmlContent -OutFile "testoutput-1.pdf"