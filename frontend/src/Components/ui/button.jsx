import { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import { buttonVariants } from '../../lib/utils'

const Button = forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
})

Button.displayName = 'Button'

export { Button }
