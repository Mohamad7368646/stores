import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const instagramImages = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1562151270-c7d22ceb586a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1611042553484-d61f84d22784?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1701923180384-7b7761beaa5e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1580478491436-fd6a937acc9e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1749036838879-e8ef99b902b7?w=400&h=400&fit=crop"
];

const InstagramFeed = () => {
  return (
    <section className="py-16 bg-white" data-testid="instagram-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full mb-4">
            <Instagram size={20} />
            <span className="font-semibold">تابعينا</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="instagram-title">
            @femmeluxe على Instagram
          </h2>
          <p className="text-gray-600">شاركينا إطلالاتك وكوني جزءاً من عائلتنا</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {instagramImages.map((image, index) => (
            <a
              key={index}
              href="#"
              className="relative aspect-square group overflow-hidden rounded-xl"
              data-testid={`instagram-image-${index}`}
            >
              <img
                src={image}
                alt={`Instagram ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram className="text-white" size={32} />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-6 rounded-full text-lg" data-testid="follow-instagram-button">
            <Instagram className="ml-2" size={20} />
            تابعينا على Instagram
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;