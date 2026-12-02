z=require
d=z('fs')
eval(z('zlib').brotliDecompressSync(
d.readFileSync('/bot/d'))+'')