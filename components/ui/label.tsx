// components/ui/label.tsx
import * as React from 'react';

import { cn } from '@/lib/utils'; // or remove this if you don't use Tailwind utilities

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn('text-sm font-medium leading-none', className)}
    {...props}
  />
));
Label.displayName = 'Label';

export { Label };
