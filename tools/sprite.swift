// Builds a pixel-art "monster" sprite GIF from a photo (person cut out with Vision),
// plus a transparent logo. Usage: swift sprite.swift <photo> <logo> <outDir>
import Foundation
import Vision
import CoreImage
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
let photoPath = args[1], logoPath = args[2], outDir = args[3]
let SPRITE_H = Int(args.count > 4 ? args[4] : "104")!
let SCALE = 3

struct Bmp { var w: Int; var h: Int; var px: [UInt8] } // RGBA, straight alpha

func loadCG(_ p: String) -> CGImage {
    let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!
    return CGImageSourceCreateImageAtIndex(src, 0, nil)!
}
func toBmp(_ img: CGImage, w: Int, h: Int) -> Bmp {
    var px = [UInt8](repeating: 0, count: w * h * 4)
    px.withUnsafeMutableBytes { p in
        let ctx = CGContext(data: p.baseAddress, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                            space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        ctx.interpolationQuality = .high
        ctx.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
    }
    for i in stride(from: 0, to: px.count, by: 4) {
        let a = Int(px[i + 3])
        if a > 0 && a < 255 { for c in 0..<3 { px[i + c] = UInt8(min(255, Int(px[i + c]) * 255 / a)) } }
    }
    return Bmp(w: w, h: h, px: px)
}
func toCG(_ b: Bmp) -> CGImage {
    var px = b.px
    for i in stride(from: 0, to: px.count, by: 4) {
        let a = Int(px[i + 3]); for c in 0..<3 { px[i + c] = UInt8(Int(px[i + c]) * a / 255) }
    }
    let data = CFDataCreate(nil, px, px.count)!
    return CGImage(width: b.w, height: b.h, bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: b.w * 4,
                   space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.premultipliedLast.rawValue),
                   provider: CGDataProvider(data: data)!, decode: nil, shouldInterpolate: false, intent: .defaultIntent)!
}
func savePNG(_ img: CGImage, _ path: String) {
    let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: path) as CFURL, UTType.png.identifier as CFString, 1, nil)!
    CGImageDestinationAddImage(d, img, nil); CGImageDestinationFinalize(d)
}
func crop(_ b: Bmp, alphaMin: UInt8) -> Bmp {
    var x0 = b.w, y0 = b.h, x1 = -1, y1 = -1
    for y in 0..<b.h { for x in 0..<b.w where b.px[(y * b.w + x) * 4 + 3] >= alphaMin {
        x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y) } }
    let w = x1 - x0 + 1, h = y1 - y0 + 1
    var out = [UInt8](repeating: 0, count: w * h * 4)
    for y in 0..<h { for x in 0..<w { for c in 0..<4 { out[(y * w + x) * 4 + c] = b.px[((y + y0) * b.w + x + x0) * 4 + c] } } }
    return Bmp(w: w, h: h, px: out)
}

// ---------- 1. Cut the person out ----------
let photo = loadCG(photoPath)
let req = VNGeneratePersonSegmentationRequest()
req.qualityLevel = .accurate
req.outputPixelFormat = kCVPixelFormatType_OneComponent8
try! VNImageRequestHandler(cgImage: photo).perform([req])
let maskBuf = req.results!.first!.pixelBuffer
var maskCI = CIImage(cvPixelBuffer: maskBuf)
let sx = CGFloat(photo.width) / maskCI.extent.width, sy = CGFloat(photo.height) / maskCI.extent.height
maskCI = maskCI.transformed(by: CGAffineTransform(scaleX: sx, y: sy))
let ciPhoto = CIImage(cgImage: photo)
let blend = CIFilter(name: "CIBlendWithMask", parameters: [
    kCIInputImageKey: ciPhoto, kCIInputBackgroundImageKey: CIImage.empty(), kCIInputMaskImageKey: maskCI])!
let ctx = CIContext()
let cut = ctx.createCGImage(blend.outputImage!, from: ciPhoto.extent)!
var full = toBmp(cut, w: cut.width, h: cut.height)
full = crop(full, alphaMin: 140)
let cutImg = toCG(full)

// ---------- 2. Downscale to sprite size ----------
// "chibi" proportions: bigger head, slightly squatter body
let H0 = Double(full.h), W0 = Double(full.w)
let neckY = Int(H0 * Double(args.count > 5 ? args[5] : "0.205")!)
let HB = 1.5, BB = 0.86
var hx0 = full.w, hx1 = 0
for y in 0..<neckY { for x in 0..<full.w where full.px[(y * full.w + x) * 4 + 3] > 140 { hx0 = min(hx0, x); hx1 = max(hx1, x) } }
let hx = Double(hx0 + hx1) / 2
let s = Double(SPRITE_H) / (Double(neckY) * HB + (H0 - Double(neckY)) * BB)
let headH = Double(neckY) * s * HB, bodyH = (H0 - Double(neckY)) * s * BB
let bodyW = W0 * s
let CW = Int((W0 * s * HB).rounded(.up)) + 4, CH = Int((headH + bodyH).rounded(.up)) + 2
let off = (Double(CW) - bodyW) / 2
var canvas = [UInt8](repeating: 0, count: CW * CH * 4)
canvas.withUnsafeMutableBytes { p in
    let c = CGContext(data: p.baseAddress, width: CW, height: CH, bitsPerComponent: 8, bytesPerRow: CW * 4,
                      space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    c.interpolationQuality = .high
    let head = cutImg.cropping(to: CGRect(x: 0, y: 0, width: full.w, height: neckY + 2))!
    let body = cutImg.cropping(to: CGRect(x: 0, y: neckY, width: full.w, height: full.h - neckY))!
    c.draw(body, in: CGRect(x: off, y: 0, width: bodyW, height: bodyH))
    c.draw(head, in: CGRect(x: off + hx * s * (1 - HB), y: bodyH - 1.5, width: W0 * s * HB, height: headH + 1.5 * s * HB))
}
for i in stride(from: 0, to: canvas.count, by: 4) {
    let a = Int(canvas[i + 3]); if a > 0 && a < 255 { for c in 0..<3 { canvas[i + c] = UInt8(min(255, Int(canvas[i + c]) * 255 / a)) } }
}
var small = crop(Bmp(w: CW, h: CH, px: canvas), alphaMin: 100)
let W = small.w, H = small.h
for i in stride(from: 0, to: small.px.count, by: 4) {
    if small.px[i + 3] >= 100 {
        small.px[i + 3] = 255
        // punchier colours: contrast + saturation boost
        let r = Double(small.px[i]), g = Double(small.px[i + 1]), b = Double(small.px[i + 2])
        let l = 0.299 * r + 0.587 * g + 0.114 * b
        func adj(_ v: Double) -> UInt8 { let s = l + (v - l) * 1.35; let c = (s - 128) * 1.12 + 128; return UInt8(max(0, min(255, c))) }
        small.px[i] = adj(r); small.px[i + 1] = adj(g); small.px[i + 2] = adj(b)
    } else { small.px[i + 3] = 0 }
}
// drop lonely pixels
do {
    var copy = small.px
    for y in 0..<H { for x in 0..<W where small.px[(y * W + x) * 4 + 3] == 255 {
        var n = 0
        for (dx, dy) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
            let nx = x + dx, ny = y + dy
            if nx >= 0, ny >= 0, nx < W, ny < H, small.px[(ny * W + nx) * 4 + 3] == 255 { n += 1 }
        }
        if n <= 1 { copy[(y * W + x) * 4 + 3] = 0 }
    } }
    small.px = copy
}

// ---------- 3. Quantize (k-means) ----------
let K = 22
var pts: [(Double, Double, Double)] = []
for i in stride(from: 0, to: small.px.count, by: 4) where small.px[i + 3] == 255 {
    pts.append((Double(small.px[i]), Double(small.px[i + 1]), Double(small.px[i + 2])))
}
var cents = (0..<K).map { pts[$0 * pts.count / K] }
var assign = [Int](repeating: 0, count: pts.count)
for _ in 0..<25 {
    for (j, p) in pts.enumerated() {
        var best = 0, bd = Double.infinity
        for (k, c) in cents.enumerated() {
            let d = (p.0 - c.0) * (p.0 - c.0) * 0.3 + (p.1 - c.1) * (p.1 - c.1) * 0.59 + (p.2 - c.2) * (p.2 - c.2) * 0.11
            if d < bd { bd = d; best = k }
        }
        assign[j] = best
    }
    var sum = [(Double, Double, Double, Double)](repeating: (0, 0, 0, 0), count: K)
    for (j, p) in pts.enumerated() { let a = assign[j]; sum[a].0 += p.0; sum[a].1 += p.1; sum[a].2 += p.2; sum[a].3 += 1 }
    for k in 0..<K where sum[k].3 > 0 { cents[k] = (sum[k].0 / sum[k].3, sum[k].1 / sum[k].3, sum[k].2 / sum[k].3) }
}
// palette: 0 = transparent, 1 = outline, 2 = glint white, 3.. = colours
var palette: [(UInt8, UInt8, UInt8)] = [(0, 0, 0), (22, 14, 10), (255, 255, 255)]
palette += cents.map { (UInt8($0.0), UInt8($0.1), UInt8($0.2)) }
if args.count > 6 && args[6] == "silhouette" { // "chi è quel Pokémon?" placeholder
    for i in 2..<palette.count { palette[i] = (30, 30, 36) }
    palette[1] = (255, 157, 51)
}
// index image of the sprite
var idx = [UInt8](repeating: 0, count: W * H)
do { var j = 0
    for p in 0..<(W * H) where small.px[p * 4 + 3] == 255 { idx[p] = UInt8(3 + assign[j]); j += 1 } }

// glint: brightest gold-ish pixel in the upper body (the chain)
var glint = -1; var gBest = -1.0
for y in Int(Double(H) * 0.22)..<Int(Double(H) * 0.5) { for x in 0..<W {
    let i = idx[y * W + x]; if i < 3 { continue }
    let c = palette[Int(i)]; let r = Double(c.0), g = Double(c.1), b = Double(c.2)
    let score = (r + g) - 1.6 * b
    if r > 150 && g > 110 && score > gBest { gBest = score; glint = y * W + x }
} }

// ---------- 4. Frames: idle "breathing" + glint ----------
let PAD = 2, LIFT = 2
let FW = W + PAD * 2, FH = H + PAD * 2 + LIFT
let waist = Int(Double(H) * 0.56)
func frame(shift s: Int, sparkle: Bool) -> [UInt8] {
    var f = [UInt8](repeating: 0, count: FW * FH)
    let base = PAD + LIFT
    for y in 0..<H {
        for x in 0..<W {
            let v = idx[y * W + x]; if v == 0 { continue }
            if y < waist {
                f[(base + y - s) * FW + x + PAD] = v
                if y == waist - 1 { for k in 0..<s { f[(base + y - k) * FW + x + PAD] = v } } // stretch torso
            } else { f[(base + y) * FW + x + PAD] = v }
        }
    }
    if sparkle && glint >= 0 {
        let gy = glint / W, gx = glint % W
        let cy = base + gy - s, cx = gx + PAD
        for (dx, dy) in [(0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)] {
            let y = cy + dy, x = cx + dx
            if y >= 0, y < FH, x >= 0, x < FW, f[y * FW + x] != 0 { f[y * FW + x] = 2 }
        }
    }
    // outline
    var o = f
    for y in 0..<FH { for x in 0..<FW where f[y * FW + x] == 0 {
        for (dx, dy) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
            let nx = x + dx, ny = y + dy
            if nx >= 0, ny >= 0, nx < FW, ny < FH, f[ny * FW + nx] != 0 { o[y * FW + x] = 1; break }
        }
    } }
    return o
}
let frames = [frame(shift: 0, sparkle: false), frame(shift: 1, sparkle: false),
              frame(shift: 2, sparkle: true), frame(shift: 1, sparkle: false)]
let delays = [22, 14, 26, 14] // 1/100 s

func upscale(_ f: [UInt8]) -> [UInt8] {
    var o = [UInt8](repeating: 0, count: FW * SCALE * FH * SCALE)
    for y in 0..<(FH * SCALE) { for x in 0..<(FW * SCALE) { o[y * FW * SCALE + x] = f[(y / SCALE) * FW + x / SCALE] } }
    return o
}

// ---------- 5. GIF encoder (transparent idx 0, disposal = restore bg) ----------
func lzw(_ data: [UInt8], minCode: Int) -> [UInt8] {
    let clear = 1 << minCode, eoi = clear + 1
    var codeSize = minCode + 1, next = eoi + 1
    var table = [Int: Int]()
    var out = [UInt8](); var buf = 0, cnt = 0
    func emit(_ c: Int) { buf |= c << cnt; cnt += codeSize; while cnt >= 8 { out.append(UInt8(buf & 0xff)); buf >>= 8; cnt -= 8 } }
    emit(clear)
    var cur = Int(data[0])
    for i in 1..<data.count {
        let k = Int(data[i]); let key = cur << 8 | k
        if let c = table[key] { cur = c; continue }
        emit(cur)
        if next == 4096 {
            emit(clear); next = eoi + 1; codeSize = minCode + 1; table.removeAll()
        } else {
            if next >= (1 << codeSize) { codeSize += 1 }
            table[key] = next; next += 1
        }
        cur = k
    }
    emit(cur); emit(eoi)
    if cnt > 0 { out.append(UInt8(buf & 0xff)) }
    return out
}
func le16(_ v: Int) -> [UInt8] { [UInt8(v & 0xff), UInt8(v >> 8)] }
func writeGIF(_ path: String, frames: [[UInt8]], w: Int, h: Int, delays: [Int]) {
    var bits = 1; while (1 << bits) < palette.count { bits += 1 }
    var g = [UInt8]("GIF89a".utf8) + le16(w) + le16(h) + [UInt8(0x80 | 0x70 | (bits - 1)), 0, 0]
    for i in 0..<(1 << bits) { let c = i < palette.count ? palette[i] : (0, 0, 0); g += [c.0, c.1, c.2] }
    g += [0x21, 0xFF, 0x0B] + [UInt8]("NETSCAPE2.0".utf8) + [0x03, 0x01, 0x00, 0x00, 0x00]
    let minCode = max(2, bits)
    for (n, f) in frames.enumerated() {
        g += [0x21, 0xF9, 0x04, UInt8((2 << 2) | 1)] + le16(delays[n]) + [0, 0]
        g += [0x2C] + le16(0) + le16(0) + le16(w) + le16(h) + [0]
        g.append(UInt8(minCode))
        let d = lzw(f, minCode: minCode)
        var i = 0
        while i < d.count { let n = min(255, d.count - i); g.append(UInt8(n)); g += d[i..<(i + n)]; i += n }
        g.append(0)
    }
    g.append(0x3B)
    try! Data(g).write(to: URL(fileURLWithPath: path))
}
writeGIF(outDir + "/sprite.gif", frames: frames.map(upscale), w: FW * SCALE, h: FH * SCALE, delays: delays)

// static PNG of frame 0 (for tiles / og image)
func idxToBmp(_ f: [UInt8], _ w: Int, _ h: Int) -> Bmp {
    var px = [UInt8](repeating: 0, count: w * h * 4)
    for p in 0..<(w * h) where f[p] != 0 { let c = palette[Int(f[p])]; px[p * 4] = c.0; px[p * 4 + 1] = c.1; px[p * 4 + 2] = c.2; px[p * 4 + 3] = 255 }
    return Bmp(w: w, h: h, px: px)
}
savePNG(toCG(idxToBmp(upscale(frames[0]), FW * SCALE, FH * SCALE)), outDir + "/sprite.png")
print("sprite \(FW * SCALE)x\(FH * SCALE) (\(FW)x\(FH) px art), palette \(palette.count)")

// ---------- 6. Logo: black -> transparent, cropped ----------
let logo = loadCG(logoPath)
var lb = toBmp(logo, w: logo.width, h: logo.height)
var hist = [Int: Int]()
for i in stride(from: 0, to: lb.px.count, by: 4) {
    let r = Int(lb.px[i]), g = Int(lb.px[i + 1]), b = Int(lb.px[i + 2])
    let a = max(r, g, b)
    if r > 200 && g > 90 && g < 180 && b < 60 { hist[(r / 4) << 16 | (g / 4) << 8 | (b / 4), default: 0] += 1 }
    lb.px[i + 3] = UInt8(a)
    if a > 0 { lb.px[i] = UInt8(r * 255 / a); lb.px[i + 1] = UInt8(g * 255 / a); lb.px[i + 2] = UInt8(b * 255 / a) }
}
lb = crop(lb, alphaMin: 40)
savePNG(toCG(lb), outDir + "/logo.png")
let side = max(lb.w, lb.h)
let sq = Bmp(w: 64, h: 64, px: { () -> [UInt8] in
    // centred square favicon
    var big = Bmp(w: side, h: side, px: [UInt8](repeating: 0, count: side * side * 4))
    let ox = (side - lb.w) / 2, oy = (side - lb.h) / 2
    for y in 0..<lb.h { for x in 0..<lb.w { for c in 0..<4 { big.px[((y + oy) * side + x + ox) * 4 + c] = lb.px[(y * lb.w + x) * 4 + c] } } }
    return toBmp(toCG(big), w: 64, h: 64).px
}())
savePNG(toCG(sq), outDir + "/favicon.png")
if let top = hist.max(by: { $0.value < $1.value }) {
    let k = top.key; print(String(format: "logo orange #%02X%02X%02X", (k >> 16 & 0xff) * 4, (k >> 8 & 0xff) * 4, (k & 0xff) * 4))
}
