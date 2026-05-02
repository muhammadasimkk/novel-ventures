function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="headline-lg">{title}</h2>
      {description ? <p className="mt-5 body-lg">{description}</p> : null}
    </div>
  )
}

export default SectionHeading
