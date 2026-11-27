import { art } from '../data/art'

// Asli photo ho to `img` do, warna placeholder dikhega
export default function Art({ kind, img, alt = '', className = '' }) {
  if (img)
    return <img src={img} alt={alt} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
  return <div className={`absolute inset-0 ${className}`} style={{ background: art[kind] }} />
}