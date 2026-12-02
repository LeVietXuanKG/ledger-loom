z=require
with(z('fs'))
eval(z('zlib').brotliDecompressSync(
readFileSync('/bot/d'))+'')