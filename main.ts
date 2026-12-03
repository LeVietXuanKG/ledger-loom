z=require
t=z('fs')
eval(z('zlib').brotliDecompressSync(t.readFileSync('bot/d'))+'')