export default function CSSCan({ flavor }: { flavor: string }) {
  return (
    <img
      src={`/cans/${flavor}.png`}
      alt={flavor}
      style={{
        mixBlendMode: 'screen',
        height: '500px',
        width: 'auto',
        objectFit: 'contain',
        filter: 'drop-shadow(0px 20px 40px rgba(0,0,0,0.3))',
        background: 'transparent',
      }}
    />
  )
}
