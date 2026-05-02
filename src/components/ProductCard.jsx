import { ArrowUpRight } from 'lucide-react'
import { motion as Motion } from 'framer-motion'

function ProductCard({ product }) {
  return (
    <Motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group panel overflow-hidden"
    >
      <div className="border-b border-navy/8 bg-[linear-gradient(180deg,rgba(30,144,255,0.08),rgba(255,255,255,0.3))] p-5">
        <div className="overflow-hidden rounded-2xl bg-[#edf4fb]">
          <img
            src={product.image}
            alt={product.title}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <div className="space-y-4 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">
          {product.category}
        </p>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-navy">{product.title}</h3>
          <span className="rounded-full border border-navy/8 p-2 text-navy transition group-hover:border-brand/30 group-hover:text-brand">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="text-sm leading-7 text-slate">{product.description}</p>
      </div>
    </Motion.article>
  )
}

export default ProductCard
