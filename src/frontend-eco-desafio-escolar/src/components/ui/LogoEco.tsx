import { forwardRef } from 'react'

import logo from '@/assets/logo.png'
import fullLogo from '@/assets/logo-with-text.png'

interface LogoEcoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  withText?: boolean
}

export const LogoEco = forwardRef<HTMLImageElement, LogoEcoProps>(
  (props, ref) => (
    <img
      ref={ref}
      src={props.withText ? fullLogo : logo}
      alt="Logo Faculdade"
      {...props}
    />
  ),
)
