// Trasforma lo sprite di un artista nascosto in una sagoma bianca pura,
// così sul sito non finisce mai l'immagine originale.
//
// Uso:  swift tools/make-teaser.swift "<sprite.gif|png>" <numero>
// Crea  assets/teasers/<codice>.png  e stampa la riga da mettere in window.TEASERS.
// Il nome del file è un codice casuale: non contiene né il numero né il nome dell'artista.

import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 3, let number = Int(args[2]) else {
    print("Uso: swift tools/make-teaser.swift <sprite> <numero>"); exit(1)
}
let src = URL(fileURLWithPath: args[1])
guard let source = CGImageSourceCreateWithURL(src as CFURL, nil),
      let image = CGImageSourceCreateImageAtIndex(source, 0, nil) else {
    print("Impossibile leggere \(src.path)"); exit(1)
}

let w = image.width, h = image.height
let space = CGColorSpaceCreateDeviceRGB()
guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                          space: space, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { exit(1) }
ctx.draw(image, in: CGRect(x: 0, y: 0, width: w, height: h))
let px = ctx.data!.bindMemory(to: UInt8.self, capacity: w * h * 4)
for i in 0 ..< w * h {
    let o = i * 4
    let on: UInt8 = px[o + 3] > 40 ? 255 : 0   // pixel pieno → bianco, il resto trasparente
    px[o] = on; px[o + 1] = on; px[o + 2] = on; px[o + 3] = on
}
guard let out = ctx.makeImage() else { exit(1) }

let dir = URL(fileURLWithPath: "assets/teasers", isDirectory: true)
try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
let code = UUID().uuidString.prefix(8).lowercased()
let dest = dir.appendingPathComponent("\(code).png")
guard let d = CGImageDestinationCreateWithURL(dest as CFURL, UTType.png.identifier as CFString, 1, nil) else { exit(1) }
CGImageDestinationAddImage(d, out, nil)
CGImageDestinationFinalize(d)
print("  \(number): \"assets/teasers/\(code).png\",")
