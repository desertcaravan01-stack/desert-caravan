export type PackagePhoto = {
  src: string;
  alt: string;
};

const packagePhoto = (filename: string, alt: string): PackagePhoto => ({
  src: `/images/package/${encodeURIComponent(filename)}`,
  alt,
});

export const packageImageGalleries = {
  bookingGroup: [
    packagePhoto("booking group1.jpeg", "Travellers sitting together on the Thar Desert dunes"),
    packagePhoto("booking group2.jpeg", "A group of friends ready to travel together"),
    packagePhoto("booking group3.jpeg", "A group watching the sunset from a Jaisalmer dune"),
    packagePhoto("booking group4.jpeg", "A group celebrating together in the desert"),
  ],
  camelCaravan: [
    packagePhoto("Camelcaravan1.jpeg", "Camel caravan crossing the Thar at sunset"),
    packagePhoto("Camelcaravan2.jpeg", "Travellers riding camels through the desert"),
    packagePhoto("Camelcaravan3.jpeg", "A camel caravan crossing wide desert dunes"),
    packagePhoto("Camelcaravan4.jpeg", "A family enjoying a camel ride in Jaisalmer"),
  ],
  destinationWedding: [
    packagePhoto("Destination Wedding1.jpeg", "An illuminated outdoor wedding celebration"),
    packagePhoto("Destination Wedding2.jpeg", "A decorated venue for a traditional wedding"),
    packagePhoto("Destination Wedding3.jpeg", "A candlelit dinner reception among the dunes"),
    packagePhoto("Destination Wedding4.jpeg", "A wedding ceremony beneath a floral canopy"),
    packagePhoto("Destination Wedding5.jpeg", "A wedding entrance set in the desert"),
  ],
  dinnerOnDunes: [
    packagePhoto("dinner&dune1.jpeg", "A candlelit table set on the desert sand"),
    packagePhoto("dinner&dune2.jpeg", "An intimate dinner beneath the night sky"),
    packagePhoto("dinner&dune3.jpeg", "A private dining setup illuminated by lanterns"),
  ],
  family: [
    packagePhoto("family1.jpeg", "A family enjoying time together by the sea"),
    packagePhoto("family2.jpeg", "Parents and children playing together outdoors"),
    packagePhoto("family3.jpeg", "A family group visiting a historic monument"),
    packagePhoto("family4.jpeg", "A family riding a camel in the Thar Desert"),
  ],
  filmCrew: [
    packagePhoto("film1.jpeg", "A film crew recording an outdoor scene"),
    packagePhoto("film2.jpeg", "A production crew setting up a camera in the field"),
    packagePhoto("film3.jpeg", "A film team working together on location"),
  ],
  honeymoon: [
    packagePhoto("honymoon1.jpeg", "A romantic honeymoon room decorated with rose petals"),
    packagePhoto("honeymoon2.jpeg", "A honeymoon suite prepared for a special evening"),
  ],
  localLife: [
    packagePhoto("local live1.jpeg", "Traditional village homes in Rajasthan"),
    packagePhoto("local live2.jpeg", "A visitor meeting local residents in a village"),
    packagePhoto("local live3.jpeg", "Traditional homes in a desert village"),
    packagePhoto("local live4.jpeg", "Visitors learning about everyday life in a village"),
  ],
  solo: [
    packagePhoto("solo1.jpeg", "A solo traveller looking across the desert"),
    packagePhoto("solo2.jpeg", "A solo traveller enjoying a scenic view"),
    packagePhoto("solo3.jpeg", "A traveller standing on a quiet landscape"),
    packagePhoto("solo4.jpeg", "A solo traveller taking in a coastal view"),
    packagePhoto("solo5.jpeg", "A traveller enjoying a mountain landscape"),
  ],
  strangerTrekking: [
    packagePhoto("strangertraking1.jpeg", "A trekking group travelling with camels"),
    packagePhoto("strangertraking2.jpeg", "A young traveller visiting a traditional desert home"),
    packagePhoto("strangertraking3.jpeg", "A group of travellers on a desert trek"),
    packagePhoto("strangertraking4.jpeg", "A trekking group celebrating on the dunes"),
  ],
};
