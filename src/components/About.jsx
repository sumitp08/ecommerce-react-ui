import ProductCard from "./shared/ProductCard";

const products = [
    {
        image: "https://embarkx.com/sample/placeholder.png",
        productName: "iPhone 13 Pro Max",
        description:
            "The iPhone 13 Pro Max offers exceptional performance with its A15 Bionic chip, stunning Super Retina XDR display, and advanced camera features.",
        specialPrice: 720,
        price: 780,
    },
    {
        image: "https://embarkx.com/sample/placeholder.png",
        productName: "Samsung Galaxy S21",
        description:
            "Experience the brilliance of the Samsung Galaxy S21 with its vibrant AMOLED display, powerful camera, and sleek design.",
        specialPrice: 699,
        price: 799,
    },
    {
        image: "https://embarkx.com/sample/placeholder.png",
        productName: "Google Pixel 6",
        description:
            "The Google Pixel 6 boasts cutting-edge AI features, exceptional photo quality, and a stunning display.",
        price: 599,
        specialPrice: 400,
    },
];

const About = () => {
    return (
        <div className="max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 py-12 space-y-16">
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-12 shadow-card">
                <div className="space-y-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 rounded-full">
                        About E-Shop
                    </span>
                    <h1 className="font-montserrat text-3xl sm:text-4xl font-bold text-slate-900">
                        Modern shopping, built for speed &amp; trust.
                    </h1>
                    <p className="text-slate-600 leading-relaxed">
                        We are dedicated to delivering quality products with a seamless checkout experience, transparent pricing, and fast support. Every order is backed by secure Stripe payments.
                    </p>
                </div>

                <div>
                    <img
                        src="https://embarkx.com/sample/placeholder.png"
                        alt="About Us"
                        className="w-full h-72 object-cover rounded-2xl shadow-md"
                    />
                </div>
            </section>

            <section className="space-y-8">
                <div className="text-center">
                    <h2 className="font-montserrat text-2xl sm:text-3xl font-bold text-slate-900">
                        Featured Highlights
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                        A quick look at some of our most popular picks.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product, index) => (
                        <ProductCard
                            key={index}
                            image={product.image}
                            productName={product.productName}
                            description={product.description}
                            specialPrice={product.specialPrice}
                            price={product.price}
                            about
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;