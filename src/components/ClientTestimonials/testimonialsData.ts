import kayinjaMfuniImage from "../../assets/testimonials/kayinja-mfuni.jpeg";

export interface Testimonial {
  id: string;
  quote: string[];
  author: {
    name: string;
    role: string;
    organization: string;
  };
  image: {
    src: string;
    alt: string;
  };
}

export const testimonials: Testimonial[] = [
  {
    id: "kayinja-mfuni",
    quote: [
      "At Shona Zambia, being able to assess clients before they even walk through the door matters to how we operate. WemaWare has supported that by allowing clients to apply and upload their data remotely, so assessment can begin ahead of any in-person meeting.",
      "The pre-screening feature has been a practical filter, helping our team avoid spending time on applications that don't qualify. We're also able to track where each case sits in the process, which makes follow-up more manageable, and the platform stores our data centrally, giving us a working repository rather than scattered records.",
    ],
    author: {
      name: "Kayinja Mfuni",
      role: "CEO",
      organization: "Shona Capital Zambia Limited",
    },
    image: {
      src: kayinjaMfuniImage,
      alt: "Kayinja Mfuni, CEO of Shona Capital Zambia Limited",
    },
  },
];
