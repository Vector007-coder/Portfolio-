import { ImageResponse } from 'next/og'
import { profile } from '@/content/profile'

/*
 * The card people actually see when the link is pasted into WhatsApp, LinkedIn
 * or X. Generated at build time rather than kept as a static asset, so it
 * cannot drift out of step with the name and headline it quotes.
 *
 * Built with system fonts: satori needs real font data for a custom face, and
 * shipping two variable fonts into the image pipeline to gain a slightly
 * tighter headline is not worth the build weight or the failure mode.
 */
export const alt = `${profile.name} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#101010',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <span style={{ color: '#f4f4f2', fontSize: 30, fontWeight: 700 }}>{profile.name}</span>
          <span style={{ color: '#2033e0', fontSize: 30, fontWeight: 700 }}>.</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              color: '#f4f4f2',
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -2.5,
              maxWidth: 940,
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 46, height: 3, backgroundColor: '#2033e0' }} />
          <span style={{ color: '#9e9fa6', fontSize: 25, letterSpacing: 3 }}>
            {profile.role.toUpperCase()}
          </span>
        </div>
      </div>
    ),
    size,
  )
}
