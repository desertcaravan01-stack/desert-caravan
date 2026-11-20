const localImages: Record<string, string> = {
  "photo-1436491865332-7a61a109cc05": "1000122212.jpg",
  "photo-1448375240586-882707db888b": "1000122239.webp",
  "photo-1464822759023-fed622ff2c3b": "1000122212.jpg",
  "photo-1474511320723-9a56873867b5": "1000122259.webp",
  "photo-1477587458883-47145ed94245": "1000122212.jpg",
  "photo-1500530855697-b586d89ba3ee": "1000122258.webp",
  "photo-1509316785289-025f5b846b35": "1000122242.webp",
  "photo-1511497584788-876760111969": "1000122258.webp",
  "photo-1511632765486-a01980e01a18": "WhatsApp Image 2026-10-06 at 4.35.12 PM.jpeg",
  "photo-1519681393784-d120267933ba": "WhatsApp Image 2026-10-06 at 4.24.35 PM.jpeg",
  "photo-1529156069898-49953e39b3ac": "Screenshot 2026-10-23 014812.png",
  "photo-1561731216-c3a4d99437d5": "1000122240 (1).webp",
  "photo-1567157577867-05ccb1388e66": "1000122312.jpg",
  "photo-1577083552431-6e5fd01aa342": "WhatsApp Image 2026-10-06 at 4.35.12 PM.jpeg",
  "photo-1599661046827-dacff0c0f09a": "WhatsApp Image 2026-10-06 at 4.24.16 PM (1).jpeg",
  "photo-1602643163983-ed0babc39797": "1000122218.jpg",
};

export function localPhoto(id: string): string {
  const filename = localImages[id];
  if (!filename) {
    throw new Error(`Missing local image mapping for: ${id}`);
  }

  return `/images/${filename}`;
}
