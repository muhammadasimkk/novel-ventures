import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { heroContent, products } from '../data/siteData'

function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Packaging formats engineered for performance and presentation."
        description="From transit-ready corrugated systems to premium retail formats, our product range supports industrial durability and polished brand delivery."
        primaryLabel="Request Product Specs"
        primaryTo="/contact"
        secondaryLabel="Custom Packaging"
        secondaryTo="/custom-packaging"
        image={heroContent.image}
      />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Catalog"
            title="Packaging types for modern product operations."
            description="Each format can be adapted to dimensions, finishes, barrier requirements, packing efficiency, and fulfillment workflows."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.title} delay={index * 0.07}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

export default ProductsPage
